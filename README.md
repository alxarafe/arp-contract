[Spanish version](README_es.md)

# Alxarafe Resource Platform — Contracts

[![Contract checks](https://github.com/alxarafe/arp-contract/actions/workflows/contract-checks.yml/badge.svg?branch=main)](https://github.com/alxarafe/arp-contract/actions/workflows/contract-checks.yml)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

**arp-contract** defines the language-neutral observable behavior of Alxarafe Resource Platform (ARP).
It contains specifications, schemas, examples, conformance fixtures and offline verification tools, not an ERP or runtime.
Independent PHP, Java and .NET implementations adopt contracts separately. Applications retain ownership of business
rules, authorization and persistence decisions.

## What you can explore

- Portable scalar dictionaries and exact integer semantics.
- Physical and logical metadata, projections, resource reads and writes.
- Candidate module, menu, service and generic CRUD API profiles.
- A separate Angular demonstration consuming metadata through AUR.

These are areas of the repository, not a claim of released or uniform runtime support. Consult the
[documentation index](docs/README.md) for status and precedence, and [release inventory](releases/README.md)
for release information. The prepared v0.1.0 inventory is not proof of publication; consult annotated Git tags.

## Quick start

Requires Git and Docker Engine for the following isolated offline-verifier example (the first run downloads the
image and Python dependencies). No database or ARP runtime is needed for this check.

```bash
git clone https://github.com/alxarafe/arp-contract.git
cd arp-contract
docker run --rm -v "$PWD:/repo:ro" -w /repo python:3.12-slim \
     sh -c 'pip install -r tools/requirements.txt && PYTHONDONTWRITEBYTECODE=1 python tools/check_api_draft.py'
```

The API verifier checks finite candidate fixtures, not a live backend. A minimal example is the
[target catalog](examples/api/v1/targets.json), which describes a public resource target:

```json
{"apiVersion":"arp.targets/v1","targets":[{"target":"demo.items","label":"Artículos"}]}
```

See the [catalog schema](schemas/api/v1/targets.schema.json) and the
[API candidate specification (Spanish)](docs/features/arp-api-001-002a.md).
For the live demonstration, follow its [Docker setup](demo/client/angular/README.md), including the pinned sibling repositories.

## Documentation and contribution

- [Getting started guide](docs/public/en/getting-started/getting-started.md)
- [Public documentation](docs/public/README.md)
- [Engineering and contractual documentation](docs/README.md)
- [Versioning](docs/versioning.md), [release process](docs/release-process.md) and [changelog](CHANGELOG.md)
- [Contribution guide](CONTRIBUTING.md)
- [Repository instructions](AGENTS.md) and [AI entry point](llms.txt)

Review specification, schema and fixture changes together. Do not treat proposals or historical evidence as current
runtime conformance. See [license](LICENSE).