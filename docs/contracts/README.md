# Contract inventory

[Documentation index](../README.md) · [Public reference guide](../public/en/reference/contracts.md)

This inventory is a navigation aid, not a specification. It does not approve candidates, withdraw existing
contract guarantees or establish new precedence.

## Candidate documents

| Scope | Source |
| --- | --- |
| Integer semantics | [Integer candidate](../features/arp-integer-001.md), [dictionary](../dictionary.md) |
| Neutral writes | [CRUD write candidate](../features/arp-crud-001a.md) |
| Configuration and discovery | [Metadata 002A](../features/arp-meta-002a.md) |
| Minimal declarative CRUD | [Metadata 003A](../features/arp-meta-003a.md) |
| Declarative publication | [Metadata 006A](../features/arp-meta-006a.md) |
| Generic client API | [API 001/002A](../features/arp-api-001-002a.md) |

The integer candidate explicitly supersedes earlier integer semantics only. The write candidate retains its
original review status; consult the [master CRUD record](../ARP-CRUD-decisiones-y-hoja-de-ruta.md) for subsequent
implementation evidence and decisions rather than treating its dated status as a current runtime inventory.

## Historical specification entry points

The following paths lead to preserved documents. Archiving does not itself revoke their guarantees.

- [Scalar dictionary](../features/arp-dict-001.md).
- [CDS model](../features/arp-cds-001.md), [physical model](../features/arp-cds-phy-001-borrador.md),
  [read core](../features/arp-cds-read-001.md), [LIST/GET](../features/arp-cds-listget-001.md).
- [Physical compatibility and historical data](../features/arp-cds-001-compatibility-and-historical-data.md).
- [Declarative resources](../features/arp-res-001-borrador-especificacion.md).
- [Modules](../features/arp-modules-001.md), [menus](../features/arp-menus-001.md).
- [Operation semantics](../features/arp-services-001.md), [invocation and results](../features/arp-services-002.md).
- [Contract 1.0 draft entry](../contract-v1-draft.md) and [review](../review-contract-v1.md).

## Executable assets and publication

Consult [schemas](../../schemas/), [examples](../../examples/) and [fixtures](../../fixtures/) alongside the
relevant source. The [quality index](../qa/README.md) describes verification boundaries. Publication status is
recorded separately in the [release inventory](../../releases/README.md) and [versioning policy](../versioning.md).
