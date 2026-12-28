# Getting started with ARP contracts

[Español](../../es/getting-started/getting-started.md) · [Public documentation](../../README.md)

ARP contracts describe observable behavior independently of implementation language. This repository provides
specifications, schemas, examples and finite verification fixtures. It does not install a runtime or an ERP.

## Prerequisites and installation

Install Git and Docker Engine. The first run requires network access to download the image and Python dependencies.
No database, PHP, Java, .NET or Angular installation is required for the offline API verifier.

```bash
git clone https://github.com/alxarafe/arp-contract.git
cd arp-contract
docker run --rm -v "$PWD:/repo:ro" -w /repo python:3.12-slim \
    sh -ec 'pip install -r tools/requirements.txt && PYTHONDONTWRITEBYTECODE=1 python tools/check_api_draft.py'
```

The checkout is mounted read-only. The verifier reports `PASS` and the number of API metadata vectors when successful.
It checks finite candidate documents, not a running HTTP service. Use the complete Python image with Git for the
separate historical documentation verifier described in [repository instructions](../../../../AGENTS.md).

## Read a minimal example

The existing [target catalog](../../../../examples/api/v1/targets.json) contains:

```json
{"apiVersion":"arp.targets/v1","targets":[{"target":"demo.items","label":"Artículos"}]}
```

The format identifier selects the document generation. The target identifies a public resource and the label is
its display text. This example does not grant permission to invoke the resource. The application determines exposure.

Compare the catalog with its [schema](../../../../schemas/api/v1/targets.schema.json) and the associated
[metadata example](../../../../examples/api/v1/metadata.json). The latter describes offered operations, fields,
identity and pagination. The [API candidate specification (Spanish)](../../../features/arp-api-001-002a.md)
explains the semantic conditions that a schema alone cannot establish.

## Next steps

Read the [contract reference guide](../reference/contracts.md) before implementing a consumer or runtime.
For a running example, use the separate [Angular demonstration](../../../../demo/client/angular/README.md)
and its pinned dependencies. The demonstration is evidence for its own scope, not all implementations.
Check the [release inventory](../../../../releases/README.md) and annotated tags before selecting a published version.