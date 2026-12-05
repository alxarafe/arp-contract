"""Static META-002A candidate oracle, not a runtime, provider or SQL observer."""
import json
import re
from pathlib import Path

from jsonschema import Draft202012Validator

from source_profile import parse_bytes

ROOT = Path(__file__).resolve().parents[1]
SCHEMAS = {
    'arp.dictionary/v1': 'schemas/dictionary/v1/dictionary.schema.json',
    **{f'arp.{kind}/v1': f'schemas/metadata/v1/{kind}.schema.json'
       for kind in ('logical', 'projection', 'physical')},
    **{f'arp.{kind}/v1': f'schemas/config/v1/{kind}.schema.json'
       for kind in ('databases', 'physical-bindings', 'metadata-discovery')},
}


def require(condition, code):
    if not condition:
        raise ValueError(code)


def validate(document):
    require(isinstance(document, dict), 'DOCUMENT_INVALID')
    path = SCHEMAS.get(document.get('apiVersion'))
    require(path is not None, 'UNKNOWN_FORMAT')
    schema = json.loads((ROOT / path).read_text(encoding='utf-8'))
    Draft202012Validator.check_schema(schema)
    require(Draft202012Validator(schema).is_valid(document), 'DOCUMENT_INVALID')


def read(path):
    return parse_bytes(path.read_bytes(), 'json' if path.suffix == '.json' else 'yaml')


def physical_target(reference, databases, bindings):
    """Input is an abstract physical ID, never a request-supplied SQL locator."""
    require(isinstance(reference, str) and len(reference) <= 128 and re.fullmatch(
        r'[A-Za-z][A-Za-z0-9_-]*(\.[A-Za-z][A-Za-z0-9_-]*)+', reference), 'INVALID_PHYSICAL_ID')
    validate(databases)
    validate(bindings)
    binding = bindings['bindings'].get(reference, {})
    connections = databases['databases']
    for item in bindings['bindings'].values():
        require(item.get('connection', 'primary') in connections, 'UNKNOWN_CONNECTION')
    connection = binding.get('connection', 'primary')
    require(connection in connections, 'UNKNOWN_CONNECTION')
    defaults = connections[connection]
    result = {'connection': connection, 'table': binding.get('table', reference.rsplit('.', 1)[-1])}
    for key in ('database', 'schema'):
        if key in binding or key in defaults:
            result[key] = binding.get(key, defaults.get(key))
    return result


def index_documents(documents):
    """Two phases; no catalog escapes on any shape, duplicate, reference or cycle error."""
    index = {}
    for document in documents:
        validate(document)
        kind = document['apiVersion']
        require(kind in ('arp.dictionary/v1', 'arp.logical/v1', 'arp.projection/v1', 'arp.physical/v1'),
                'NOT_METADATA')
        entries = document['elements'] if kind == 'arp.dictionary/v1' else [document]
        for entry in entries:
            key = (kind, entry['id'])
            require(key not in index, 'DUPLICATE_ID')
            index[key] = entry
    edges = {}
    for key, entry in index.items():
        refs = []
        if key[0] == 'arp.logical/v1':
            # Physical is a locator resolved separately, not a required authored snapshot.
            refs = [('arp.dictionary/v1', field['dictionary']) for field in entry['fields'].values()
                    if 'dictionary' in field]
        elif key[0] == 'arp.projection/v1':
            source = entry['source']
            refs = [('arp.logical/v1', source['entity'])] if 'entity' in source else [
                ('arp.projection/v1', source['projection'])]
        require(all(ref in index for ref in refs), 'UNRESOLVED_REFERENCE')
        edges[key] = refs
    visiting, done = set(), set()

    def visit(key):
        require(key not in visiting, 'REFERENCE_CYCLE')
        if key in done:
            return
        visiting.add(key)
        for ref in edges[key]:
            visit(ref)
        visiting.remove(key)
        done.add(key)

    for key in index:
        visit(key)
    return index


def discover(application, config):
    validate(config)
    application = application.resolve(strict=True)
    files = set()
    for relative in config['roots']:
        path = Path(relative)
        require(not path.is_absolute() and '..' not in path.parts, 'INVALID_ROOT')
        current = application
        for part in path.parts:
            current = current / part
            require(not current.is_symlink(), 'SYMLINK_FORBIDDEN')
        require(current.is_dir(), 'ROOT_UNAVAILABLE')
        for candidate in current.rglob('*'):
            require(not candidate.is_symlink(), 'SYMLINK_FORBIDDEN')
            if candidate.is_file() and candidate.suffix in ('.yaml', '.yml', '.json'):
                files.add(candidate)
    return index_documents([read(path) for path in sorted(files)])


def check():
    base = ROOT / 'examples/demo/config'
    databases = read(base / 'databases.yaml')
    bindings = read(base / 'physical-bindings.yaml')
    cases = json.loads((ROOT / 'fixtures/config/v1/resolution.json').read_text(encoding='utf-8'))
    for case in cases:
        db = case.get('databases', databases)
        links = case.get('bindings', bindings)
        try:
            result = physical_target(case['physical'], db, links)
        except ValueError as error:
            require(str(error) == case.get('error'), f"wrong error: {case['id']}: {error}")
        else:
            require(result == case.get('expected'), f"wrong result: {case['id']}")
    catalog = discover(ROOT / 'examples/demo', read(base / 'metadata-discovery.yaml'))
    for (kind, _), entry in catalog.items():
        if kind == 'arp.logical/v1':
            physical_target(entry['physical'], databases, bindings)
    return len(cases), len(catalog)


if __name__ == '__main__':
    print(f'PASS: {check()} resolution fixtures/catalog entries (STATIC candidate only)')