# Consolidated capability catalog

Non-normative documentary baseline. This catalog describes the union of researched database capabilities, not the
features implemented by ARP. No minimum engine version, deployment requirement or MVP selection is established.

IDs are stable semantic identifiers, independent of engine syntax. A capability describes behavior; attributes
parameterize it, mechanisms implement it, and availability conditions limit it. Do not introduce a separate ID solely
for a syntax variant. Distinguish declared, effective, observable and ARP-supported behavior. The inventory scope
includes optional components explicitly; their presence is not inferred.

The original inventory references use `m/y/p/s/o` plus the original starting line (MariaDB/MySQL/PostgreSQL/SQL
Server/Oracle). `A-*` refers to the audit findings in [the retained catalog source](evidence-a6/ARP-A2E5BIS-A6.3-capability-catalog.md.txt),
which also contains the reverse inventory index, full original definitions and uncertainty notes. The original five
inventories remain unchanged. See [matrix](comparative-matrix.md) and [review decisions](review-decisions.md).

## Family counts

| Family | Capabilities |
| --- | ---: |
| DATA | 48 |
| STRUCTURE | 41 |
| INTEGRITY | 16 |
| INDEX | 20 |
| PARTITION | 15 |
| PROGRAM | 21 |
| QUERY | 33 |
| MUTATION | 21 |
| TRANSACTION | 17 |
| TEMPORAL | 19 |
| SPECIALIZED | 39 |
| SECURITY | 18 |
| METADATA | 9 |
| OPTIMIZATION | 16 |
| RESILIENCE | 23 |
| ADMINISTRATION | 14 |
| Total | 370 |

## DATA

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.integer-type` | Numeric | Exact integer; bit capacity, signedness, limits, display width and aliases; ZEROFILL is not precision. | `m8`, `y10`, `p11`, `s10`, `o10` | 41 |
| `cap.decimal-type` | Numeric | Exact decimal; precision, scale (including negative), sign, rounding, range and unspecified precision. | `m10`, `y10`, `p11`, `s10`, `o10` | 42 |
| `cap.floating-point-type` | Numeric | Approximate number; radix, precision, range, special values and decimal versus binary FLOAT. | `m10`, `y10`, `p11`, `s10`, `o10` | 43 |
| `cap.monetary-type` | Numeric | Dedicated monetary semantics; scale, range, locale; not arbitrary decimal or ISO currency. | `p11`, `s10`, `o10` | 44 |
| `cap.boolean-type` | Boolean | Logical values; effective domain, UNKNOWN/NULL, coercion and numeric alias versus logical type. | `m8`, `y10`, `p11`, `s10`, `o10` | 45 |
| `cap.bit-string-type` | Binary | Bit sequence; fixed/variable length, distinct from Boolean or integer. | `m11`, `y10`, `p11`, `s10` | 46 |
| `cap.character-type` | Character | Fixed/variable string; byte, character or code-unit length, padding, Unicode and empty strings. | `m11`, `y12`, `p13`, `s12`, `o13` | 47 |
| `cap.large-text-type` | Character | Large text; limits, encoding, access and out-of-row storage. | `m11`, `y12`, `p13`, `s12`, `o13` | 48 |
| `cap.binary-type` | Binary | Fixed/variable bytes; length, padding, operations and coercion. | `m11`, `y12`, `p13`, `s12`, `o13` | 49 |
| `cap.large-binary-type` | Binary | Large binary object; length, locator/value access and lifecycle. | `m11`, `y12`, `p13`, `p50`, `s12`, `s57`, `o13`, `o68` | 50 |
| `cap.character-encoding` | Character | Data and connection encoding; server/database/column scope, repertoire and conversion. | `m16`, `m44`, `m101`, `y12`, `y46`, `y110`, `p151`, `s12`, `o13`, `o183` | 51 |
| `cap.collation` | Character | Text ordering/equivalence; sensitivity, provider, version, levels, determinism and uniqueness. | `m16`, `m44`, `m101`, `y12`, `y110`, `p22`, `p151`, `s164`, `o29`, `o183` | 52 |
| `cap.date-type` | Temporal | Date representation; range, calendar and potential time component; DATE is not universally equivalent. | `m13`, `y14`, `y83`, `p13`, `p102`, `s14`, `o16` | 53 |
| `cap.time-type` | Temporal | Time representation; range, duration versus time of day, precision and optional offset. | `m13`, `y14`, `p13`, `s14`, `o16` | 54 |
| `cap.timestamp-type` | Temporal | Date/time stamp; precision, range, instant/local, offset, region and zone normalization. | `m13`, `y14`, `y83`, `p13`, `p102`, `s14`, `o16` | 55 |
| `cap.year-type` | Temporal | Dedicated year representation; range and coercion. | `m13`, `y14` | 56 |
| `cap.interval-type` | Temporal | Temporal duration; calendar and physical components, precision, signs and arithmetic. | `m13`, `p13`, `p102`, `s14`, `o16` | 57 |
| `cap.uuid-type` | Identifier | UUID identifier type; representation, comparison, format and validation versus untyped bytes. | `m14`, `y16`, `p13`, `s16`, `o19` | 58 |
| `cap.network-address-type` | Identifier | IPv4/IPv6 network/address or MAC; family, prefix and comparison/conversion semantics. | `m14`, `y16`, `p13` | 59 |
| `cap.physical-row-locator` | Identifier | Physical/internal row or object reference; stability, scope, reuse and validity; not logical key. | `p13`, `p50`, `o19`, `o29` | 60 |
| `cap.row-version-token` | Identifier | Concurrency value changing on updates; scope, granularity, precision and no-op behavior; not a clock. | `s24`, `o29` | 61 |
| `cap.enumerated-value-set` | Enumeration | Explicit enumerated value set; order, typing, reuse and coercion. | `m12`, `y12`, `p16`, `o19`, `A-ENUM` | 62 |
| `cap.multi-valued-enumeration` | Enumeration | Selection of multiple declared members; order, duplicates and encoding. | `m12`, `y12` | 63 |
| `cap.reusable-domain` | Domain | Reusable value properties and constraints; base type, validation, defaults and association. | `p16`, `o19`, `o29`, `o181`, `A-ENUM` | 64 |
| `cap.multi-column-domain` | Domain | Domain associated with multiple columns as a unit; order, properties and joint conditions. | `A-DOMAIN` | 65 |
| `cap.array-type` | Collection | Indexed collection; element type, dimensionality, declared/effective limits and order. | `p16`, `o19`, `A-ARRAY` | 66 |
| `cap.nested-collection-type` | Collection | Collection with separate storage and lifecycle; element type, order and parent association. | `o19`, `o65` | 67 |
| `cap.composite-type` | Structured | Value with typed fields; identity, composition, nulls and evolution. | `p16`, `o19` | 68 |
| `cap.object-type` | Structured | Type with attributes, methods, identity/references and possible inheritance. | `o19`, `o156`, `s16` | 69 |
| `cap.reference-type` | Structured | Reference to object-type instance; identity, scope and integrity guarantees. | `o19`, `o156` | 70 |
| `cap.range-type` | Collection | Typed value interval; open/closed or infinite bounds, empty range and normalization. | `p16`, `p102`, `o19` | 71 |
| `cap.multirange-type` | Collection | Set of ranges; normalization, cardinality and operations. | `p16`, `p102` | 72 |
| `cap.variant-type` | Structured | Polymorphic value with runtime type; metadata, limits and conversion. | `s16`, `o19` | 73 |
| `cap.user-defined-type` | Structured | User-defined type; alias versus new type, representation, operations and dependencies. | `p16`, `s16`, `o19` | 74 |
| `cap.anchored-type` | Structured | Type inferred from another declaration; resolution time and procedural versus column scope. | `m15` | 75 |
| `cap.table-valued-type` | Structured | Tabular structural type for variables or parameters; columns, constraints and binding. | `s59`, `s16` | 76 |
| `cap.json-type` | Structured | Declared JSON representation; text/binary, root, duplicates, order, precision and lexical preservation. | `m14`, `m86`, `y16`, `y97`, `p13`, `p120`, `s16`, `s138`, `o19`, `o146` | 77 |
| `cap.xml-type` | Structured | Declared XML type; text/binary, document/fragment, validation and storage; no implied XSD. | `m14`, `m88`, `y101`, `p13`, `p125`, `s16`, `s134`, `o19`, `o144`, `A-XML` | 78 |
| `cap.spatial-type` | Structured | Geometric/geographic value; shapes, CRS/SRID, dimensions, units and geodesy. | `m14`, `m83`, `y16`, `y94`, `p13`, `p117`, `s16`, `s132`, `o19`, `o141` | 79 |
| `cap.vector-type` | Structured | Vector representation; dimension, precision, dense/sparse/binary formats and nullability. | `m14`, `m89`, `y16`, `p129`, `s16`, `s141`, `o19`, `o151` | 80 |
| `cap.dynamic-key-value-type` | Structured | Key/value pair structure; value type, encoding, nesting and distinction from JSON. | `m86`, `y101`, `p125` | 81 |
| `cap.hierarchical-path-type` | Structured | Hierarchical path representation; encoding, comparison and no implicit integrity. | `s147` | 82 |
| `cap.text-search-representation` | Structured | Specialized token or linguistic query representation; dictionary, positions and normalization. | `p13`, `p127` | 83 |
| `cap.external-file-value` | Binary | External file reference value; access, transactionality, location and permissions. | `o13`, `o68`, `s57` | 84 |
| `cap.type-cast` | Conversion | Explicit/implicit conversion; loss, truncation, rounding, zone, encoding and custom rules. | `m8`, `y12`, `p16`, `p93`, `s12`, `o183`, `A-NORMALIZE` | 85 |
| `cap.uuid-generation` | Identifier | UUID generation; version, format, temporal order and distinction from generic random identifiers. | `y16`, `o19`, `A-UUID` | 86 |
| `cap.uuid-validation` | Identifier | Validation of UUID format/version and conversion to representation; independent of generation. | `y16`, `o19`, `A-UUID` | 87 |
| `cap.network-address-conversion` | Identifier | Address conversion and validation; format, family, binary representation and prefix. | `m14`, `y16` | 88 |

## STRUCTURE

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.namespace` | Namespace | Namespace; catalog/database/schema/owner scope, qualification, resolution and identifier rules. | `m96`, `y110`, `p143`, `s51`, `o165`, `o179` | 94 |
| `cap.table` | Table | Permanent physical relation; name, columns, owner, persistence and storage options. | `m38`, `y41`, `p44`, `s51`, `o61` | 95 |
| `cap.temporary-table` | Table | Temporary table; definition/data visibility, scope, durability and ON COMMIT. | `m38`, `y41`, `p44`, `s51`, `o61` | 96 |
| `cap.unlogged-table` | Table | Reduced logging or durability table; recovery, replication and mode-specific differences. | `p44`, `o72` | 97 |
| `cap.external-table` | Table | Table over external source; driver, format, writes, pushdown and transaction; no presumed local copy. | `m38`, `m40`, `y41`, `p44`, `p53`, `s51`, `s61`, `o61` | 98 |
| `cap.distributed-table` | Table | Physically distributed table; nodes, availability, consistency and placement. | `m38`, `m40`, `y41`, `s85`, `o65` | 99 |
| `cap.inherited-table` | Table | Structural inheritance and descendant access; columns, constraints and identity not automatically propagated. | `p44`, `p48` | 100 |
| `cap.typed-table` | Table | Type-based table; structural domain/object association, evolution and dependencies. | `p44`, `o61` | 101 |
| `cap.table-variable` | Table | Relational variable; scope, memory and compilation, not necessarily RAM-resident. | `s59` | 102 |
| `cap.column` | Column | Declared/effective column; name, ordinal, type, nullability, comment, options and origin. | `m16`, `y22`, `p23`, `s26`, `o29` | 103 |
| `cap.invisible-column` | Column | Column excluded from implicit projection or server-managed/hidden; explicit access and catalog visibility distinct. | `m16`, `m159`, `y18`, `s26`, `o26`, `o29` | 104 |
| `cap.sparse-column` | Column | Null-optimized representation and column sets; restrictions and physical savings. | `s26`, `s65` | 105 |
| `cap.column-default` | Default | Default value; absent, NULL, literal, expression, reference, function, normalization and incompatibilities. | `m17`, `y18`, `p18`, `s22`, `o26` | 106 |
| `cap.default-on-null` | Default | Apply default on explicit NULL; INSERT/UPDATE and trigger effects. | `o22`, `o26`, `A-DEFAULT` | 107 |
| `cap.automatic-update-value` | Default | Automatic value update on row modification; semantic triggers and scope. | `m17`, `y18`, `y83`, `p20`, `s22`, `o26`, `A-DEFAULT` | 108 |
| `cap.generated-column` | Value generation | Expression-derived column; virtual/stored, dependency, determinism, indexing and writes. | `m19`, `y18`, `p20`, `s22`, `o26` | 109 |
| `cap.identity-column` | Value generation | Generated column identity; ALWAYS/BY DEFAULT, start, step, override and gaps; not necessarily PK. | `m20`, `y20`, `p18`, `s18`, `o22` | 110 |
| `cap.sequence` | Value generation | Independent generator; type, start, bounds, cycle, cache, order, ownership, state and irreversible consumption. | `m20`, `y20`, `p18`, `s20`, `o22` | 111 |
| `cap.generated-primary-key` | Value generation | Automatic primary key and column when declaration absent; visibility and origin distinct from ROWID. | `A-GIPK` | 112 |
| `cap.view` | View | Logical relation over query; columns, security, algorithm, validity, access and definition. | `m56`, `y67`, `p77`, `s91`, `o98` | 113 |
| `cap.updatable-view` | View | Write through view; supported operations, key preservation, CHECK OPTION and trigger effects. | `m56`, `y67`, `p77`, `s91`, `o98` | 114 |
| `cap.materialized-view` | View | Persist query results; full/incremental or synchronous/deferred refresh, indexes and eligibility. | `m56`, `y67`, `p79`, `s93`, `o100` | 115 |
| `cap.view-query-rewrite` | View | Substitute queries with materialized results; eligibility, consistency, permissions and cost. | `s93`, `o100`, `o223` | 116 |
| `cap.synonym` | Namespace | Object alias; public/private scope, resolution and dependencies; does not grant privileges. | `s101`, `o111` | 117 |
| `cap.storage-engine` | Storage | Storage engine/method per table or product; transactional properties, formats, compatibility and plugins. | `m40`, `m42`, `m44`, `m163`, `y43`, `y46`, `p46`, `s51`, `s55`, `o61` | 118 |
| `cap.clustered-row-storage` | Storage | Physical organization by key, IOT or clustering; persistence, order and logical key relationship. | `y35`, `s40`, `o61`, `p186` | 119 |
| `cap.table-cluster-storage` | Storage | Physical grouping of rows across tables by key/hash; not a clustered index. | `o61` | 120 |
| `cap.columnar-storage` | Storage | Column-oriented physical organization; persistence, order, compression and in-memory acceleration distinct. | `m40`, `p46`, `s42`, `s51`, `o70` | 121 |
| `cap.memory-optimized-storage` | Storage | Memory-optimized storage/execution; durability, compilation and recovery separate. | `m40`, `y43`, `s55`, `o70` | 122 |
| `cap.tablespace` | Storage | Logical storage container; files, groups, quotas, location and object placement. | `m44`, `y48`, `p46`, `s53`, `o65` | 123 |
| `cap.large-object-storage` | Storage | Inline/out-of-line large values and LOB storage; locator, chunk, compression and lifecycle. | `p50`, `s57`, `o68` | 124 |
| `cap.table-storage-options` | Storage | Physical options; row format, fillfactor, page, logging, size, cache, read-only, parameters and limits. | `m44`, `y46`, `y48`, `p46`, `p50`, `s53`, `s63`, `s65`, `o65`, `o72` | 125 |
| `cap.storage-compression` | Storage | Physical compression by table/column/LOB/page; algorithm, level and scope; distinct from COMPRESS function. | `m16`, `m42`, `m44`, `y46`, `p22`, `p50`, `s63`, `o68`, `o70` | 126 |
| `cap.storage-deduplication` | Storage | Physical data/LOB deduplication; scope, costs and requirements. | `o68` | 127 |
| `cap.object-create` | Lifecycle | DDL object creation; IF NOT EXISTS, FORCE, replacement and declaration normalization. | `m118`, `y139`, `p173`, `s91`, `o98`, `o72`, `A-NORMALIZE` | 128 |
| `cap.object-alter` | Lifecycle | Structural evolution; online/offline algorithms, rewrite, locking, validation and dependencies. | `m118`, `y139`, `p173`, `s91`, `o72` | 129 |
| `cap.object-drop` | Lifecycle | Object deletion; dependencies, cascade, effects and conditions. | `m118`, `y139`, `p173`, `o130` | 130 |
| `cap.object-rename` | Lifecycle | Rename preserving identity where applicable; references and dependencies. | `m118`, `y139`, `o89` | 131 |
| `cap.table-clone-definition` | Lifecycle | Create from existing definition; copied elements, indexes, constraints, identity and data. | `m118`, `y139` | 132 |
| `cap.table-create-as-query` | Lifecycle | Create relation from query; column inference, target and transactional behavior. | `m118`, `y139`, `s176`, `o72` | 133 |
| `cap.edition-based-object-evolution` | Lifecycle | Coexisting logical object versions and gradual migration; editioning views and crossedition triggers. | `o113` | 134 |

## INTEGRITY

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.primary-key` | Key | Declared relational identifier; ordered columns, nullability, associated index; generation separate. | `m25`, `y27`, `p28`, `s33`, `o36`, `A-GIPK` | 140 |
| `cap.unique-constraint` | Uniqueness | Declared tuple uniqueness; whole/partial NULL, collation, prefixes, scope and deferral. | `m25`, `y27`, `p28`, `p34`, `s33`, `s37`, `o36`, `o41`, `A-NULL` | 141 |
| `cap.conditional-uniqueness` | Uniqueness | Uniqueness for eligible rows; predicate, NULL exclusion and expression semantics. | `p34`, `s37`, `o51` | 142 |
| `cap.not-null-constraint` | Nullability | Prohibit NULL; name, validation, inheritance and effective state. | `m25`, `y27`, `p28`, `p30`, `s33`, `o36` | 143 |
| `cap.foreign-key` | Referential | Declared reference between keys; order, eligibility, scope, auxiliary indexes and MATCH. | `m26`, `y27`, `y29`, `p28`, `p32`, `s35`, `o36` | 144 |
| `cap.referential-action` | Referential | Action on referenced key UPDATE/DELETE; NO ACTION, RESTRICT, CASCADE, SET NULL/DEFAULT; effects and cycles. | `m26`, `m28`, `y29`, `p32`, `s35`, `o39` | 145 |
| `cap.check-constraint` | Check | Column/row integrity predicate; UNKNOWN, expressions, name, timing and state. | `m25`, `y27`, `p28`, `s33`, `o36` | 146 |
| `cap.exclusion-constraint` | Exclusion | Prohibit tuple matches using operators; operators, classes, index and deferrability. | `p28`, `p34`, `o41` | 147 |
| `cap.cross-table-assertion` | Assertion | General declarative cross-table predicate maintained by engine; timing, scope, dependencies and permissions. | `A-ASSERT` | 148 |
| `cap.constraint-enforcement-control` | Enforcement | Enable/disable at object or session scope; DML, replication and optimizer trust effects. | `m29`, `y27`, `p30`, `s38`, `o45`, `A-FKCHECK` | 149 |
| `cap.constraint-validation-control` | Validation | Validate existing rows; validated/unvalidated state and retroactive validation separate from enforcement. | `m29`, `y29`, `p30`, `s38`, `o45`, `A-FKCHECK` | 150 |
| `cap.constraint-deferral` | Enforcement | Defer checking to transaction point; eligibility, initial and changed mode. | `y27`, `y29`, `p28`, `s33`, `o43` | 151 |
| `cap.constraint-inheritance` | Enforcement | Propagate constraints to related/inherited objects; eligibility, exclusions and changes. | `p30`, `p48` | 152 |
| `cap.constraint-optimizer-trust` | Validation | Optimizer trust in declared constraints; independent of actual validation and enforcement. | `p30`, `s38`, `o45` | 153 |
| `cap.foreign-table-integrity-declaration` | Validation | Declare constraints over external source without assuming local enforcement; trust, FDW and incorrect-result risk. | `p53`, `A-FOREIGN` | 154 |
| `cap.constraint-index-association` | Key | Associate constraint with index; automatic creation, ownership, reuse and lifecycle. | `m26`, `y29`, `y35`, `p28`, `p32`, `s33`, `s40`, `o43`, `o55` | 155 |

## INDEX

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.index` | Access method | Access structure; B-tree/hash/R-tree/GiST/SP-GiST/GIN/BRIN/bitmap/reverse-key/domain/custom, uniqueness and scope. | `m30`, `y32`, `p36`, `s40`, `s42`, `o48` | 161 |
| `cap.composite-index` | Key composition | Multi-component index; order, direction, NULL ordering, prefix and operator class per component. | `m30`, `y32`, `p36`, `s40`, `o48` | 162 |
| `cap.prefix-index` | Key composition | Index value prefix; length, comparison, selectivity and possible loss of full uniqueness. | `m30`, `y32` | 163 |
| `cap.expression-index` | Expression | Index expression result directly or through derived column; determinism, types and restrictions. | `m30`, `y32`, `p36`, `s40`, `o26`, `o48` | 164 |
| `cap.predicate-index` | Predicate | Index row subset by predicate; evaluation, query matching and maintenance. | `y32`, `p34`, `p36`, `s40`, `o51` | 165 |
| `cap.covering-index` | Covering | Non-key included columns; limits, uniqueness and coverage without changing key order. | `y32`, `p36`, `s40`, `o51` | 166 |
| `cap.index-optimizer-exclusion` | Visibility | Exclude index from optimizer while retaining maintenance and applicable integrity; distinct from disable. | `m32`, `m159`, `y32`, `p36`, `s40`, `o53` | 167 |
| `cap.index-disable` | Visibility | Disable or mark index unusable; maintenance, access, integrity and restoration. | `s40`, `o53` | 168 |
| `cap.columnstore-index` | Access method | Columnar index/structure; clustered/nonclustered, ordering, compression and segments. | `s42`, `s63`, `o70` | 169 |
| `cap.fulltext-index` | Access method | Linguistic search index; tokenization, updates, synchronization and coverage. | `m30`, `m91`, `y32`, `y103`, `p127`, `s42`, `s144`, `o154` | 170 |
| `cap.spatial-index` | Access method | Spatial object index; structure, SRID, tessellation, dimensions and operators. | `m30`, `m83`, `y32`, `y94`, `p117`, `s42`, `s132`, `o141` | 171 |
| `cap.xml-index` | Access method | XML structure index; primary/secondary/selective, paths, storage and restrictions. | `s42`, `s134`, `o144` | 172 |
| `cap.json-index` | Access method | Specialized JSON document/path index; native method, expression and multivalue distinct. | `m86`, `y32`, `y97`, `p120`, `s42`, `s136`, `s138`, `o146`, `A-SQLJSON` | 173 |
| `cap.multi-valued-index` | Access method | Index multiple elements per row; supported types, predicates and integrity. | `y32`, `y97`, `o146` | 174 |
| `cap.vector-index` | Access method | Specialized vector index; algorithm, metric, dimensions, recall, restrictions and maturity. | `m89`, `y101`, `p129`, `s42`, `s141`, `o151`, `A-VECTOR`, `A-SQLVECTOR` | 175 |
| `cap.index-operator-class` | Access method | Select/extend index access method operators; types and semantics. | `p36`, `o48` | 176 |
| `cap.index-storage-options` | Placement | Index placement and physical attributes; fillfactor, compression, tablespace, local/global and limits. | `m30`, `m44`, `y48`, `p36`, `s44`, `o48`, `o53` | 177 |
| `cap.index-online-maintenance` | Maintenance | Concurrent/online index creation/rebuild; locking, resumption, resources and transaction restrictions. | `p36`, `p66`, `p173`, `s44`, `s202`, `o53`, `o89` | 178 |
| `cap.index-rebuild` | Maintenance | Reorganize, rebuild or remove index; state, concurrency, statistics and association effects. | `p36`, `p186`, `s202`, `o89` | 179 |
| `cap.automatic-index-management` | Maintenance | Automatic creation, evaluation and removal of indexes; license/configuration and observability. | `o53`, `o228` | 180 |

## PARTITION

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.partitioning` | Strategy | Logical table partitioning; RANGE/LIST/HASH/KEY/INTERVAL/REFERENCE/SYSTEM, keys and bounds. | `m47`, `y56`, `p61`, `s72`, `o81` | 186 |
| `cap.subpartitioning` | Hierarchy | Partition hierarchy; combinations, depth, templates and restrictions. | `m47`, `y56`, `p61`, `s72`, `o81` | 187 |
| `cap.partition-boundary-control` | Boundary | Partition bounds; DEFAULT/MAXVALUE, inclusiveness, NULL, names and order. | `m47`, `y56`, `p61`, `s74`, `o84` | 188 |
| `cap.automatic-partition-creation` | Strategy | Automatic partition creation as data/interval grows; strategy, retention and conditions. | `m77`, `y56`, `p61`, `o81` | 189 |
| `cap.partition-routing` | Routing | Assign/move rows to partitions; direct target, key update and error/default. | `p69`, `s76`, `o84` | 190 |
| `cap.partition-pruning` | Routing | Exclude partitions in planning/execution; expressions, parameters and explicit access. | `y56`, `p71`, `s76`, `o91` | 191 |
| `cap.partition-explicit-access` | Routing | Explicit partition selection or leaf access; permissions and limits. | `y56`, `p69`, `s76`, `o91` | 192 |
| `cap.partition-index-alignment` | Index alignment | Local/global and aligned/nonaligned indexes; global uniqueness, key inclusion and FK restrictions. | `m49`, `y59`, `p63`, `p66`, `s78`, `o86` | 193 |
| `cap.partition-indexing-control` | Index alignment | Select partitions indexed; partition exclusion distinct from row predicate. | `o86` | 194 |
| `cap.partition-lifecycle` | Lifecycle | ADD/DROP/TRUNCATE/SPLIT/MERGE/COALESCE/ATTACH/DETACH/MOVE/RENAME and reorganization; bounds, locking and data. | `m51`, `y56`, `p63`, `s80`, `s83`, `o89` | 195 |
| `cap.partition-exchange` | Lifecycle | Exchange/transfer data or relation into partition; validation, structural equivalence and target requirements. | `m51`, `y56`, `p63`, `s80`, `o89` | 196 |
| `cap.partition-storage-options` | Lifecycle | Per-partition properties; placement, compression, read-only, statistics, count and schema dependencies. | `m47`, `y63`, `p63`, `s72`, `s83`, `o84`, `o91` | 197 |
| `cap.partitioned-view` | Strategy | View combining relational fragments; routing and constrained writes, distinct from partitioned table. | `s85`, `m56`, `p77` | 198 |
| `cap.hybrid-partition-storage` | Strategy | Combine internal and external partitions; drivers and operation restrictions. | `o61`, `o81` | 199 |
| `cap.partition-wise-execution` | Routing | Coordinate operations by partition; eligibility, parallelism and alignment. | `o91` | 200 |

## PROGRAM

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.stored-function` | Function | Returning routine; scalar/set/table, parameters, volatility, security and effects. | `m58`, `m60`, `y69`, `p82`, `p85`, `s97`, `o103` | 206 |
| `cap.stored-procedure` | Procedure | Callable routine; IN/OUT/INOUT, defaults, results, transactions and permissions. | `m58`, `y69`, `p82`, `p88`, `s95`, `o103` | 207 |
| `cap.user-defined-aggregate` | Function | Custom aggregate; state, transition, return type and determinism. | `m58`, `p93`, `s97`, `o208` | 208 |
| `cap.external-routine` | Function | Routine in external language/runtime; installation, trust, permissions and sandbox. | `m58`, `y69`, `p85`, `s95`, `s97`, `s101`, `o106` | 209 |
| `cap.routine-overloading` | Function | Resolve same-name routines by signature; coercion and ambiguity. | `y69`, `p82`, `s95`, `o103` | 210 |
| `cap.routine-package` | Package | Modular grouping of routines/state; specification, body, visibility, initialization and session lifetime. | `m61`, `y69`, `p82`, `s95`, `o103` | 211 |
| `cap.routine-parameter` | Procedure | Typed parameters; mode, name, position, variability, default, binding and restrictions. | `m58`, `y69`, `p82`, `s95`, `o103` | 212 |
| `cap.routine-result` | Procedure | Scalar, set/table, cursor, implicit or multiple results; status versus data. | `m58`, `y69`, `p82`, `s95`, `s97`, `o106` | 213 |
| `cap.routine-language` | Function | Procedural/declarative language; variables, cursors, flow, anonymous code and restrictions. | `m58`, `y69`, `p85`, `s101`, `o103` | 214 |
| `cap.routine-exception-handling` | Procedure | Catch/propagate routine errors; handlers, SIGNAL/RESIGNAL, TRY/CATCH and subtransactions. | `m58`, `y69`, `p82`, `p88`, `s101`, `s187`, `o103` | 215 |
| `cap.routine-execution-properties` | Function | Determinism, volatility, SQL access, strictness, leakproof, parallelism, cost and security declarations. | `m60`, `y75`, `p85`, `p88`, `s97`, `o103` | 216 |
| `cap.dml-trigger` | Trigger | INSERT/UPDATE/DELETE/TRUNCATE execution; BEFORE/AFTER/INSTEAD OF, row/statement, OLD/NEW, order, recursion and state. | `m62`, `y72`, `p90`, `s99`, `o108` | 217 |
| `cap.event-trigger` | Trigger | DDL, login or database event trigger; scope, permissions, order and conditions. | `y72`, `p93`, `s99`, `o108` | 218 |
| `cap.statement-rewrite-rule` | Trigger | Declarative operation rewrite rule, distinct from trigger execution. | `p77`, `p93` | 219 |
| `cap.dynamic-sql` | Procedure | Dynamic construction/execution; value binding, identifiers, context restrictions and opaque dependencies. | `m58`, `m116`, `y69`, `p82`, `s101`, `o110` | 220 |
| `cap.sql-macro` | Function | Declarative SQL expression/table expansion; timing, parameters, eligibility and security. | `o106`, `o208` | 221 |
| `cap.custom-operator` | Function | User-defined operator; types, behavior, resolution and classes. | `p93` | 222 |
| `cap.scheduled-job` | Scheduling | Scheduled execution; single/repeated, zone, definer, concurrency, state and components. | `m64`, `y75`, `p95`, `s103`, `o112` | 223 |
| `cap.durable-message-queue` | Messaging | Persistent transactional queue; services, delivery, consumption, retention and activation. | `p95`, `s103`, `o112`, `o238` | 224 |
| `cap.event-notification` | Messaging | Signal between sessions; delivery, durability or lack thereof, and scope. | `p95`, `o112` | 225 |
| `cap.routine-dependency-management` | Dependency | Routine dependencies, invalidation, schema binding, source visibility, compilation and resolution. | `m66`, `y78`, `p96`, `s91`, `s105`, `o98`, `o114` | 226 |

## QUERY

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.projection` | Projection | Select columns/expressions; aliases, wildcard, invisibility, result type and field order. | `m108`, `y127`, `p159`, `s174`, `o204` | 232 |
| `cap.predicate` | Filtering | Predicate filtering; three-valued logic, UNKNOWN, comparison, NULL, BETWEEN, IN and compound conditions. | `m108`, `y127`, `p159`, `s174`, `o204` | 233 |
| `cap.subquery` | Filtering | Scalar/tabular/correlated subquery; cardinality, EXISTS, evaluation and restrictions. | `m108`, `y127`, `p159`, `s174`, `o204` | 234 |
| `cap.inner-join` | Join | Join retaining matching rows; equi/non-equi, natural/USING and multiplicity. | `m108`, `y127`, `p159`, `s174`, `o204` | 235 |
| `cap.left-right-outer-join` | Join | Join retaining unmatched rows on one side; symmetric LEFT/RIGHT variants and NULL rules. | `m108`, `y127`, `p159`, `s174`, `o204` | 236 |
| `cap.full-outer-join` | Join | Preserve unmatched rows from both sides; distinct from LEFT/RIGHT and UNION ALL emulation. | `m108`, `y127`, `p159`, `s174`, `o204` | 237 |
| `cap.cross-join` | Join | Cartesian product without condition; cardinality and combinations. | `m108`, `y127`, `p159`, `s174`, `o204` | 238 |
| `cap.lateral-join` | Join | Correlation with preceding FROM rows; LATERAL/APPLY, INNER/OUTER and restrictions. | `y127`, `p159`, `s174`, `o204` | 239 |
| `cap.set-union` | Set operation | Union results; DISTINCT/ALL, coercions, names and no guaranteed order. | `m108`, `y127`, `p159`, `s174`, `o204` | 240 |
| `cap.set-intersection` | Set operation | Intersection; DISTINCT/ALL, NULL comparison and types. | `m108`, `y127`, `p159`, `s174`, `o204` | 241 |
| `cap.set-difference` | Set operation | Set difference; EXCEPT/MINUS, DISTINCT/ALL and NULL comparison. | `m108`, `y127`, `p159`, `s174`, `o204` | 242 |
| `cap.distinct` | Projection | Remove duplicates; equality criteria, DISTINCT ON selection and deterministic ordering. | `p159`, `m108`, `y127` | 243 |
| `cap.grouping` | Aggregation | Group and filter groups; keys, HAVING, NULL, empty groups and unaggregated column rules. | `m108`, `y127`, `p159`, `s174`, `o208` | 244 |
| `cap.aggregate-function` | Aggregation | Reduce rows; SUM/COUNT, statistical/ordered families, NULL, DISTINCT, FILTER and precision. | `m108`, `y127`, `p159`, `s174`, `o208` | 245 |
| `cap.grouping-sets` | Aggregation | Multiple groupings ROLLUP/CUBE/GROUPING SETS; variants and subtotal identification. | `m108`, `y127`, `p159`, `s174`, `o208` | 246 |
| `cap.ordered-aggregation` | Aggregation | Ordered-input or order-statistical aggregation; LISTAGG/percentiles and overflow. | `p159`, `o208` | 247 |
| `cap.window-function` | Window | Window calculation; partition, order, frame, ranking, offset and aggregates. | `m108`, `y127`, `p159`, `s174`, `o208` | 248 |
| `cap.common-table-expression` | Recursion | Named query within statement; materialization, reuse, DML CTE and scope. | `m108`, `y127`, `p159`, `s174`, `o204`, `A-MARIACTE` | 249 |
| `cap.recursive-query` | Recursion | Recursive evaluation; anchor/step, limits, search and cycles; distinct from hierarchy storage. | `m108`, `y127`, `p159`, `s174`, `o204` | 250 |
| `cap.ordering` | Ordering | Result ordering; direction, NULL FIRST/LAST, collation, expressions and unique tie-breaking. | `m108`, `y127`, `p159`, `s174`, `o206` | 251 |
| `cap.offset-pagination` | Pagination | Skip/limit rows; LIMIT/OFFSET/FETCH/TOP, parameters, WITH TIES/percent and required ordering. | `m108`, `y127`, `p159`, `s174`, `o206` | 252 |
| `cap.keyset-pagination` | Pagination | Continue by ordering and previous row key; comparison, NULL, direction and stability. | `o206` | 253 |
| `cap.sampling` | Filtering | Row/block sampling; method, percentage, seed and statistical guarantees. | `p159`, `s174`, `o208` | 254 |
| `cap.pivot` | Projection | Transform rows into columns by value; aggregation, selection and names. | `s174`, `o208` | 255 |
| `cap.unpivot` | Projection | Transform columns into rows; NULL preservation and types. | `s174`, `o208` | 256 |
| `cap.row-pattern-matching` | Filtering | Declarative search for ordered row sequences/patterns; partitions and measures. | `o208` | 257 |
| `cap.relational-model-calculation` | Projection | Rule-based computation over multidimensional row model; dimensions, measures and dependencies. | `o208` | 258 |
| `cap.regular-expression` | Filtering | Regex predicate/extraction/replacement; dialect, flags, collation and Unicode. | `m91`, `y103`, `s146`, `o208` | 259 |
| `cap.fuzzy-string-matching` | Filtering | Approximate text comparison; metric, normalization, threshold and operator. | `p127`, `s146`, `o154`, `A-SQLFUZZY` | 260 |
| `cap.prepared-statement` | Execution | Parameterized preparation/execution; scope, types, position/name, plan and cleanup. | `m116`, `y136`, `p175`, `s190`, `o110` | 261 |
| `cap.cursor` | Execution | Result cursor; scroll, hold, refcursor, lifetime, locking and streaming. | `m58`, `y69`, `p175`, `s101`, `o106` | 262 |
| `cap.multiple-result-sets` | Execution | Multiple results per invocation; ordering, consumption, status and driver behavior. | `m58`, `m116`, `y69`, `y136`, `s95`, `s190`, `o106` | 263 |
| `cap.remote-query` | Join | Remote query over link/server/wrapper; credentials, pushdown and transaction limits. | `m40`, `y41`, `p53`, `s61`, `s212`, `o111` | 264 |

## MUTATION

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.insert` | Insert | Insert rows; VALUES/SELECT, single/multiple rows, defaults, identity and omitted columns. | `m110`, `y130`, `p162`, `s176`, `o199` | 270 |
| `cap.multi-table-insert` | Insert | Insert into multiple targets in one operation; conditions, order, atomicity and effects. | `o199` | 271 |
| `cap.update` | Update | Modify rows; expressions, UPDATE FROM/JOIN, subqueries, order and limits. | `m110`, `y130`, `p162`, `s176`, `o199` | 272 |
| `cap.delete` | Delete | Delete rows; DELETE USING/JOIN, subqueries and referential effects. | `m110`, `y130`, `p162`, `s176`, `o199` | 273 |
| `cap.multi-table-mutation` | Update/Delete | Modify/delete multiple tables in one statement; targets, order and atomicity. | `m110`, `y130`, `o199` | 274 |
| `cap.truncate` | Delete | Empty table/partitions; DDL/DML, rollback, identity, triggers and dependencies. | `m118`, `y139`, `p162`, `s80`, `o72` | 275 |
| `cap.conflict-target-upsert` | Conflict handling | Insert with uniqueness conflict resolution; target, update/ignore, concurrency and errors. | `m110`, `y130`, `p162`, `s176`, `o199` | 276 |
| `cap.merge` | Merge | Conditional DML by set matching; branches, multiple matches, concurrency and results. | `y130`, `p162`, `s176`, `o199` | 277 |
| `cap.replace-on-conflict` | Conflict handling | Conflict replacement that may delete and insert; defaults, identity, triggers and cascades. | `m110`, `y130`, `s176` | 278 |
| `cap.ignore-mutation-error` | Partial success | Continue/ignore error classes; warnings, coercion and affected rows; not upsert. | `m110`, `y130`, `s44` | 279 |
| `cap.insert-returning` | Returning | Return inserted row values; operation, set/bind, cardinality, row image and trigger timing. | `m110`, `y130`, `p162`, `s178`, `o202`, `A-RETURN` | 280 |
| `cap.update-returning` | Returning | Return updated row values; old/new image, triggers, restrictions and order. | `m110`, `y130`, `p162`, `s178`, `o202`, `A-RETURN` | 281 |
| `cap.delete-returning` | Returning | Return deleted row values; cardinality, image, multi-table and restrictions. | `m110`, `y130`, `p162`, `s178`, `o202`, `A-RETURN` | 282 |
| `cap.merge-returning` | Returning | Return MERGE values/action; branches, image, output and limitations. | `p162`, `s178`, `o202` | 283 |
| `cap.replace-returning` | Returning | Return REPLACE values; new identity, rows, expressions and replacement effects. | `m110`, `A-RETURN` | 284 |
| `cap.generated-value-retrieval` | Returning | Retrieve generated values in/outside DML; identity, connection/statement scope, first/last and multiple rows. | `m116`, `y20`, `y136`, `s18`, `o202` | 285 |
| `cap.affected-row-count` | Returning | Row counts; matched/changed/inserted, warnings, connection options and batch. | `m116`, `y136`, `s178`, `o215` | 286 |
| `cap.bulk-load` | Bulk operations | Bulk import/export via SQL/protocol; file/stream, CSV/binary/XML, permissions and formats. | `m110`, `y130`, `p175`, `s176`, `o199` | 287 |
| `cap.bulk-bind-mutation` | Bulk operations | Writes via arrays, TVP or batches; binding, performance, results, atomicity and driver. | `s59`, `s176`, `o199`, `o211`, `o213` | 288 |
| `cap.partial-value-update` | Update | Modify LOB/document subvalue; logical semantics versus physical optimization. | `y97`, `p120`, `s57`, `s136`, `o146` | 289 |
| `cap.mutation-error-logging` | Partial success | Log row/batch errors; continue, reject, limits and unsupported errors. | `o211`, `y130`, `m110` | 290 |

## TRANSACTION

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.transaction-lifecycle` | Lifecycle | Begin, commit and rollback atomic unit; explicit/implicit, autocommit, chaining and mixed engines. | `m112`, `y132`, `p164`, `s180`, `o192` | 296 |
| `cap.savepoint` | Lifecycle | Partial recovery point; creation, rollback, release, scope and restrictions. | `m112`, `y132`, `p164`, `s180`, `o192` | 297 |
| `cap.nested-transaction` | Lifecycle | Nested/subtransactions; actual independence, counters, outer rollback and propagation. | `p164`, `s180`, `o192` | 298 |
| `cap.autonomous-transaction` | Lifecycle | Independent transaction inside another; separate commit/visibility, restrictions and locking. | `o108`, `o192`, `p82` | 299 |
| `cap.read-only-transaction` | Lifecycle | Read-only/read-write transaction mode; allowed operations, snapshot and deferral. | `m112`, `y132`, `p164`, `o195` | 300 |
| `cap.transaction-isolation` | Isolation | Concurrent read/write guarantees; nominal/effective, statement/transaction snapshot and anomalies. | `m114`, `y134`, `p164`, `s182`, `o195` | 301 |
| `cap.multiversion-concurrency` | Concurrency control | Multiple versions for read consistency; MVCC/UNDO/version store and cleanup. | `m42`, `y43`, `y134`, `p164`, `s182`, `o195` | 302 |
| `cap.transaction-consistent-snapshot` | Isolation | Consistent transaction or statement snapshot; limits and acquisition timing. | `m112`, `y132`, `p164`, `s182`, `o195` | 303 |
| `cap.transaction-locking` | Locking | Row/table/page/gap/range/predicate/schema/object locks; compatibility, granularity and escalation. | `m114`, `y134`, `p167`, `s184`, `o197` | 304 |
| `cap.explicit-row-lock` | Locking | Explicit query row locking; modes, scope, SQL combinations and duration. | `m114`, `y134`, `p167`, `s184`, `o197` | 305 |
| `cap.lock-wait-policy` | Locking | WAIT/NOWAIT/timeout/SKIP LOCKED/READPAST; skipping, blocking and error differ semantically. | `m114`, `y134`, `p167`, `s184`, `o197` | 306 |
| `cap.advisory-lock` | Locking | Cooperative application lock; name/key, shared/exclusive, connection/transaction and release. | `m114`, `y134`, `p167`, `s184`, `o197` | 307 |
| `cap.optimistic-concurrency` | Concurrency control | Check versions/conditions before write; conflict detection, token and result. | `s24`, `s55`, `s187`, `o29`, `o149` | 308 |
| `cap.deadlock-detection` | Error recovery | Detect/resolve deadlocks; victim, error, priorities and rollback. | `m114`, `y134`, `p169`, `s184`, `o197` | 309 |
| `cap.transaction-error-state` | Error recovery | State after failure; integrity errors, timeout/serialization, aborted or uncommittable transaction and diagnostics. | `m116`, `y136`, `p169`, `s187`, `o215` | 310 |
| `cap.distributed-transaction` | Distributed transaction | Coordinate commit across participants; XA/2PC/MSDTC, prepared states, coordinator and recovery. | `m112`, `y132`, `p171`, `s180`, `o192` | 311 |
| `cap.transactional-ddl` | Lifecycle | DDL rollback/atomicity, implicit commits and transaction restrictions; atomic DDL is not necessarily reversible. | `m118`, `y118`, `y139`, `p173`, `s180`, `o192` | 312 |

## TEMPORAL

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.temporal-arithmetic` | Application time | Calendar/duration operations; precision, DST, months, truncation and date series. | `m13`, `y83`, `p102`, `p110`, `s125`, `o133` | 318 |
| `cap.time-zone-conversion` | Application time | Zone/offset/instant conversion; zone tables, identifiers and DST policy. | `m13`, `m96`, `y14`, `y83`, `p102`, `p110`, `s125`, `o16`, `o133` | 319 |
| `cap.database-clock` | System time | Transaction, statement, clock, local/UTC time and granularity; not commit time. | `p110`, `s115`, `s125`, `o121`, `o133`, `m71`, `y83` | 320 |
| `cap.range-operations` | Temporal integrity | Range/multirange operations; overlap, containment, bounds, intersection, union and aggregation. | `p102` | 321 |
| `cap.system-versioning` | System time | Automatic history capture; period, time source, included columns, history and restrictions. | `m71`, `y85`, `y87`, `p107`, `s113`, `s115`, `s117`, `o121`, `o124` | 322 |
| `cap.application-period` | Application time | Declared validity period; start/end, intervals, implicit constraints and visibility. | `m74`, `y85`, `y87`, `p105`, `s119`, `o127` | 323 |
| `cap.temporal-nonoverlap` | Temporal integrity | Nonoverlap constraint; equality by key, interval bounds and coexistence. | `m74`, `y85`, `p34`, `p105`, `s119`, `o127` | 324 |
| `cap.temporal-foreign-key` | Temporal integrity | Temporal referential coverage; multiple target intervals, gaps and operators. | `p34`, `p105`, `s119`, `o127` | 325 |
| `cap.portion-of-period-mutation` | Application time | Modify/delete temporal portion with row splitting/adjustment; bounds, integrity and effects. | `m74`, `y85`, `p107`, `s119`, `o127` | 326 |
| `cap.bitemporal-data` | Bitemporality | Combine system and application time; independent axes, querying and integrity rules. | `m38`, `m76`, `y85`, `p107`, `s121`, `o127` | 327 |
| `cap.system-time-query` | Historical query | Query versions by system-time point/interval; AS OF, BETWEEN, ALL, bounds and zero duration. | `m73`, `y85`, `p107`, `s115`, `o121`, `o124` | 328 |
| `cap.valid-time-query` | Historical query | Query/visibility by business validity; context, bounds and temporal filtering. | `m74`, `o127` | 329 |
| `cap.historical-snapshot-query` | Historical query | Consistent historical read by logical/time reference; SCN/UNDO and retention, distinct from persisted history. | `o121`, `o124` | 330 |
| `cap.historical-transaction-query` | Historical query | Query historical changes/transactions; identifier, metadata, source and permissions. | `o121`, `o124` | 331 |
| `cap.history-retention` | Historical retention | History retention/purge; period, space, automation, partition administration and privileges. | `m71`, `m77`, `m161`, `s117`, `s119`, `o124` | 332 |
| `cap.history-storage-management` | Historical retention | History table/archive control; indexes, partitions, compression, quotas and suspend/resume. | `m77`, `s117`, `o124` | 333 |
| `cap.historical-export` | Historical retention | Export/restore with historical versions; options, consistency and formats. | `m77`, `m161` | 334 |
| `cap.immutable-data` | System time | Restrict modification/deletion and protect retention; scope, exceptions and permissions; not absolute audit. | `o65`, `o131`, `s122` | 335 |
| `cap.tamper-evident-history` | System time | Cryptographically verify data/history integrity; hashes, digest, anchoring, validation and limited guarantees. | `s122`, `o131` | 336 |

## SPECIALIZED

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.json-validation` | JSON | Check JSON syntax/validity; root, types, duplicates and error handling. | `m86`, `y97`, `p120`, `p123`, `s136`, `o146` | 342 |
| `cap.json-schema-validation` | JSON | Validate document against schema; dialect/version, report, constraints and errors. | `y97`, `p123`, `s136`, `o146` | 343 |
| `cap.json-query` | JSON | JSON navigation/extraction/predicates; path, scalar/fragment, missing/null, coercion and errors. | `m86`, `y97`, `p120`, `p123`, `s136`, `o146` | 344 |
| `cap.json-construction` | JSON | Create/serialize/aggregate JSON; types, order, duplicates, escaping and absence/NULL. | `m86`, `y97`, `p123`, `s136`, `o146` | 345 |
| `cap.json-mutation` | JSON | Modify JSON properties/arrays; paths, atomicity, missing/null; does not imply partial I/O. | `m86`, `y97`, `p120`, `s136`, `s138`, `o146` | 346 |
| `cap.json-relational-projection` | JSON | Project JSON as rows/columns; types, cardinality, paths, nesting and errors. | `m86`, `y97`, `p123`, `s136`, `o146` | 347 |
| `cap.json-containment` | JSON | JSON structure comparison/containment; equality, types, order, operators and index. | `p120`, `y97`, `o146` | 348 |
| `cap.json-storage-metrics` | JSON | Observe document size, free space and physical representation/optimization. | `y97` | 349 |
| `cap.document-relational-duality` | Document representation | Document representation over tables with eligible DML; relations, ETAG, concurrency and mapping. | `o149` | 350 |
| `cap.document-api` | Document representation | Document API alongside SQL; protocol, operations, session and storage relationship. | `y167` | 351 |
| `cap.key-value-operations` | Document representation | Create/read/modify dynamic key/value structures; types and nesting. | `m86`, `p125` | 352 |
| `cap.xml-validation` | XML | Check XML well-formedness, document/fragment; errors and parser dependencies. | `m88`, `y101`, `p125`, `s134`, `o144`, `A-XML` | 353 |
| `cap.xml-schema-validation` | XML | Validate against XML schema; registration, typing and storage restrictions. | `m88`, `y101`, `p125`, `s134`, `o144`, `A-XML` | 354 |
| `cap.xml-query` | XML | XPath/XQuery and XML extraction; versions/subsets, namespaces, types and errors. | `m88`, `y101`, `p125`, `s134`, `o144` | 355 |
| `cap.xml-mutation` | XML | XML structure updates; expressions, partial writes and restrictions. | `m88`, `y101`, `s134` | 356 |
| `cap.xml-construction` | XML | XML creation, serialization and aggregation; document/fragment and namespaces. | `p125`, `s134`, `o144` | 357 |
| `cap.xml-relational-projection` | XML | Project XML as rows/columns; paths, types and cardinality. | `p125`, `s134`, `o144` | 358 |
| `cap.xml-transformation` | XML | Declarative document/XML transformation to other format; XSLT and dependencies. | `o144` | 359 |
| `cap.spatial-validation` | Spatial | Validate geometry/geography, SRID, dimensions, topology and supported shapes. | `y94`, `o141` | 360 |
| `cap.spatial-serialization` | Spatial | Import/export geometries; WKT/WKB/GeoJSON/GML/KML, precision, SRID and dimensions. | `m83`, `y94`, `p117`, `s132`, `o141` | 361 |
| `cap.spatial-predicate` | Spatial | Spatial relation predicates; intersection, containment, equality, CRS and geometric model. | `m83`, `y94`, `p117`, `s132`, `o141` | 362 |
| `cap.spatial-measurement` | Spatial | Distance, area, length and metric; units, planar/geodesic, precision and restrictions. | `m83`, `y94`, `p117`, `s132`, `o141` | 363 |
| `cap.spatial-operation` | Spatial | Buffer, envelope and set operations; model, valid types and results. | `m83`, `y94`, `p117`, `s132`, `o141` | 364 |
| `cap.spatial-transform` | Spatial | Coordinate conversion across CRS; SRID, projections and accuracy. | `y94`, `p117`, `s132`, `o141` | 365 |
| `cap.spatial-nearest-neighbor` | Spatial | Spatial nearest-neighbor query; metric, exact/approximate operation and restrictions. | `o141` | 366 |
| `cap.spatial-topology` | Spatial | Model topology and geometric networks; connectivity, objects and specialized operations. | `p117`, `o141` | 367 |
| `cap.raster-operations` | Spatial | Raster data and operations; georeferencing, formats, dimensions and extension. | `p117`, `o19`, `o141` | 368 |
| `cap.vector-distance` | Vector | Vector distance/similarity operators; dimension, metric, normalization, precision and errors. | `m89`, `p129`, `s141`, `o151` | 369 |
| `cap.vector-exact-search` | Vector | Exact nearest-neighbor retrieval; metric, order, ties, filters and cost. | `p129`, `s141`, `o151` | 370 |
| `cap.vector-approximate-search` | Vector | Approximate nearest-neighbor retrieval; algorithm, recall, restrictions and maturity. | `m89`, `p129`, `s141`, `o151`, `A-SQLVECTOR` | 371 |
| `cap.embedding-generation` | Vector | Generate embeddings through component/model; types, dimensions and dependencies; separate from storage/search. | `p129`, `s141`, `o151` | 372 |
| `cap.fulltext-search` | Full-text | Linguistic search; natural/Boolean, phrase, prefix, expansion, relevance and proximity. | `m91`, `y103`, `p127`, `s144`, `o154` | 373 |
| `cap.text-analysis` | Full-text | Tokenization, stemming, dictionaries, languages, stoplists, thesaurus, document filters and highlighting. | `m91`, `y103`, `p127`, `s144`, `o154` | 374 |
| `cap.hierarchy-traversal` | Hierarchy | Hierarchy/path traversal; ancestors/descendants, cycles, operations and order. | `s147`, `o156` | 375 |
| `cap.graph-definition` | Graph | Define property graph, nodes/edges and relational mapping; constraints and identity; not generic scalar type. | `s51`, `s147`, `o156` | 376 |
| `cap.graph-pattern-query` | Graph | Graph patterns and traversal; MATCH/GRAPH_TABLE, length, filters and results. | `s147`, `o156` | 377 |
| `cap.graph-shortest-path` | Graph | Shortest-path retrieval; weight, direction, length and cycles. | `s147`, `o156` | 378 |
| `cap.graph-analytics` | Graph | Specialized graph analytics; algorithms and components, no assumed core presence. | `o156` | 379 |
| `cap.rdf-query` | Graph | RDF model and SPARQL queries; components and semantic scope compared with property graph. | `o156` | 380 |

## SECURITY

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.principal` | Principal | User/login/role identity; host, schema, server/database, container, ownership and attributes. | `m97`, `y112`, `p137`, `s155`, `o165` | 386 |
| `cap.authentication` | Authentication | Authentication methods; password, SCRAM/plugin, certificates, external/centralized, proxy, MFA and platform. | `m97`, `y115`, `p145`, `s155`, `o165` | 387 |
| `cap.account-lifecycle` | Principal | Create/drop, lock, expiry, profiles and account limits; states and permissions. | `m97`, `y115`, `p137`, `s155`, `o165` | 388 |
| `cap.role-membership` | Authorization | Roles, membership, inheritance, activation/default, mandatory roles and delegation. | `m97`, `y112`, `p137`, `s155`, `o167` | 389 |
| `cap.privilege-management` | Authorization | GRANT/REVOKE/DENY, object/column/system, grant/admin option, ACL and default privileges. | `m97`, `y112`, `p137`, `p143`, `s157`, `o167` | 390 |
| `cap.effective-permission-check` | Authorization | Determine effective connection/identity permissions; inheritance, ownership, DENY, bypass and context. | `m102`, `y121`, `p153`, `s157`, `s167`, `o186` | 391 |
| `cap.execution-security-context` | Authorization | DEFINER/INVOKER, EXECUTE AS, signed modules, trusted languages, secure roles, proxy and limits. | `m56`, `m97`, `y67`, `y112`, `p85`, `p143`, `s157`, `o167`, `o169` | 392 |
| `cap.row-level-security` | Row policy | Automatic row filters/blocks; role/command, composition, bypass, CHECK and context. | `m99`, `y112`, `p140`, `s159`, `o172` | 393 |
| `cap.column-sensitive-policy` | Row policy | Column/label-dependent policy; access, predicate, classification and exceptions. | `o172`, `s159` | 394 |
| `cap.data-masking` | Masking | Result masking/redaction; unmask privileges, context; not encryption or authorization by itself. | `y115`, `p147`, `s161`, `o172`, `o175` | 395 |
| `cap.transport-encryption` | Encryption | Transport protection; TLS/certificates, native encryption, verification and client configuration. | `m97`, `y115`, `p147`, `s161`, `o175` | 396 |
| `cap.storage-encryption` | Encryption | Encryption at rest for objects, tablespaces, files or backups; keys, scope and licensing. | `m42`, `m100`, `y46`, `y115`, `p147`, `s161`, `o68`, `o175` | 397 |
| `cap.client-side-encryption` | Encryption | Client-controlled encryption and external keys; driver, enclave, query restrictions and permissions. | `s26`, `s161` | 398 |
| `cap.cryptographic-functions` | Encryption | Encryption, hash and cryptographic functions; types, keys and dependencies. | `p147`, `o175` | 399 |
| `cap.key-management` | Encryption | Key/certificate management, keystores, rotation, privileges and data separation. | `m100`, `y115`, `s161`, `o175` | 400 |
| `cap.security-audit` | Audit | Record security/activity events; scope, success/failure, policy, retention and licensing. | `m100`, `y115`, `p149`, `s163`, `o177` | 401 |
| `cap.sql-firewall` | Firewall | Allow/block statements and connection paths by policy; log/enforce, scope and license. | `y115`, `A-FIREWALL` | 402 |
| `cap.security-label` | Authorization | Security labels/classification with provider/policy; descriptive classification versus actual control. | `p147`, `s164`, `o172` | 403 |

## METADATA

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.catalog-introspection` | Discovery | Inspect catalogs; names, types, constraints, indexes, tables, partitions, routines and specialized objects. | `m33`, `m52`, `m66`, `m79`, `m91`, `m102`, `y22`, `y36`, `y51`, `y63`, `y78`, `y89`, `y105`, `y121`, `y141`, `y158`, `y168`, `p23`, `p39`, `p55`, `p72`, `p96`, `p112`, `p132`, `p153`, `p177`, `s28`, `s46`, `s67`, `s86`, `s105`, `s127`, `s149`, `s167`, `s192`, `o31`, `o56`, `o75`, `o93`, `o114`, `o135`, `o159`, `o186`, `o218`, `o240` | 409 |
| `cap.metadata-visibility-control` | Visibility | Metadata visibility by permission, scope, configuration, hiding or encrypted definition; do not infer absence. | `m66`, `m163`, `y22`, `y121`, `p153`, `s91`, `s105`, `o31`, `o247`, `A-GIPK` | 410 |
| `cap.definition-extraction` | Definition extraction | Reconstruct DDL/expression/source; normalization, restrictions, omissions and invalid objects. | `m17`, `m33`, `m52`, `m66`, `m161`, `y22`, `y118`, `p23`, `p39`, `p96`, `s105`, `o75`, `o114`, `A-NORMALIZE` | 411 |
| `cap.data-dictionary-serialization` | Definition extraction | Transactional dictionary or serialized metadata representation; access, atomicity and identity. | `y118` | 412 |
| `cap.object-description` | Description | Object comments/descriptions; scope and distinction from business metadata. | `m16`, `m101`, `y120`, `p149`, `s164`, `o181` | 413 |
| `cap.object-annotation` | Annotation | Structured metadata/extensible properties, labels and applications; scope, type and association. | `y120`, `s164`, `o181`, `A-ANNOTATION` | 414 |
| `cap.object-dependency-discovery` | Dependency | Discover declared/effective dependencies; binding, dynamic reference, recursion and validity. | `p23`, `p96`, `s105`, `o114` | 415 |
| `cap.result-metadata-inference` | Discovery | Infer result columns, types and parameters without execution; dynamic SQL and context failures. | `s108`, `o114`, `m116` | 416 |
| `cap.effective-capability-detection` | Effective capability detection | Inspect product, version, edition, options, installation, object, connection and driver; license not inferable. | `m52`, `m163`, `y51`, `y141`, `p132`, `p177`, `s222`, `o240`, `o247` | 417 |

## OPTIMIZATION

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.estimated-plan` | Execution plan | Estimated plan without executing operation; formats, cardinality, cost and limitations. | `m123`, `y146`, `p182`, `s197`, `o223` | 423 |
| `cap.actual-execution-plan` | Execution plan | Actual execution plan and measurements; formats, buffers, WAL, costs and DML execution risk. | `m123`, `y146`, `p182`, `s197`, `o223` | 424 |
| `cap.optimizer-trace` | Monitoring | Trace optimizer decisions; scope, limits, permissions and cost. | `m125`, `y146` | 425 |
| `cap.optimizer-statistics` | Statistics | Table/column/index/partition statistics; sampling, histograms, cardinality, state, extensions and maintenance. | `m126`, `y146`, `p184`, `s200`, `o226` | 426 |
| `cap.optimizer-control` | Optimizer control | Optimizer hints, switches and parameters; scope, version, extension and effects. | `m128`, `y146`, `p182`, `s197`, `o228` | 427 |
| `cap.plan-cache` | Plan management | Cache/reuse plans; generic/custom, parameters, invalidation and observation. | `p182`, `s197`, `o223`, `y146` | 428 |
| `cap.result-cache` | Plan management | Result cache; invalidation, coherence, determinism and version dependency. | `y146`, `o103`, `o223` | 429 |
| `cap.plan-management` | Plan management | Capture/enforce/evolve plans, guides, profiles, baselines, advisory and requirements. | `s197`, `o228` | 430 |
| `cap.adaptive-execution` | Execution plan | Adapt to parameters and execution statistics; deferred compilation, inlining, joins, skip scan and version. | `s59`, `s197`, `o223`, `A-PGOPT` | 431 |
| `cap.parallel-execution` | Execution plan | Parallel execution/creation; workers, batch, settings, restrictions and resources. | `p46`, `p182`, `s197`, `o91`, `o72` | 432 |
| `cap.jit-execution` | Execution plan | Native/JIT compilation of operations or routines; build, requirements and cost. | `p182`, `s55`, `s95` | 433 |
| `cap.query-rewrite-optimization` | Optimizer control | Query transformation, pushdown and eligible substitution; cost and guarantees. | `p53`, `p71`, `s197`, `o223` | 434 |
| `cap.server-monitoring` | Monitoring | Metrics, activity, waits, locks, I/O, memory, progress and state; permissions, estimates and retention. | `m128`, `m142`, `y141`, `y146`, `y168`, `p177`, `p187`, `s192`, `s213`, `o218`, `o240` | 435 |
| `cap.statement-history` | Monitoring | Workload/query history, timings, errors and metrics; limits, sampling, logs and modules. | `m128`, `y146`, `p149`, `p187`, `s200`, `s213`, `o223`, `o228` | 436 |
| `cap.diagnostic-log` | Monitoring | General/error/slow/trace/alert logs; level, retention, impact and independence from audit. | `m128`, `y146`, `p149`, `s213`, `o228` | 437 |
| `cap.asynchronous-io` | Execution plan | Asynchronous I/O subsystem; eligible operations, configuration and platform. | `A-PGOPT` | 438 |

## RESILIENCE

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.transaction-log` | Change capture | WAL/binlog/redo/undo; format, position, retention, changes and recovery scope. | `m133`, `y152`, `p189`, `o195`, `o232` | 444 |
| `cap.physical-replication` | Replication | Replicate physical changes or blocks/log; versions, synchronization, slots and lag. | `p189`, `s208`, `o235` | 445 |
| `cap.logical-replication` | Replication | Propagate logical/selective changes or publications; DDL, identity, filters and conflicts. | `m134`, `y152`, `p191`, `s210`, `o238` | 446 |
| `cap.replication-topology` | Replication | Primary/replica, multi-source, cascading, peer, group/multi-primary topology; consistency and availability. | `m134`, `m137`, `y152`, `y155`, `p189`, `p196`, `s208`, `s210`, `o235` | 447 |
| `cap.replication-apply` | Replication | Apply changes; async/sync/semi-sync, parallelism, checkpoints, position/GTID and conflicts. | `m134`, `m137`, `y152`, `p189`, `p191`, `s208`, `s210`, `o235` | 448 |
| `cap.replication-filtering` | Replication | Select tables, rows/columns and changes; functions, initial snapshot and restrictions. | `m134`, `y152`, `p191`, `s210`, `o238` | 449 |
| `cap.change-data-capture` | Change capture | Expose changes with content/order and position; log, retention, consumers, semantics and delivery. | `m136`, `y157`, `p194`, `s210`, `o238` | 450 |
| `cap.change-tracking` | Change capture | Detect changed rows/version from cursor; not necessarily complete change image. | `s210` | 451 |
| `cap.change-event-streaming` | Change capture | Publish change events to streaming system; destination, state, format and maturity. | `A-SQLSTREAM` | 452 |
| `cap.high-availability` | Failover | Service redundancy/availability; clustering, standby, sync/async, instance and platform. | `m137`, `y155`, `p189`, `p196`, `s208`, `o235` | 453 |
| `cap.failover` | Failover | Promotion/switchover; manual/automatic, orchestration, potential data loss and connection recovery. | `m137`, `y155`, `p189`, `p196`, `s208`, `o235` | 454 |
| `cap.read-routing` | Failover | Route reads to replica/service; lag, consistency, policies and client requirements. | `m137`, `y155`, `p196`, `o235` | 455 |
| `cap.application-replay` | Failover | Session/transaction continuity and replay; eligibility, notifications and safe replay limits. | `o235` | 456 |
| `cap.logical-backup` | Backup | Logical dump/export of objects/data; consistency, history, metadata, formats and restore. | `m142`, `y162`, `p198`, `s205`, `o232` | 457 |
| `cap.physical-backup` | Backup | Full/incremental/differential physical copy; files, pages, WAL/log, compression and encryption. | `m142`, `y162`, `p198`, `s205`, `o232` | 458 |
| `cap.backup-validation` | Backup | Check backup integrity and restorability; scope, checksums and operational verification. | `p198`, `s205`, `o232` | 459 |
| `cap.database-cloning` | Backup | Clone database/installation/PDB; consistency, scope, excluded data and compatibility. | `y162`, `o232` | 460 |
| `cap.restore` | Restore | Logical/physical restoration; scope, time, files, object/table/partition/PDB and restrictions. | `m77`, `m142`, `y162`, `p198`, `s205`, `o232` | 461 |
| `cap.crash-recovery` | Restore | Automatic crash recovery; logging model, redo/undo, durability and exceptions. | `m42`, `m142`, `y162`, `p44`, `s202`, `s205`, `o192`, `o232` | 462 |
| `cap.point-in-time-recovery` | Point-in-time recovery | Restore to time/position/SCN using backup and logs; retention, coverage and granularity. | `m142`, `y162`, `p198`, `s205`, `o232` | 463 |
| `cap.object-recovery` | Restore | Recover dropped table/object or previous state; Flashback Table/Drop, recycle bin and restrictions. | `o130`, `o232` | 464 |
| `cap.transaction-compensation` | Restore | Compensate committed transaction with available history; dependencies and distinction from rollback. | `o124` | 465 |
| `cap.database-snapshot` | Restore | Database snapshot; read/restore and original data dependency; not a verified backup. | `s205`, `o130` | 466 |

## ADMINISTRATION

| ID | Subfamily | Semantic scope and attributes | Inventory trace | Source line |
| --- | --- | --- | --- | ---: |
| `cap.configuration-management` | Configuration | Global/database/role/session/transaction settings; persistence, effective configuration and restart. | `m96`, `m142`, `y110`, `y165`, `p200`, `s190`, `o240` | 472 |
| `cap.session-context` | Connections | Session context, variables, identity, schema, timezone, NLS, SQL mode, tags and cleanup on reuse. | `m96`, `y110`, `p143`, `p200`, `s159`, `s190`, `o169`, `o183` | 473 |
| `cap.connection-management` | Connections | Sessions, connection, limits, timeout, termination and observation; permissions and state. | `m142`, `y165`, `p200`, `s192`, `o231` | 474 |
| `cap.connection-pooling` | Connections | Connection reuse; reset, state, transactions and external components. | `p196`, `s159`, `o169`, `o213` | 475 |
| `cap.client-protocol` | Connections | SQL/document protocol, binding, pipeline, MARS, multiple results and driver gates. | `m116`, `y136`, `y167`, `p175`, `s190`, `o213` | 476 |
| `cap.resource-limits` | Resource management | User/connection/statement limits, CPU/memory/workers and quotas; scope and applicability. | `m97`, `m142`, `y165`, `p200`, `s202`, `o165`, `o231` | 477 |
| `cap.resource-governance` | Resource management | Resource/consumer groups, priority, PDB plans, allocation and contention control. | `y165`, `p200`, `s202`, `o231` | 478 |
| `cap.component-lifecycle` | Components | Install/activate extensions, plugins or components; versions, permissions, dependencies and configuration. | `m40`, `m42`, `m142`, `y165`, `p132`, `s101`, `o240` | 479 |
| `cap.table-maintenance` | Maintenance | ANALYZE/CHECK/OPTIMIZE/REPAIR/VACUUM, reorganization and structural checks; locking and engine. | `m142`, `y165`, `p186`, `s202`, `o226` | 480 |
| `cap.checkpoint-management` | Maintenance | Checkpoint, flushing/archiving and recovery control; scope and parameters. | `p186`, `o232` | 481 |
| `cap.storage-management` | Maintenance | Files, autoextend, quotas, segments, space, filegroups, relocation and monitoring. | `m44`, `y48`, `p55`, `s53`, `s202`, `o65`, `o75` | 482 |
| `cap.database-upgrade` | Deployment | Version upgrade/migration, data compatibility, tools and requirements. | `p198`, `o240` | 483 |
| `cap.multitenant-container-management` | Deployment | Root/PDB containers and operations; isolation, licensing, cloning and resource plans. | `o179`, `o232` | 484 |
| `cap.sharding` | Deployment | Distribute data among nodes/shards; routing, keys, consistency and external/native tooling. | `p196`, `s212`, `o65`, `o235`, `m40`, `y43` | 485 |

## Semantic relations

These are semantic distinctions and possible compositions, not implementation dependencies. The source line
retains the original rationale; the relation type and endpoints are unchanged.

| Capability | Relation | Related capability | Source line |
| --- | --- | --- | ---: |
| `cap.identity-column` | alternative-mechanism / composes | `cap.sequence` | 673 |
| `cap.identity-column` | independent | `cap.primary-key` | 674 |
| `cap.generated-primary-key` | composes | `cap.identity-column` | 675 |
| `cap.generated-primary-key` | composes | `cap.primary-key` | 676 |
| `cap.generated-primary-key` | composes | `cap.invisible-column` | 677 |
| `cap.generated-primary-key` | related | `cap.metadata-visibility-control` | 678 |
| `cap.generated-column` | distinct | `cap.column-default` | 679 |
| `cap.default-on-null` | distinct | `cap.automatic-update-value` | 680 |
| `cap.uuid-type` | independent | `cap.uuid-generation` | 681 |
| `cap.uuid-generation` | independent | `cap.uuid-validation` | 682 |
| `cap.reusable-domain` | composes | `cap.enumerated-value-set` | 683 |
| `cap.multi-column-domain` | specializes | `cap.reusable-domain` | 684 |
| `cap.array-type` | composes | `cap.check-constraint` | 685 |
| `cap.foreign-key` | composes | `cap.referential-action` | 686 |
| `cap.foreign-key` | related | `cap.constraint-validation-control` | 687 |
| `cap.constraint-enforcement-control` | independent | `cap.constraint-validation-control` | 688 |
| `cap.constraint-optimizer-trust` | independent | `cap.constraint-validation-control` | 689 |
| `cap.cross-table-assertion` | distinct | `cap.foreign-key` | 690 |
| `cap.conditional-uniqueness` | possible-mechanism | `cap.predicate-index` | 691 |
| `cap.conditional-uniqueness` | possible-mechanism | `cap.expression-index` | 692 |
| `cap.unique-constraint` | related | `cap.constraint-index-association` | 693 |
| `cap.index-optimizer-exclusion` | distinct | `cap.index-disable` | 694 |
| `cap.partitioning` | distinct | `cap.distributed-table` | 695 |
| `cap.partitioning` | related | `cap.partition-index-alignment` | 696 |
| `cap.partition-exchange` | specializes | `cap.partition-lifecycle` | 697 |
| `cap.materialized-view` | independent | `cap.view-query-rewrite` | 698 |
| `cap.materialized-view` | composes | `cap.index` | 699 |
| `cap.routine-package` | related | `cap.session-context` | 700 |
| `cap.dml-trigger` | distinct | `cap.statement-rewrite-rule` | 701 |
| `cap.durable-message-queue` | distinct | `cap.event-notification` | 702 |
| `cap.full-outer-join` | distinct | `cap.left-right-outer-join` | 703 |
| `cap.offset-pagination` | alternative | `cap.keyset-pagination` | 704 |
| `cap.merge` | distinct | `cap.conflict-target-upsert` | 705 |
| `cap.replace-on-conflict` | distinct | `cap.conflict-target-upsert` | 706 |
| `cap.insert-returning` | related | `cap.generated-value-retrieval` | 707 |
| `cap.update-returning` | related | `cap.dml-trigger` | 708 |
| `cap.delete-returning` | related | `cap.transaction-lifecycle` | 709 |
| `cap.mutation-error-logging` | related | `cap.transaction-error-state` | 710 |
| `cap.transactional-ddl` | related | `cap.transaction-lifecycle` | 711 |
| `cap.transaction-isolation` | independent | `cap.multiversion-concurrency` | 712 |
| `cap.lock-wait-policy` | related | `cap.explicit-row-lock` | 713 |
| `cap.optimistic-concurrency` | possible-mechanism | `cap.row-version-token` | 714 |
| `cap.system-versioning` | composes | `cap.system-time-query` | 715 |
| `cap.bitemporal-data` | composes | `cap.system-versioning` | 716 |
| `cap.bitemporal-data` | composes | `cap.application-period` | 717 |
| `cap.temporal-foreign-key` | related | `cap.temporal-nonoverlap` | 718 |
| `cap.system-time-query` | distinct | `cap.historical-snapshot-query` | 719 |
| `cap.system-versioning` | distinct | `cap.change-data-capture` | 720 |
| `cap.history-retention` | independent | `cap.immutable-data` | 721 |
| `cap.immutable-data` | independent | `cap.tamper-evident-history` | 722 |
| `cap.json-type` | independent | `cap.json-validation` | 723 |
| `cap.json-query` | independent | `cap.json-index` | 724 |
| `cap.json-mutation` | related | `cap.partial-value-update` | 725 |
| `cap.json-schema-validation` | specializes | `cap.json-validation` | 726 |
| `cap.document-relational-duality` | related | `cap.json-type` | 727 |
| `cap.xml-type` | independent | `cap.xml-schema-validation` | 728 |
| `cap.spatial-type` | independent | `cap.spatial-transform` | 729 |
| `cap.spatial-measurement` | related | `cap.spatial-type` | 730 |
| `cap.vector-type` | independent | `cap.vector-distance` | 731 |
| `cap.vector-approximate-search` | related | `cap.vector-index` | 732 |
| `cap.vector-exact-search` | distinct | `cap.vector-approximate-search` | 733 |
| `cap.vector-type` | independent | `cap.embedding-generation` | 734 |
| `cap.fulltext-search` | related | `cap.fulltext-index` | 735 |
| `cap.graph-definition` | related | `cap.graph-pattern-query` | 736 |
| `cap.row-level-security` | related | `cap.privilege-management` | 737 |
| `cap.data-masking` | distinct | `cap.storage-encryption` | 738 |
| `cap.object-description` | distinct | `cap.object-annotation` | 739 |
| `cap.catalog-introspection` | related | `cap.effective-capability-detection` | 740 |
| `cap.definition-extraction` | related | `cap.metadata-visibility-control` | 741 |
| `cap.estimated-plan` | distinct | `cap.actual-execution-plan` | 742 |
| `cap.optimizer-statistics` | distinct | `cap.unique-constraint` | 743 |
| `cap.logical-replication` | related | `cap.change-data-capture` | 744 |
| `cap.change-tracking` | distinct | `cap.change-data-capture` | 745 |
| `cap.replication-topology` | distinct | `cap.physical-backup` | 746 |
| `cap.point-in-time-recovery` | related | `cap.physical-backup` | 747 |
| `cap.failover` | independent | `cap.application-replay` | 748 |
| `cap.connection-pooling` | related | `cap.session-context` | 749 |
| `cap.distributed-transaction` | independent | `cap.remote-query` | 750 |
