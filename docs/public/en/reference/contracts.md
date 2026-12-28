# Contract reference guide

[Public documentation](../../README.md) · [Getting started](../getting-started/getting-started.md)

This is a navigation guide, not a new specification or a change to normative precedence. The linked documents
retain their own status, language and scope.

## Find the relevant contract

| Area | Source |
| --- | --- |
| Scalar dictionary and exact integers | [Dictionary candidate (Spanish)](../../../dictionary.md) |
| Metadata terminology | [Metadata (Spanish)](../../../metadata.md) |
| Resource read and identity | [LIST/GET](../../../features/arp-cds-listget-001.md) |
| Resource writes | [CRUD write](../../../features/arp-crud-001a.md) |
| Modules and menus | [Modules](../../../features/arp-modules-001.md), [Menus](../../../features/arp-menus-001.md) |
| Service invocation | [Services](../../../features/arp-services-002.md) |
| Generic client API | [API candidate (Spanish)](../../../features/arp-api-001-002a.md) |

The integer candidate explicitly takes precedence on integer semantics over the archived dictionary rules.
Do not infer a general precedence rule from that exception. Read the status and references of each source.

## Inspect the executable assets

- [Schemas](../../../../schemas/) describe document structure and format generations.
- [Examples](../../../../examples/) illustrate documents; they are not permission grants.
- [Fixtures](../../../../fixtures/) provide finite positive, negative and expected cases.
- [Verification tools](../../../../tools/) check specific structural and semantic properties offline.

For the generic API, compare the [catalog](../../../../examples/api/v1/targets.json),
[metadata](../../../../examples/api/v1/metadata.json) and [composite identity example](../../../../examples/api/v1/composite.json).
The [invocation schema](../../../../schemas/api/v1/invocation.schema.json) describes the neutral envelope;
operation-specific input validation and authorization remain necessary. The API candidate defines the effective
operations as the intersection of declaration, publication, technical enablement and current authorization.
The server reevaluates permissions; metadata is not an irrevocable grant.

## Interpret status and evidence

A candidate describes a proposed contractual scope under review; it is not a published release merely because
its schemas or fixtures exist. Accepted design decisions and open questions are recorded in the
[master CRUD record (Spanish)](../../../ARP-CRUD-decisiones-y-hoja-de-ruta.md).
[Proposals](../../../proposals/) must not be treated as adopted contracts without evidence of acceptance.
[Historical documents](../../../history/README.md) retain their original scope and must be read with their status.

Distinguish schema validation, finite semantic verification and actual runtime conformance. The first two do not
prove the third. Consult [compatibility](../../../compatibility.md), the relevant implementation's evidence and
its exact revision before claiming support. Publication is governed by [versioning](../../../versioning.md),
[release process](../../../release-process.md) and the [release inventory](../../../../releases/README.md).