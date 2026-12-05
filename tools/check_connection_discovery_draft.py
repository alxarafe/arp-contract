"""Static META-002A candidate oracle, not a runtime, provider or SQL observer."""
import json
import os
import re
import stat
from pathlib import Path

from jsonschema import Draft202012Validator

from source_profile import parse_bytes

ROOT = Path(__file__).resolve().parents[1]
SCHEMAS = {
    'arp.dictionary/v1': 'schemas/dictionary/v1/dictionary.schema.json',
    **{f'arp.{kind}/v1': f'schemas/metadata/v1/{kind}.schema.json'
       for kind in ('logical', 'projection')},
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


def settings_reference(connection, databases):
    """Resolve a trusted registry key without accessing the registry or any secret."""
    validate(databases)
    require(connection in databases['databases'], 'UNKNOWN_CONNECTION')
    return databases['databases'][connection].get('settingsRef', connection)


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
        require(kind in ('arp.dictionary/v1', 'arp.logical/v1', 'arp.projection/v1'),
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
            refs = [('arp.dictionary/v1', field['dictionary']) for field in entry.get('fields', {}).values()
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


def discovery_config(application):
    path = application / 'config/metadata-discovery.yaml'
    try:
        mode = path.lstat().st_mode
    except FileNotFoundError:
        return {'apiVersion': 'arp.metadata-discovery/v1', 'roots': ['metadata']}
    require(not stat.S_ISLNK(mode), 'SYMLINK_FORBIDDEN')
    config = read(path)
    validate(config)
    return config


def authored_files(directory):
    """Explicit scandir/stat: traversal errors must propagate, never skip a subtree."""
    with os.scandir(directory) as entries:
        for entry in entries:
            mode = entry.stat(follow_symlinks=False).st_mode
            require(not stat.S_ISLNK(mode), 'SYMLINK_FORBIDDEN')
            path = Path(entry.path)
            if stat.S_ISDIR(mode):
                yield from authored_files(path)
            elif stat.S_ISREG(mode) and path.suffix in ('.yaml', '.yml', '.json'):
                yield path


def discover(application, config=None):
    application = application.resolve(strict=True)
    if config is None:
        config = discovery_config(application)
    validate(config)
    files = set()
    for relative in config['roots']:
        path = Path(relative)
        require(not path.is_absolute() and '..' not in path.parts, 'INVALID_ROOT')
        current = application
        for part in path.parts:
            current = current / part
            mode = current.lstat().st_mode
            require(not stat.S_ISLNK(mode), 'SYMLINK_FORBIDDEN')
        require(stat.S_ISDIR(current.stat().st_mode), 'ROOT_UNAVAILABLE')
        files.update(authored_files(current))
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
            if 'expectedSettingsRef' in case:
                require(settings_reference(result['connection'], db) == case['expectedSettingsRef'],
                        f"wrong registry reference: {case['id']}")
    catalog = discover(ROOT / 'examples/demo')
    for (kind, _), entry in catalog.items():
        if kind == 'arp.logical/v1':
            physical_target(entry.get('physical', entry['id']), databases, bindings)
    return len(cases), len(catalog)


if __name__ == '__main__':
    print(f'PASS: {check()} resolution fixtures/catalog entries (STATIC candidate only)')