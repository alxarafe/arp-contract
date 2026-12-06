"""Public API documents and cross-contract safety regressions; no backend implementation."""
from copy import deepcopy
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools'))
import check_api_draft as api
from jsonschema.exceptions import ValidationError


class ApiDraftTests(unittest.TestCase):
    def test_shared_vectors(self):
        fixture = api.load(api.FOLDER / 'metadata-cases.json')
        self.assertEqual(api.check(), len(fixture['cases']))

    def test_catalog_cannot_advertise_hidden_or_duplicate_targets(self):
        metadata = api.load(ROOT / 'examples/api/v1/metadata.json')
        catalog = api.load(ROOT / 'examples/api/v1/targets.json')
        for entry in ({'target':'demo.secret', 'label':'Secret'}, catalog['targets'][0]):
            invalid = deepcopy(catalog)
            invalid['targets'].append(entry)
            with self.assertRaises(AssertionError):
                api.validate_targets(invalid, [metadata])
        with self.assertRaises(ValidationError):
            api.validate_targets(catalog | {'policy':'internal'}, [metadata])

    def test_invocation_keeps_exact_values_absence_and_null(self):
        from check_crud_write_draft import decode
        request = decode('{"target":"demo.items","operation":"UPDATE","inputs":'
                         '{"changes":{"code":null,"rating":"9007199254740993"},'
                         '"baseline":{"code":"A","rating":"0"}}}')
        validator = api.contract_validator(api.load(ROOT / 'schemas/api/v1/invocation.schema.json'))
        validator.validate(request)
        self.assertIsNone(request['inputs']['changes']['code'])
        self.assertNotIn('id', request['inputs']['changes'])
        self.assertEqual(request['inputs']['changes']['rating'], '9007199254740993')
        with self.assertRaises(ValueError):
            decode('{"target":"demo.items","target":"demo.secret"}')
        with self.assertRaises(ValidationError):
            validator.validate(request | {'projection':'internal'})


if __name__ == '__main__':
    unittest.main()