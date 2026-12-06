#!/usr/bin/env python3
"""Finite API wire-document oracle; private fixture evidence is not a runtime or policy engine."""
from copy import deepcopy
from pathlib import Path

from check_contract import contract_validator, load
import integer_semantics as integers
from portable_pattern import parse as parse_pattern

ROOT = Path(__file__).resolve().parents[1]
FOLDER = ROOT / 'fixtures/api/v1'
OPS = {'LIST', 'GET', 'CREATE', 'UPDATE', 'DELETE'}
FIELD_OPS = OPS - {'DELETE'}


def validate_metadata(document, evidence):
    contract_validator(load(ROOT / 'schemas/api/v1/metadata.schema.json')).validate(document)
    assert document['target'] == evidence['target']
    assert document['label'] == evidence['label']
    effective = OPS.intersection(*(set(evidence[name]) for name in (
        'declaration', 'publication', 'enabled', 'authorized')))
    requirements = evidence['createRequirements']
    field_evidence = evidence['fields']
    # The complete private requirement inventory includes fields omitted from the public projection.
    if any(source not in {'input', 'server'} or source == 'input' and (
            name not in evidence['projectionOrder'] or name not in field_evidence
            or 'CREATE' not in field_evidence[name]['operations']) for name, source in requirements.items()):
        effective.discard('CREATE')
    # Generated public key components require private proof of generation and safe identity return.
    for name in evidence['identity'].get('fields', []):
        if requirements.get(name) == 'server':
            generation = evidence.get('identityGeneration', {}).get(name, {})
            if generation.get('verified') is not True or generation.get('returnAuthorized') is not True:
                effective.discard('CREATE')
    assert set(document['operations']) == effective
    fields = document['fields']
    names = [field['name'] for field in fields]
    expected_names = [name for name in evidence['projectionOrder'] if name in field_evidence
                      and set(field_evidence[name]['operations']) & effective & FIELD_OPS]
    assert names == expected_names and len(names) == len(set(names))
    assert document['identity'] == evidence['identity']
    keys = document['identity'].get('fields', [])
    assert set(keys) <= set(names)
    for field in fields:
        name = field['name']
        assert {key:field[key] for key in ('name', 'label', 'type', 'nullable', 'constraints')} == (
            evidence['descriptors'][name])
        allowed = set(field_evidence[name]['operations']) & effective & FIELD_OPS
        assert allowed and set(field['operations']) == allowed
        assert field['key'] == (name in keys)
        assert not field['key'] or 'UPDATE' not in allowed
        assert not field['key'] or set(document['operations']) & {'LIST', 'GET'} <= allowed
        required = 'CREATE' in effective and requirements.get(name) == 'input'
        assert field['requiredOnCreate'] == required
        assert not required or 'CREATE' in allowed
        constraints = field['constraints']
        if field['type'] == 'INTEGER':
            assert set(constraints) <= {'minimum', 'maximum', 'multipleOf'}
            integers.derive(constraints)
        else:
            assert set(constraints) <= {'minimumLength', 'maximumLength', 'pattern'}
            assert constraints.get('minimumLength', 0) <= constraints.get('maximumLength', 2147483647)
            if 'pattern' in constraints:
                parse_pattern(constraints['pattern'])
    page = document['pagination']
    assert page['defaultLimit'] <= page['maxLimit']
    assert page == evidence['pagination']


def validate_targets(document, metadata):
    contract_validator(load(ROOT / 'schemas/api/v1/targets.schema.json')).validate(document)
    targets = document['targets']
    assert len({entry['target'] for entry in targets}) == len(targets)
    assert targets == [{'target':item['target'], 'label':item['label']} for item in metadata]


def patched(document, patch):
    result = deepcopy(document)
    for path, value in patch.items():
        parts = path.split('.')
        current = result
        for part in parts[:-1]:
            current = current[int(part)] if isinstance(current, list) else current[part]
        key = int(parts[-1]) if isinstance(current, list) else parts[-1]
        if value == {'$omit': True}:
            del current[key]
        else:
            current[key] = deepcopy(value)
    return result


def check_http(evidence):
    fixture = load(FOLDER / 'http.json')
    assert fixture['status'] == 'illustrative-not-runtime-evidence'
    catalog, metadata = fixture['discovery']
    assert (catalog['method'], catalog['path']) == ('GET', '/demo/crud/targets')
    assert (metadata['method'], metadata['path']) == ('GET', '/demo/crud/metadata?target=demo.items')
    catalog_body = deepcopy(catalog['response'])
    body = deepcopy(metadata['response'])
    for document in (catalog_body, body):
        assert document.pop('demoProtocol') == 'arp-demo-php-crud/2'
    assert body.pop('update') == {'baseline':'changed fields', 'onConflict':'reload'}
    assert body.pop('delete') == {'confirmation':'complete displayed values', 'privateEvidence':False}
    assert body['pagination'].pop('maxPage') == 100
    validate_metadata(body, evidence)
    validate_targets(catalog_body, [body])
    invocation = contract_validator(load(ROOT / 'schemas/api/v1/invocation.schema.json'))
    reads = contract_validator(load(ROOT / 'schemas/metadata/v1/listget-result.schema.json'))
    assert [call['request']['operation'] for call in fixture['invocations']] == [
        'LIST', 'GET', 'CREATE', 'UPDATE', 'DELETE']
    for call in fixture['invocations']:
        assert (call['method'], call['path']) == ('POST', '/demo/crud/invoke')
        invocation.validate(call['request'])
        if 'reuse' not in call:
            reads.validate(call['response'])
            continue
        shared = load(ROOT / call['reuse']['path'])
        source = next(case for case in shared['cases'] if case['id'] == call['reuse']['case'])
        assert call['response'] == source['expected']['response']
        if call['request']['operation'] == 'DELETE':
            assert set(call['request']['inputs']) == {'key', 'confirmedValues'}
            assert call['request']['inputs']['key'] == source['request']['inputs']['key']
            assert call['request']['inputs']['confirmedValues'] == shared['defaults']['rows'][0]
            # This is public consent, never the neutral core's private precondition reference.
            assert 'precondition' not in call['request']['inputs']
        else:
            assert call['request'] == source['request']


def check():
    from jsonschema.exceptions import ValidationError
    from jsonschema import Draft202012Validator
    for name in ('metadata', 'targets', 'invocation'):
        Draft202012Validator.check_schema(load(ROOT / f'schemas/api/v1/{name}.schema.json'))
    manifest = load(FOLDER / 'manifest.json')
    fixture = load(FOLDER / 'metadata-cases.json')
    examples = {name:load(ROOT / path) for name, path in manifest['examples'].items()}
    ids = set()
    for case in fixture['cases']:
        assert case['id'] not in ids
        ids.add(case['id'])
        document = patched(examples[case['example']], case['patch'])
        evidence = fixture['evidence'] | case['evidence']
        try:
            validate_metadata(document, evidence)
        except (ValidationError, AssertionError, ValueError):
            assert case['valid'] is False, case['id']
        else:
            assert case['valid'] is True, case['id']
    validate_targets(load(ROOT / 'examples/api/v1/targets.json'), [examples['metadata']])
    validate_targets({'apiVersion':'arp.targets/v1', 'targets':[]}, [])
    invocation = contract_validator(load(ROOT / 'schemas/api/v1/invocation.schema.json'))
    writes = load(ROOT / 'fixtures/crud/write/v1/cases.json')
    for case in writes['cases']:
        request = case.get('request')
        if case['expected']['response']['status'] == 'success':
            invocation.validate(request)
    check_http(fixture['evidence'])
    assert manifest['executedAgainstRuntime'] is False
    assert all((ROOT / path).is_file() for path in manifest['reuse'])
    return len(ids)


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('Run without -O; this finite oracle requires assertions')
    print(f'PASS: {check()} API metadata vectors (STATIC ONLY; no HTTP/runtime conformance)')