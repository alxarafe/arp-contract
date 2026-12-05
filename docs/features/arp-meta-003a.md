# ARP-META-003A — Minimal declarative CRUD contracts

Status: unreleased candidate; static verification only. Applies A07, A09, A12 and A13 of the
[master decisions](../ARP-CRUD-decisiones-y-hoja-de-ruta.md).

A Logical Definition requires only `apiVersion` and `id`. Absent `physical` defaults to `id`;
absent `fields` means an empty specialization map over the observed physical model.
Explicit references, overlays and constraints retain their validation. Null never means absence.

Projection `fields` remains required, nonempty, unique, explicit and ordered. New physical columns
are never exposed automatically. Absent `operations` on a direct projection means LIST, GET, CREATE,
UPDATE and DELETE. On a derived projection it inherits the resolved source operations, including an
empty set. Explicit `operations: []` means none. Derived fields and operations cannot expand the source.
Resolve sources first, rejecting cycles and missing references with the existing checks.

Declaration supplies candidate operations only: publication, technical capability and authorization
remain independent requirements. Identity still comes from physical evidence and the trusted registry;
no PK, UI layout or additional logical properties are introduced. A13 runtime identity/write guarantees
remain unchanged and require their own runtime evidence.

[Minimal logical example](../../examples/minimal-crud/metadata/modules/demo/logical/items.yaml),
[direct projection](../../examples/minimal-crud/metadata/modules/demo/projections/items-crud.yaml) and
[derived projection](../../examples/minimal-crud/metadata/modules/demo/projections/items-summary.yaml)
are separate from the unchanged, explicit demo documents. They need no dictionary or presentation file.
[Fixtures](../../fixtures/metadata/v1/minimal-crud.json) run through `check_metadata_draft.py` and cover
defaults, restricted/empty inheritance, field ordering, expansions, nulls and explicit validation.
Existing discovery accepts minimal logical documents. The read-only oracle resolves defaults before
checking its LIST/GET capability limit: five declared defaults do not enable writing in that profile.

No new dependencies, runtime implementation, DDL, types, business rules or advanced compatibility.
No schema IDs, apiVersion values or previous fixture identities change. This is not native conformance.

Verification in Docker/Python 3.13.5: 81 focused tests passed across base metadata, read resolution,
LIST/GET and discovery. All four affected verifiers passed, including 27 new minimal CRUD cases.
The documentation checker passed (380 local references, 25 intact historical documents).
`git diff --check` passed. No native runtime or database execution was performed.