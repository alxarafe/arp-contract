# Evidence review and retained classifications

A6.7 records A6.6 dispositions without fresh external retrieval or engine execution. The review was selective:
no blanket promotion of evidence or inference of complete semantic coverage. The 25 changed cells are provisional,
21 from A6.5.2 and four from A6.5.3; six A proposals were rejected. C/D/E retain their matrix classifications.
The original evidence grades in the comparative matrix remain unchanged. Later evidence is documented by proposition
in the retained reviews. The initial A6.5.3 report proposed 19 changes; its later semantic review retained only four.
Do not treat the earlier 253/280 non-pending count as the reconciled result (238/280).

## Candidate reconciliation

Two working A6.6 reports exist. The earlier explicit A6.7 instruction required 25 accepted classification
changes. The subsequently generated candidate applied 29. This final patch uses the 25-change reconciliation
and preserves both reports rather than silently accepting four additional changes. No new vendor evidence
was obtained to establish the broader claims. The candidate's alternate report is retained in the
[evidence archive](evidence-a6/ARP-A2E5BIS-A6.6-coherence.md.txt); the controlling report is
[A6.6 transversal coherence](evidence-a6/ARP-A2E5BIS-A6.6-coherence-review.md.txt).

| Decision | Capability | Engine | Candidate state | Final state | Reason |
| --- | --- | --- | --- | --- | --- |
| R13 | `cap.multi-valued-enumeration` | SQL Server | unavailable | pending | Absence of a dedicated SET scalar is narrower than the capability. |
| R14 | `cap.network-address-type` | SQL Server | unavailable | pending | Absence of built-in types is not exhaustive evidence of broader typed mechanisms. |
| R25 | `cap.object-rename` | PostgreSQL | native | pending | ALTER TABLE evidence does not establish the general object scope. |
| R26 | `cap.object-drop` | SQL Server | native | pending | DROP TABLE evidence does not establish the general object scope. |

The other 1,846 candidate cells retain their classifications. All 31 dispositions are represented in the matrix
and register, including the six rejected A proposals. This is an editorial reconciliation, not an engine test.

## Disposition register

| Decision | ID | Engine | Original | Proposed | Retained | Scope and limitation | Review line and source code/finding |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R01 | `cap.monetary-type` | MySQL | pending | unavailable | **unavailable** | MySQL 8.4 lists generic DECIMAL, not a dedicated built-in monetary type; amounts can still be represented using DECIMAL. | [A:44](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `R-MONEY,Y-TYPES` |
| R02 | `cap.year-type` | PostgreSQL | pending | unavailable | **unavailable** | PostgreSQL 18 general-purpose built-in type list has no dedicated YEAR; domain/integer is a different construction. | [A:48](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `P-TYPES` |
| R03 | `cap.year-type` | SQL Server | pending | unavailable | **unavailable** | SQL Server date/time type list has no dedicated YEAR; integer representation remains possible. | [A:49](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-TYPES` |
| R04 | `cap.year-type` | Oracle | pending | unavailable | **unavailable** | Oracle 26ai built-in type list contains no YEAR; extracting from DATE/NUMBER is not a dedicated type. | [A:50](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `R-MONEY` |
| R05 | `cap.interval-type` | MySQL | pending | unavailable | **unavailable** | MySQL 8.4 has DATE/TIME/DATETIME/TIMESTAMP/YEAR, not a stored INTERVAL type; INTERVAL expressions and TIME are not general substitutes. | [A:51](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `Y-TYPES` |
| R06 | `cap.enumerated-value-set` | SQL Server | pending | unavailable | **pending** | Retain pending: absence of built-in enum type does not establish absence of enumerated value-set semantics; alias, CLR and CHECK require separate analysis. | [A:52](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-TYPES,S-CTYPE` |
| R07 | `cap.array-type` | MySQL | pending | unavailable | **unavailable** | MySQL JSON arrays are not a built-in typed SQL indexed collection; scope is 8.4 Community. | [A:53](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `Y-TYPES` |
| R08 | `cap.array-type` | SQL Server | pending | unavailable | **unavailable** | SQL Server has no built-in typed SQL array; JSON, table and CLR alternatives are unqualified. | [A:54](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-TYPES,S-CTYPE` |
| R09 | `cap.range-type` | MySQL | pending | unavailable | **unavailable** | MySQL 8.4 type list has no typed range with open/closed and empty bounds; two columns do not automatically preserve semantics. | [A:55](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `Y-TYPES` |
| R10 | `cap.range-type` | SQL Server | pending | unavailable | **unavailable** | SQL Server 17.x has no built-in range type; user-defined alternatives require separate evidence. | [A:56](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-TYPES` |
| R11 | `cap.multirange-type` | MySQL | pending | unavailable | **unavailable** | MySQL 8.4 type list has no normalized multirange; JSON does not establish specialized operations. | [A:57](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `Y-TYPES` |
| R12 | `cap.multirange-type` | SQL Server | pending | unavailable | **unavailable** | SQL Server has no built-in multirange; CLR/relational simulation remains unqualified. | [A:58](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-TYPES` |
| R13 | `cap.multi-valued-enumeration` | SQL Server | pending | unavailable | **pending** | Retain pending: absence of MySQL-style scalar SET does not establish absence of the broader declared multi-valued set capability. | [A:59](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-TYPES,S-CTYPE` |
| R14 | `cap.network-address-type` | SQL Server | pending | unavailable | **pending** | Retain pending: the built-in type list is narrower than the address/network capability; storing bytes alone does not establish address semantics. | [A:60](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-TYPES` |
| R15 | `cap.text-search-representation` | SQL Server | pending | unavailable | **pending** | Retain pending: absence of a stored tsvector/tsquery-like type does not establish absence of specialized search representations; internal indexes remain unevaluated. | [A:61](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-TYPES` |
| R16 | `cap.reusable-domain` | SQL Server | pending | partial | **partial** | CREATE TYPE FROM supports base type and nullability but not an integrated SQL domain CHECK/DEFAULT; CLR/legacy mechanisms require separate review. | [A:62](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-CTYPE` |
| R17 | `cap.anchored-type` | PostgreSQL | pending | native | **native** | PL/pgSQL %TYPE and %ROWTYPE anchor procedural declarations; no inference of anchored column DDL. | [A:65](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `P-DECL` |
| R18 | `cap.anchored-type` | Oracle | pending | native | **native** | PL/SQL %TYPE/%ROWTYPE anchors procedural values; column constraints/defaults not automatically inherited; collation conditions apply. | [A:66](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `O-TYPE,O-ROW` |
| R19 | `cap.hierarchical-path-type` | PostgreSQL | pending | native | **native** | ltree is a supplied module requiring installation in the database; no core-only claim or equivalence to hierarchyid. | [A:67](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `P-LTREE` |
| R20 | `cap.uuid-generation` | SQL Server | pending | native | **native** | NEWID creates RFC4122 uniqueidentifier; NEWSEQUENTIALID only in uniqueidentifier column DEFAULT, not query expressions or global order. | [A:68](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-NEWID,S-SEQID` |
| R21 | `cap.uuid-validation` | SQL Server | native | partial | **partial** | Text conversion to uniqueidentifier may truncate trailing text; successful conversion is not strict full-text validation; version/format and driver policy unresolved. | [A:69](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-UUID` |
| R22 | `cap.unlogged-table` | SQL Server | pending | native | **native** | MEMORY_OPTIMIZED=ON with DURABILITY=SCHEMA_ONLY retains schema but not rows on restart/failover; not identical to PostgreSQL UNLOGGED; edition/resources matter. | [A:70](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-CTABLE` |
| R23 | `cap.table-clone-definition` | PostgreSQL | pending | native | **native** | LIKE copies names/types/NOT NULL; INCLUDING ALL covers enumerated options, not all objects/dependencies/FKs; detached definition without data. | [A:72](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `P-CTABLE` |
| R24 | `cap.table-create-as-query` | PostgreSQL | pending | native | **native** | CREATE TABLE AS evaluates query initially and supports WITH NO DATA; result names/types, no ongoing source tracking. | [A:73](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `P-CTAS` |
| R25 | `cap.object-rename` | PostgreSQL | pending | native | **pending** | Retain pending: ALTER TABLE RENAME evidence is narrower than all-object rename; do not assume client reference rewrite. | [A:74](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `P-ALTER` |
| R26 | `cap.object-drop` | SQL Server | pending | native | **pending** | Retain pending: DROP TABLE and inbound-FK restrictions do not establish all-object DROP semantics. | [A:75](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `S-DROP` |
| R27 | `cap.foreign-table-integrity-declaration` | Oracle | pending | native | **native** | Oracle external tables support declared PK/UNIQUE/FK with RELY DISABLE; NOT NULL enforced; query rewrite trust conditions and wrong-result risk if data contradicts claims. | [A:89](evidence-a6/ARP-A2E5BIS-A6.5.2-evidence-review.md.txt) `O-CON` |
| R28 | `cap.covering-index` | MariaDB | pending | unavailable | **unavailable** | No explicit non-key INCLUDE in reviewed MariaDB syntax; not absence of covering query plans. | [B:19](evidence-a6/ARP-A2E5BIS-A6.5.3-semantic-review.md.txt) `F-013` |
| R29 | `cap.multi-valued-index` | SQL Server | pending | partial | **partial** | SQL Server array search optimization only; physical per-element indexing semantics and release maturity unresolved. | [B:32](evidence-a6/ARP-A2E5BIS-A6.5.3-semantic-review.md.txt) `F-026` |
| R30 | `cap.automatic-partition-creation` | SQL Server | pending | unavailable | **unavailable** | Reviewed SQL Server native boundary management does not create partitions automatically; external automation separate. | [B:36](evidence-a6/ARP-A2E5BIS-A6.5.3-semantic-review.md.txt) `F-030` |
| R31 | `cap.partitioned-view` | MariaDB | pending | unavailable | **unavailable** | No transparent writes through MariaDB UNION ALL partitioned view in reviewed scope; read-only union possible. | [B:38](evidence-a6/ARP-A2E5BIS-A6.5.3-semantic-review.md.txt) `F-032` |

## Carry-forward for architecture and coverage review

- Establish a simple bidirectional CRUD path: logical definition to physical definition and independently created
  tables to discovery and an editable logical prototype. Keep inferred business meaning separate from physical facts.
- Distinguish declared, effective, observable and ARP-supported capabilities. Recognition, discovery, utilization and
  generation are independent dimensions. Preserve version, edition, extension, permissions and session conditions.
- Native, equivalent, emulated and partial are not interchangeable. Never silently degrade. Report unavailability and
  simulation explicitly; do not replace integrity or concurrency guarantees with unqualified application approximations.
- Separate identity from uniqueness, NULL and collation from type representation, enforcement from validation,
  optimizer trust and deferral. Preserve predicate indexing versus conditional uniqueness, index visibility versus
  maintenance, and partition routing versus parallel execution.
- Separate operation results from commit, savepoints from autonomous transactions, and failover from safe replay.
- Preserve temporal axes, document representation versus validation, optional extensions, license/entitlement gates,
  row policies, audit versus CDC/history, and backup versus replication. Directional lossless translation is not assumed.
- Review existing ARP contracts and actual implementation evidence in A7 before selecting an ERP-oriented MVP in A8.
  Use controlled vertical slices across the five engines; assess concrete retrofit risks before approving abstractions.

## Residual evidence limits

262 cells remain pending. A non-pending classification is not a verified installation or experimental result.
The reviews do not establish exhaustive semantic accuracy of all 1,850 cells or inventory completeness.
Official documentation may move; the original reviews record inaccessible sources, substitutions and version limits.
A6.5.3 source retrieval and quotation checks are retained as reported, not rerun here. No new primary-source evidence,
license authorization, engine tests, portability qualification, implementation commitments or published release.
See [evidence index](evidence-a6/README.md) for all review records, detailed notes and original hashes.
