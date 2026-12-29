# Metadata authoring and projection policy

Date: 29 December 2026. Status: accepted design direction; contractual formalization and runtime qualification pending.

This record complements A08–A09, A12–A14 and D02 in the [master CRUD record](../ARP-CRUD-decisiones-y-hoja-de-ruta.md).
It does not supersede executable schemas, approve DDL generation or activate historical authority proposals.

## Physical metadata and development tooling

Physical observations are read-only, regenerable cache artifacts, not versioned business definitions. Cache removal
must not lose semantic information. Regeneration for known resources may be automatic; it does not authorize schema
changes or establish compatibility by itself. A proposed physical structure derived from logical metadata and the
Data Dictionary is not evidence of the actual database structure. Keep those concepts distinct.

Development tooling should discover and select existing tables, export physical definitions for inspection and
produce editable logical prototypes using the existing dictionary. Reuse compatible dictionary elements where
justified; report ambiguity rather than inventing business semantics. Initial and incremental authoring must not
overwrite existing logical definitions or automatically incorporate new tables into the functional model.
Generic discovery and generation belong to ARP, not to each consumer. The consumer selects scope and approves
semantic changes. Historical observations may be retained as evidence outside the ordinary cache lifecycle.

## Logical definitions and projections

General logical definitions may inherit physical attributes and specialize them through the dictionary and neutral
constraints. Inferred semantics remain observation-dependent. Autonomous logical definitions remain a design goal
under D02; their grammar is not approved by this record.

Functional resources must use projections, including internal managed operations; general logical definitions remain
available for resolution, authoring and compatibility analysis. The recommended selection is an explicit list of
attributes. Development generators should produce explicit lists by default, even when selecting every attribute.

An optional dynamic complete selection using `fields: "*"` is accepted as a design direction. It selects all
resolvable attributes of the immediate source, whether a logical entity or another projection. It must not recover
attributes or operations excluded by that source. New resolvable attributes may appear after observation refresh;
this is intentional for dynamic selection, not the recommended default. The current schema still requires a
nonempty explicit list. Wildcard syntax, ordering, diagnostics and limits require shared contract qualification
before implementation is considered conformant. No mixed lists, patterns or exclusions are proposed here.

Attributes outside a projection are not exposed by that projection. Physical constraints on omitted columns may
still affect operation viability. Selection does not grant authorization; declaration, publication, technical
capability and authorization remain independent controls under A14. A complete selection is not a security policy.

## Incremental qualification

Start with the four-table business example in the PHP consumer. Export actual observations, then qualify discovery
and selection, dictionary-assisted prototypes, logical semantics, physical proposals, explicit projections, dynamic
selection and publications in functional increments. Review only the affected contracts at each step; update shared
schemas and vectors together when a change is justified, then verify the engine and real consumer. Other engines
must follow the resulting shared semantics, not necessarily the PHP implementation architecture.

Acceptance must cover cache regeneration, preservation of existing semantic sources, explicit selection stability
when a physical column is added, dynamic selection refresh, derived projection boundaries, publication constraints
and deterministic resolution. Existing explicit-list behavior must remain covered. Compatibility states and D03
remain subject to their own qualification. No release, runtime parity or completed implementation is claimed.
