"""Candidate acceptance fixtures; no DB or native runtime conformance."""
import copy
import itertools
import json
from pathlib import Path
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools'))
import check_connection_discovery_draft as draft
from source_profile import IntakeInvalid


class ConnectionDiscoveryTests(unittest.TestCase):
    def setUp(self):
        base = ROOT / 'examples/demo/metadata'
        self.documents = [draft.read(path) for path in sorted(base.rglob('*.yaml'))]

    def test_versioned_resolution_fixtures_and_demo(self):
        self.assertEqual(draft.check(), (10, 4))

    def test_every_read_order_has_same_catalog(self):
        expected = draft.index_documents(self.documents)
        for documents in itertools.permutations(self.documents):
            self.assertEqual(draft.index_documents(documents), expected)

    def test_duplicate_definitions_and_dictionary_elements(self):
        for document in self.documents:
            with self.subTest(format=document['apiVersion']):
                with self.assertRaisesRegex(ValueError, 'DUPLICATE_ID'):
                    draft.index_documents(self.documents + [document])
        dictionary = copy.deepcopy(next(d for d in self.documents if 'elements' in d))
        dictionary['elements'].append(dictionary['elements'][0])
        with self.assertRaisesRegex(ValueError, 'DUPLICATE_ID'):
            draft.index_documents([dictionary])

    def test_bad_references_cycles_and_formats(self):
        for kind in ('logical', 'projection'):
            docs = copy.deepcopy(self.documents)
            item = next(d for d in docs if d['apiVersion'] == f'arp.{kind}/v1')
            if kind == 'logical':
                item['fields']['code']['dictionary'] = 'absent.code'
            else:
                item['source'] = {'entity': 'absent.items'}
            with self.assertRaisesRegex(ValueError, 'UNRESOLVED_REFERENCE'):
                draft.index_documents(docs)
        docs = copy.deepcopy(self.documents)
        item = next(d for d in docs if d['apiVersion'] == 'arp.projection/v1')
        item['source'] = {'projection': item['id']}
        with self.assertRaisesRegex(ValueError, 'REFERENCE_CYCLE'):
            draft.index_documents(docs)
        for doc in ({}, {'apiVersion': 'arp.unknown/v1'}, {'apiVersion': 'arp.logical/v1'}):
            with self.assertRaises(ValueError):
                draft.index_documents([doc])

    def test_cross_module_and_type_identity(self):
        docs = copy.deepcopy(self.documents)
        logical = next(d for d in docs if d['apiVersion'] == 'arp.logical/v1')
        logical['id'] = 'inventory.items'
        for document in docs:
            if document.get('source') == {'entity': 'demo.items'}:
                document['source'] = {'entity': 'inventory.items'}
        dictionary = next(d for d in docs if 'elements' in d)
        dictionary['elements'][0]['id'] = 'inventory.items'
        logical['fields']['code']['dictionary'] = 'inventory.items'
        catalog = draft.index_documents(docs)
        self.assertIn(('arp.logical/v1', 'inventory.items'), catalog)
        self.assertIn(('arp.dictionary/v1', 'inventory.items'), catalog)

    def test_configuration_rejects_inline_secrets_and_unknown_properties(self):
        config = draft.read(ROOT / 'examples/demo/config/databases.yaml')
        for key in ('password', 'username', 'host', 'options'):
            invalid = copy.deepcopy(config)
            invalid['databases']['primary'][key] = 'inline'
            with self.assertRaisesRegex(ValueError, 'DOCUMENT_INVALID'):
                draft.validate(invalid)

    def test_filesystem_boundary_and_atomic_failure(self):
        with tempfile.TemporaryDirectory() as directory:
            app = Path(directory)
            metadata = app / 'metadata'
            metadata.mkdir()
            config = {'apiVersion': 'arp.metadata-discovery/v1', 'roots': ['metadata']}
            # File names and folders do not supply identities; JSON/YML/YAML accepted.
            for i, document in enumerate(self.documents):
                (metadata / f'arbitrary-{i}{(".json", ".yml", ".yaml")[i % 3]}').write_text(
                    json.dumps(document), encoding='utf-8')
            (app / 'outside.json').write_text('{"apiVersion":"unknown"}', encoding='utf-8')
            expected = draft.index_documents(self.documents)
            self.assertEqual(draft.discover(app, config), expected)
            self.assertEqual(draft.discover(app, {**config, 'roots': ['metadata', 'metadata/.']}), expected)
            broken = metadata / 'bad.json'
            broken.write_text('{}', encoding='utf-8')
            with self.assertRaisesRegex(ValueError, 'UNKNOWN_FORMAT'):
                draft.discover(app, config)
            self.assertEqual(expected, draft.index_documents(self.documents))
            broken.unlink()
            for relative in ('missing', '../outside', str(metadata)):
                with self.subTest(root=relative), self.assertRaises(ValueError):
                    draft.discover(app, {**config, 'roots': [relative]})
            link = metadata / 'link'
            link.symlink_to(app, target_is_directory=True)
            with self.assertRaisesRegex(ValueError, 'SYMLINK_FORBIDDEN'):
                draft.discover(app, config)
            with self.assertRaisesRegex(ValueError, 'SYMLINK_FORBIDDEN'):
                draft.discover(app, {**config, 'roots': ['metadata/link']})

    def test_intake_never_hides_duplicate_keys(self):
        with tempfile.TemporaryDirectory() as directory:
            for suffix, content in (
                ('.json', '{"apiVersion":"x","apiVersion":"y"}'),
                ('.yaml', 'apiVersion: x\napiVersion: y'),
            ):
                path = Path(directory) / ('duplicate' + suffix)
                path.write_text(content, encoding='utf-8')
                with self.assertRaises(IntakeInvalid):
                    draft.read(path)


if __name__ == '__main__':
    unittest.main()