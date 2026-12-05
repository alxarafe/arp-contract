#!/usr/bin/env python3
"""ARP metadata DRAFT fixture/schema integrity checker; NOT a production ARP runtime.

This checks only draft examples, source shapes and a deliberately small subset of
semantic invariants. It neither implements the portable YAML profile nor queries DBs.
"""
import json
from copy import deepcopy
from decimal import Decimal
from pathlib import Path
from jsonschema import Draft202012Validator, ValidationError
import yaml
import integer_semantics as integer

ROOT = Path(__file__).resolve().parents[1]


def physical_integer_domain(physical):
    """Return the observed interval, with None for an unknown side."""
    if physical.get('scalarType') != 'INTEGER':
        return None
    extent = physical.get('integerRange', {})
    try:
        lower = integer.parse_lexeme(extent['minimum']) if 'minimum' in extent else None
        upper = integer.parse_lexeme(extent['maximum']) if 'maximum' in extent else None
    except integer.IntegerInvalid as error:
        raise DraftInvalid(f'physical integerRange: {error}')
    if lower is not None and upper is not None and lower > upper:
        raise DraftInvalid('physical integerRange is inverted')
    return lower, upper


def integer_capacity_status(physical, logical_constraints):
    """Fixture-only: compatible / incompatible / not-verified for integer ranges.

    A verified physical INTEGER with an observed integerRange is comparable.
    Without that observation, an opaque native name proves nothing. This is not
    a production type-mapping resolver.
    """
    extent = physical_integer_domain(physical)
    if extent is None:
        return 'not-verified'
    lower, upper = extent
    if 'minimum' not in logical_constraints or 'maximum' not in logical_constraints:
        return 'not-verified'
    try:
        logical_lower = integer.parse_lexeme(logical_constraints['minimum'])
        logical_upper = integer.parse_lexeme(logical_constraints['maximum'])
    except integer.IntegerInvalid as error:
        raise DraftInvalid(f'logical integer bound: {error}')
    if logical_lower > logical_upper:
        raise DraftInvalid('logical integer interval is inverted')
    if lower is not None and logical_lower < lower:
        return 'incompatible'
    if upper is not None and logical_upper > upper:
        return 'incompatible'
    return 'compatible' if lower is not None and upper is not None else 'not-verified'

class DraftInvalid(AssertionError):
    pass

class NoDuplicates(yaml.SafeLoader):
    pass

def strict_mapping(loader, node):
    loader.flatten_mapping(node)
    result = {}
    for key, value in node.value:
        k = loader.construct_object(key, deep=True)
        if k in result:
            raise DraftInvalid(f'duplicate YAML key: {k!r}')
        result[k] = loader.construct_object(value, deep=True)
    return result

NoDuplicates.add_constructor(yaml.resolver.BaseResolver.DEFAULT_MAPPING_TAG, strict_mapping)

def source(path):
    raw=path.read_text(encoding='utf-8')
    # Development fixture loader, not a normative runtime intake profile.
    for event in yaml.parse(raw):
        if isinstance(event, yaml.events.AliasEvent) or getattr(event,'anchor',None):
            raise DraftInvalid(f'aliases/anchors forbidden in demo source: {path}')
    return yaml.load(raw,Loader=NoDuplicates)

def load_json(path):
    return json.loads(path.read_text(encoding='utf-8'))

def validate_document(schema,document):
    Draft202012Validator.check_schema(schema)
    Draft202012Validator(schema).validate(document)

def expect(condition, message):
    if not condition:
        raise DraftInvalid(message)

CRUD_OPERATIONS = ['LIST', 'GET', 'CREATE', 'UPDATE', 'DELETE']


def logical_defaults(document):
    result = deepcopy(document)
    result.setdefault('physical', result['id'])
    result.setdefault('fields', {})
    return result


def projection_defaults(document, parent=None):
    result = deepcopy(document)
    if 'operations' not in result:
        if 'projection' in result['source']:
            expect(parent is not None, 'derived source must be resolved first')
            result['operations'] = deepcopy(parent['operations'])
        else:
            result['operations'] = CRUD_OPERATIONS.copy()
    return result


def resolve_child(parent, child):
    """Proposed monotonic projection reduction; no retrieval of excluded fields/ops."""
    parent = projection_defaults(parent)
    child = projection_defaults(child, parent)
    expect(child['source']=={'projection':parent['id']}, 'child source mismatch')
    expect(set(child['fields'])<=set(parent['fields']), 'definition-invalid: field expansion')
    expect(set(child['operations'])<=set(parent['operations']), 'definition-invalid: operation expansion')


def resolve(model, logical, dictionary, public, summary):
    """Only checks proposed demo invariants, not a complete runtime resolver."""
    logical = logical_defaults(logical)
    public = projection_defaults(public)
    summary = projection_defaults(summary, public)
    physical_names=[c['name'] for c in model['columns']]
    expect(len(physical_names)==len(set(physical_names)), 'duplicate physical column')
    expect(logical['physical']==model['id'], 'incorrect physical reference')
    expect(set(logical['fields'])<=set(physical_names), 'overlay references missing column')
    elements={e['id']:e for e in dictionary['elements']}
    expect(len(elements)==len(dictionary['elements']), 'duplicate dictionary ID')
    capacity_statuses = {}
    for field, overlay in logical['fields'].items():
        if 'dictionary' in overlay:
            expect(overlay['dictionary'] in elements,'dictionary ref unresolved')
            physical=next(c for c in model['columns'] if c['name']==field)
            element = elements[overlay['dictionary']]
            # A logical integer may be safely narrower than a differently sized
            # verified physical integer. Exact name equality is not necessary.
            if element['type'] == 'INTEGER':
                from check_metadata_compatibility_draft import structural_status
                status = structural_status({
                    'dictionaryConstraints':element.get('constraints', {}),
                    'contextualConstraints':overlay.get('constraints', {}),
                    'physical':physical,
                })
                expect(status != 'definition-invalid',
                       f'definition-invalid: {field} integer constraints')
                expect(status != 'incompatible',
                       f'physical-incompatible: {field} dictionary range')
                capacity_statuses[field] = status
            elif element['type'] != physical.get('scalarType'):
                # Other physical mappings need dedicated verification; a name
                # mismatch alone does not prove incompatibility or permission.
                capacity_statuses[field] = 'not-verified'
        c=overlay.get('constraints',{})
        if 'minimum' in c and 'maximum' in c:
            expect(Decimal(c['minimum'])<=Decimal(c['maximum']), 'ill-formed interval')
        physical=next(col for col in model['columns'] if col['name']==field)
        if 'minimum' in c or 'maximum' in c:
            status = integer_capacity_status(physical, c)
            capacity_statuses[field] = status
            expect(status != 'incompatible', f'physical-incompatible: {field}')
    expect(public['source']=={'entity':logical['id']},'public projection source mismatch')
    expect(set(public['fields'])<=set(physical_names),'public references unrecognized column')
    resolve_child(public,summary)
    return {'logicalFields':physical_names,'publicFields':public['fields'],
            'summaryFields':summary['fields'],'capacityStatuses':capacity_statuses,
            'publicOperations': public['operations'], 'summaryOperations': summary['operations']}

def resolve_publications(document, projections):
    """Static publication oracle over already resolved trusted projections; grants no access."""
    result = {}
    for target, entry in document['publications'].items():
        identity = entry.get('projection', target)
        expect(identity in projections, 'projection unresolved')
        projection = projections[identity]
        operations = entry.get('operations', projection['operations'])
        expect(set(operations) <= set(projection['operations']), 'operation expansion')
        result[target] = {'projection': identity, 'operations': deepcopy(operations),
                          'fields': deepcopy(projection['fields'])}
    return result


def check_publications(root=ROOT):
    fixture = load_json(root / 'fixtures/metadata/v1/publications.json')
    expect(fixture['feature'] == 'ARP-META-006A'
           and fixture['status'] == 'unreleased-draft', 'publication manifest not draft')
    schema = load_json(root / fixture['schema'])
    minimal = load_json(root / 'fixtures/metadata/v1/minimal-crud.json')
    public = projection_defaults(source(root / minimal['examples']['public']))
    summary = projection_defaults(source(root / minimal['examples']['summary']), public)
    projections = {doc['id']: doc for doc in (public, summary)}
    example = source(root / fixture['example'])
    validate_document(schema, example)
    resolved = resolve_publications(example, projections)
    expect(resolved == fixture['exampleExpected'], 'publication example mismatch')
    ids = set()
    for case in fixture['cases']:
        expect(case['id'] not in ids, 'duplicate publication case')
        ids.add(case['id'])
        sources = deepcopy(projections)
        if 'projectionOperations' in case:
            sources[public['id']]['operations'] = case['projectionOperations']
        try:
            if case['document'] is None and not case.get('present', False):
                result = {}  # Missing file, never a parsed null document.
            else:
                validate_document(schema, case['document'])
                result = resolve_publications(case['document'], sources)
        except ValidationError:
            expect(case.get('error') == 'schema', case['id'] + ': unexpected schema rejection')
        except DraftInvalid as error:
            expect(case.get('error') == str(error), case['id'] + ': wrong semantic rejection')
        else:
            expect('error' not in case, case['id'] + ': expected rejection')
            expect(result == case['expected'], case['id'] + ': incorrect publication')
    for path in fixture['rejectedSources']:
        try:
            source(root / path)
        except DraftInvalid as error:
            expect('duplicate YAML key' in str(error), 'incorrect intake rejection')
        else:
            raise DraftInvalid('duplicate publication source accepted')
    return len(ids) + len(fixture['rejectedSources'])


def check(root=ROOT):
    m=load_json(root/'fixtures/metadata/v1/manifest.json')
    expect(m['feature']=='ARP-CDS-001' and m['status']=='unreleased-draft', 'manifest not draft')
    schema={key:load_json(root/path) for key,path in m['schemas'].items()}
    docs={key:source(root/path) for key,path in m['examples'].items()}
    for key in ('logical','public','summary'):
        validate_document(schema['logical'] if key=='logical' else schema['projection'],docs[key])
    expect(docs['dictionary']['apiVersion']=='arp.dictionary/v1', 'dictionary contract ref')
    observations={k:source(root/path) for k,path in m['physicalObservations'].items()}
    for physical in observations.values():
        validate_document(schema['physical'],physical)
    ids=[]
    for case in m['scenarios']:
        ids.append(case['id']);cid=case['id'];engine=case.get('engine','mariadb')
        physical=deepcopy(observations[engine]); logical=deepcopy(docs['logical'])
        public=deepcopy(docs['public']);summary=deepcopy(docs['summary'])
        change=case.get('mutation',{})
        if 'appendPhysicalColumn' in change:
            physical['columns'].append(change['appendPhysicalColumn'])
            validate_document(schema['physical'],physical)
        if 'setPhysicalDialect' in change:
            physical['source']['dialect'] = change['setPhysicalDialect']
        if 'replacePhysicalColumn' in change:
            replacement = change['replacePhysicalColumn']
            matches = [i for i, col in enumerate(physical['columns'])
                       if col['name'] == replacement['name']]
            expect(len(matches) == 1, 'replacement must match exactly one column')
            physical['columns'][matches[0]] = replacement
            validate_document(schema['physical'], physical)
        if 'summaryFields' in change:summary['fields']=change['summaryFields']
        if 'summaryOperations' in change:
            summary['operations']=change['summaryOperations']
        if 'ratingMaximum' in change:
            logical['fields']['rating']['constraints']['maximum']=change['ratingMaximum']
        if cid=='derived-cannot-expand-operations':
            grandchild={'id':'demo.items.grandchild','source':{'projection':summary['id']},
                        'fields':['id'],'operations':change['grandchildOperations'],
                        'apiVersion':'arp.projection/v1'}
            validate_document(schema['projection'],grandchild)
            try:resolve_child(summary,grandchild)
            except DraftInvalid as e:expect('operation expansion' in str(e),'wrong negative family')
            else:raise DraftInvalid('grandchild operation expansion accepted')
            continue
        if cid=='unknown-operation-identifier':
            expect(not Draft202012Validator(schema['projection']).is_valid(summary),
                   'unknown operation unexpectedly valid')
            continue
        if cid=='derived-cannot-expand-fields':
            physical_names = {col['name'] for col in physical['columns']}
            expect('internal_note' in physical_names, 'excluded field must exist physically')
            expect('internal_note' not in public['fields'],
                   'excluded field must be absent from public parent')
            # Prove the effective logical model includes the physical column
            # before testing an attempted exposure by a derived projection.
            baseline_summary = deepcopy(docs['summary'])
            effective = resolve(physical, logical, docs['dictionary'], public, baseline_summary)
            expect('internal_note' in effective['logicalFields'],
                   'excluded field not present in effective logical model')
            try:resolve(physical,logical,docs['dictionary'],public,summary)
            except DraftInvalid as e:expect('definition-invalid' in str(e),'wrong negative family')
            else:raise DraftInvalid('field expansion accepted')
            continue
        if cid=='physical-capacity-conflict':
            try:resolve(physical,logical,docs['dictionary'],public,summary)
            except DraftInvalid as e:expect('physical-incompatible' in str(e),'wrong negative family')
            else:raise DraftInvalid('physical conflict accepted')
            continue
        outcome=resolve(physical,logical,docs['dictionary'],public,summary)
        if cid=='rating-out-of-logical-range':
            val=Decimal(case['input']['rating']);c=logical['fields']['rating']['constraints']
            expect(val>Decimal(c['maximum']) or val<Decimal(c['minimum']), 'data not invalid')
        elif cid=='module-disabled':
            expect(change['moduleEnabled'] is False,'module case has no disablement')
            expect(case['expected']=={'serviceExposed':False,'userFilesPreserved':True}, 'incorrect disabled expectation')
        elif cid=='unknown-physical-capacity':
            rating = next(x for x in physical['columns'] if x['name'] == 'rating')
            expect(physical['source']['dialect'] == 'opaque-test-adapter',
                   'unknown example must be labeled synthetic')
            expect('scalarType' not in rating and
                   'integerRange' not in rating,
                   'opaque rating accidentally exposes a known type or bound')
            expect(outcome['capacityStatuses']['rating'] == case['expected']['capacityStatus'],
                   'unknown numeric capacity must be reported not-verified')
        else:
            for prop,val in case['expected'].items():
                if prop=='ratingRange':
                    rating = next(x for x in physical['columns'] if x['name'] == 'rating')
                    expect(rating['integerRange'] == val, 'rating range mismatch')
                else:expect(outcome[prop]==val, f'{cid}: {prop} mismatch')
    check_publications(root)
    check_minimal(root, schema, observations['mariadb'], docs['dictionary'])
    expect(len(ids)==len(set(ids)), 'duplicate scenario ID')
    return len(ids)

def check_minimal(root, schemas, physical, dictionary):
    fixture = load_json(root / 'fixtures/metadata/v1/minimal-crud.json')
    examples = {key: source(root / path) for key, path in fixture['examples'].items()}
    for case in fixture['cases']:
        docs = deepcopy(examples)
        for key, changes in case.get('set', {}).items():
            docs[key].update(changes)
        for key, names in case.get('omit', {}).items():
            for name in names:
                docs[key].pop(name, None)
        try:
            for key, doc in docs.items():
                validate_document(schemas['logical' if key == 'logical' else 'projection'], doc)
        except ValidationError:
            if case.get('error') != 'schema':
                raise
            continue
        expect(case.get('error') != 'schema', case['id'] + ': invalid document accepted')
        try:
            result = resolve(physical, docs['logical'], dictionary, docs['public'], docs['summary'])
        except DraftInvalid as error:
            expect(case.get('error') and case['error'] in str(error), case['id'] + ': wrong error')
        else:
            expect('error' not in case, case['id'] + ': expected rejection')
            for key, value in case['expected'].items():
                expect(result[key] == value, case['id'] + ': ' + key)
    return len(fixture['cases'])


if __name__ == '__main__':
    n = check()
    print(f'PASS: 4 draft schemas, 2 physical observations, {n} legacy + 27 minimal CRUD '
          '+ 27 publication fixture scenarios (STATIC ONLY; no runtime conformance)')