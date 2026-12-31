# Oracle native capability inventory

Status: preliminary documentary baseline, non-normative. Oracle AI Database 26ai is the reference
release line (formerly 23ai); 19c and 21c remain relevant for compatibility research. See [sources](sources.md).
Exact release updates, editions, options, platform restrictions and licensing require independent verification.
No runtime support, minimum supported version or commercial entitlement is asserted.

## Types and column semantics

- NUMBER with optional precision (up to 38 declared digits) and scale, including negative scale;
  INTEGER/INT/SMALLINT map to NUMBER(38,0). FLOAT is a NUMBER subtype; BINARY_FLOAT and BINARY_DOUBLE
  provide binary floating-point semantics. No general unsigned integer or money type. SQL BOOLEAN in 23ai.
- CHAR/VARCHAR2, NCHAR/NVARCHAR2, CLOB/NCLOB, RAW/BLOB, external read-only BFILE; legacy LONG/LONG RAW.
  BYTE versus CHAR length semantics, database/national character sets and MAX_STRING_SIZE affect limits.
  Zero-length character strings are treated as NULL; empty LOBs are distinct.
- DATE includes time to seconds; TIMESTAMP with optional precision, WITH TIME ZONE (offset or region),
  WITH LOCAL TIME ZONE (normalized to database zone and displayed in session zone). INTERVAL YEAR TO MONTH
  and DAY TO SECOND; no standalone TIME type.
- Native JSON (21c, compatibility gate), XMLTYPE, VECTOR (23ai), SDO_GEOMETRY, SDO_GEORASTER,
  ROWID/UROWID, ANYDATA/ANYTYPE/ANYDATASET, object types, REF, VARRAY and NESTED TABLE.
  SQL domains (23ai); no general native enum, set or range type. SYS_GUID returns RAW(16), not a guaranteed RFC UUID.
- Identity columns (12c): ALWAYS, BY DEFAULT, BY DEFAULT ON NULL; one numeric identity per table,
  not an automatic uniqueness or gaplessness guarantee. Independent sequences support bounds, increment,
  cache, cycle, order and specialized session/scalable/sharded modes; NEXTVAL consumption survives rollback.
  CURRVAL requires prior NEXTVAL in the session. Defaults may reference sequences; triggers can generate values.
- DEFAULT expressions, DEFAULT ON NULL, virtual columns and invisible columns; virtual-column indexing
  has expression restrictions. No general automatic ON UPDATE expression equivalent; newer default-on-null
  update semantics and virtual-column variants require release-specific verification.
- Column collation, encryption, domain association, system-generated hidden columns and comments.
  ROWID can change; ORA_ROWSCN is not an exact row-version token even with ROWDEPENDENCIES.
- Discovery: ALL_TAB_COLUMNS versus ALL_TAB_COLS (hidden columns), ALL_TAB_IDENTITY_COLS, ALL_SEQUENCES,
  ALL_TYPES, ALL_TYPE_ATTRS, ALL_COLL_TYPES, ALL_NESTED_TABLES, ALL_COL_COMMENTS and domain catalogs.

## Integrity, relationships and indexes

- Named/system-named PRIMARY KEY, UNIQUE, CHECK, NOT NULL and FOREIGN KEY; composite keys supported.
  CHECK accepts UNKNOWN. Nullable composite foreign keys have MATCH SIMPLE-like behavior; referenced keys
  must be eligible primary/unique constraints. Child columns are not automatically indexed.
- ON DELETE CASCADE/SET NULL or default restrictive behavior; no general ON UPDATE CASCADE or SET DEFAULT
  in established releases. Recheck newer release-specific referential actions at A6.
- Unique keys allow multiple all-NULL keys; partially NULL composite keys with identical non-NULL components
  can conflict. Empty character strings follow NULL semantics. No general exclusion constraint.
- DEFERRABLE/NOT DEFERRABLE, INITIALLY IMMEDIATE/DEFERRED and SET CONSTRAINTS for eligible constraints;
  deferrability cannot simply be altered in place. Deferrable unique constraints use nonunique indexes.
- ENABLE/DISABLE and VALIDATE/NOVALIDATE are independent constraint states with distinct DML effects.
  ENABLE NOVALIDATE enforces new changes without validating existing rows. DISABLE VALIDATE restricts
  modifications; RELY is optimizer trust, not enforcement. View constraints are declarative, not enforced.
- Conventional B-tree, unique/nonunique, composite, ascending/descending, reverse-key, bitmap, bitmap join,
  function-based, cluster and domain indexes. Reverse-key limits range scans; bitmap indexes have different
  concurrency characteristics. Conventional B-tree omits all-NULL keys; bitmap and expression cases differ.
- Conditional uniqueness via CASE expressions returning NULL outside the condition; no general WHERE-filtered
  index. Partition-level partial indexing is distinct. No general INCLUDE nonkey-column clause.
- Invisible indexes remain maintained; uniqueness still enforced. Unusable indexes have different semantics.
  Prefix/advanced compression, online maintenance and automatic indexing have feature gates.
- Constraint-backed indexes and independent unique indexes are distinct; USING INDEX and KEEP INDEX affect lifecycle.
- Discovery: ALL_CONSTRAINTS/ALL_CONS_COLUMNS (referenced owner/name, delete rule, deferrability, status,
  validation, RELY, backing index), ALL_INDEXES, ALL_IND_COLUMNS, ALL_IND_EXPRESSIONS, partition index catalogs.

## Tables and storage

- Heap tables, index-organized tables (IOT, overflow/mapping), indexed/hash clusters and object tables.
  Global temporary tables retain definitions with transaction/session-scoped rows; private temporary tables
  (18c) have transaction/session-scoped definitions. External tables use access drivers such as ORACLE_LOADER
  and ORACLE_DATAPUMP; hybrid partitioned tables combine internal and external partitions.
- Nested-table storage, XML and LOB storage, immutable/blockchain tables, sharded and duplicated tables.
  Tablespaces, datafiles, segments, extents and blocks; bigfile/smallfile, temporary/undo tablespaces,
  quotas, autoextend, automatic segment space management and deferred segment creation.
- SecureFiles versus BasicFiles LOBs; inline/out-of-line storage, compression, deduplication and encryption
  with separate gates. BFILE uses directory objects and external files.
- Basic/advanced table compression, hybrid columnar compression (platform-dependent), optional In-Memory
  column store, Heat Map and Automatic Data Optimization. In-memory acceleration is not memory-only storage.
- LOGGING/NOLOGGING/FORCE LOGGING, row movement, PCTFREE/PCTUSED/INITRANS, parallel/cache/read-only properties.
  CTAS and TRUNCATE have DDL transaction semantics. Identifier lengths depend on compatibility (128 bytes
  for most identifiers from 12.2); column limits and extended column modes require version/configuration checks.
- Discovery: ALL_TABLES, ALL_OBJECT_TABLES, ALL_NESTED_TABLES, ALL_CLUSTERS, ALL_EXTERNAL_TABLES,
  ALL_EXTERNAL_LOCATIONS, ALL_LOBS, USER_TABLESPACES, DBA_TABLESPACES/DATA_FILES/TEMP_FILES/SEGMENTS/EXTENTS,
  DBMS_SPACE and DBMS_METADATA. Administrative visibility is not assumed.

## Partitioning

- Range, list, hash, interval, reference, system, automatic list and supported composite partitioning.
  Hybrid partitioning describes storage, not distribution. Range/list/interval combinations with range/list/hash
  subpartitions and templates have method-specific restrictions; not every combination is supported.
- Multi-column/virtual-column keys where supported, MAXVALUE/DEFAULT boundaries, row movement and per-partition
  storage/compression/read-only settings. Reference partitioning follows eligible parent foreign-key relationships.
- Local prefixed/nonprefixed indexes, global nonpartitioned and global range/hash partitioned indexes.
  Local unique keys must include the partition key; global uniqueness can span partitions. INDEXING ON/OFF
  supports partial partition indexing, not arbitrary row predicates.
- ADD/DROP/SPLIT/MERGE/COALESCE/EXCHANGE/TRUNCATE/MOVE/RENAME/MODIFY and index rebuild operations;
  validation, global index maintenance and online availability depend on operation and release.
- Static/dynamic partition pruning, subpartition pruning, partition-wise joins, incremental statistics,
  parallel execution and explicit partition access. Oracle Partitioning entitlement must be checked separately.
- Discovery: ALL_PART_TABLES, ALL_TAB_PARTITIONS/SUBPARTITIONS, ALL_PART_KEY_COLUMNS,
  ALL_SUBPART_KEY_COLUMNS, ALL_PART_INDEXES, ALL_IND_PARTITIONS/SUBPARTITIONS and statistics catalogs.

## Views and programmable objects

- Conventional views, eligible updatable/key-preserved views, CHECK OPTION, READ ONLY, FORCE/NOFORCE,
  INSTEAD OF triggers and editioning views. FORCE may create an invalid object; existence is not usability.
- Materialized views: COMPLETE/FAST/FORCE refresh, ON DEMAND/COMMIT and restricted ON STATEMENT modes,
  logs, refresh scheduling/groups, query rewrite, partition change tracking, prebuilt tables and out-of-place
  refresh where eligible. Refresh eligibility and query rewrite are separate from existence.
- PL/SQL procedures/functions/packages (specification/body), public/private members, overloads, defaults,
  named parameters, IN/OUT/IN OUT, NOCOPY hint, deterministic functions and result cache.
  Package state can persist across session reuse; SERIALLY_REUSABLE changes lifetime.
- Table/pipelined/polymorphic functions, SQL macros (release and scalar/table gates), object methods,
  REF CURSOR and implicit results. Java stored procedures and external procedures require components.
- Row/statement BEFORE/AFTER triggers, INSTEAD OF, compound triggers, DDL and database events;
  mutating-table restrictions, enable/disable, ordering and invalidation. Autonomous transactions commit independently.
- EXECUTE IMMEDIATE, DBMS_SQL, OPEN FOR, DBMS_ASSERT; bind values separately from dynamic identifiers.
- Private/public synonyms and database links; synonyms do not grant privileges. Remote operations have restrictions.
- DBMS_SCHEDULER jobs/programs/schedules/chains, legacy DBMS_JOB, AQ/TxEventQ, DBMS_ALERT and DBMS_PIPE.
- Edition-Based Redefinition, editionable objects, editioning views and crossedition triggers; not commercial editions.
- Discovery: ALL_VIEWS, ALL_UPDATABLE_COLUMNS, ALL_MVIEWS, ALL_MVIEW_LOGS, ALL_PROCEDURES, ALL_ARGUMENTS,
  ALL_SOURCE, ALL_TRIGGERS, ALL_TRIGGER_COLS, ALL_SYNONYMS, ALL_DB_LINKS, ALL_DEPENDENCIES, ALL_OBJECTS,
  ALL_ERRORS, ALL_SCHEDULER_JOBS, ALL_EDITIONS and ALL_EDITIONING_VIEWS. Dynamic SQL dependencies may be absent;
  argument catalogs vary by release (including no-argument routines and composite argument representation).

## Temporal capabilities

- SCN is a logical consistency reference, not a business timestamp; SCN/time conversion is approximate and bounded.
  Flashback Query AS OF SCN/TIMESTAMP and Versions Query expose historical states and operation/transaction metadata.
  Ordinary flashback depends on available UNDO; retention is not automatically guaranteed.
- Flashback Data Archive (Flashback Time Travel) preserves history with configured retention, storage and quotas;
  DDL compatibility and optimization/licensing gates apply. Flashback Transaction Query and TRANSACTION_BACKOUT
  have logging, privilege and dependency requirements; compensation differs from rollback.
- Temporal Validity PERIOD FOR, explicit/implicit period columns, AS OF/VERSIONS PERIOD FOR and session valid-time
  visibility. Combining valid time with historical system time supports bitemporal use cases. Period declaration
  alone does not prevent overlaps or provide general temporal referential integrity.
- Flashback Table, Drop/recycle bin and Database are distinct recovery operations, not ordinary historical queries.
- Immutable and blockchain tables restrict updates/deletes and support retention; blockchain tables add cryptographic
  integrity verification, not decentralized consensus. Availability depends on release/update and table options.
- SYSDATE/SYSTIMESTAMP, CURRENT_DATE/CURRENT_TIMESTAMP/LOCALTIMESTAMP, ADD_MONTHS, MONTHS_BETWEEN,
  interval constructors, AT TIME ZONE, DBTIMEZONE/SESSIONTIMEZONE; calendar and session settings matter.
- Discovery: DBA_FLASHBACK_ARCHIVE, DBA_FLASHBACK_ARCHIVE_TABLES, DBA_FLASHBACK_ARCHIVE_TS,
  ALL_TAB_COLS, ALL_TABLES, immutable/blockchain catalogs, FLASHBACK_TRANSACTION_QUERY, V$UNDOSTAT,
  V$DATABASE, V$TIMEZONE_NAMES. Exact temporal catalog names and visibility require release checks.

## Spatial and semistructured capabilities

- Spatial SDO_GEOMETRY, SRID, dimensionality, spatial indexes, validation, distance, area, relationships,
  nearest neighbors and coordinate transformations; topology, networks and GeoRaster are specialized components.
  WKT/WKB/GeoJSON/GML/KML conversion support varies by format and geometry. Preserve SRID and dimensions.
- XMLTYPE, XML schema validation, XQuery/XPath, XMLTABLE/XMLQUERY/XMLEXISTS/XMLCAST, XML generation,
  XSLT, XMLIndex and binary/object-relational storage variants with lifecycle restrictions.
- Text JSON with IS JSON and native binary JSON (OSON, 21c with compatibility requirement); JSON_VALUE,
  JSON_QUERY, JSON_EXISTS, JSON_TABLE, JSON_OBJECT/ARRAY and aggregates, JSON_TRANSFORM and serialization.
  Function-based, search and multivalue indexes; JSON Schema validation is release-dependent.
- JSON Relational Duality Views (23ai): document representation over relational tables, eligible document DML,
  relationship mapping and ETAG-based concurrency. Not a second independent copy or general unrestricted document API.
- VECTOR (23ai), FLOAT32/FLOAT64/INT8, binary and sparse formats with release gates; dimensions and distance
  metrics must match format/index constraints. Exact/approximate search, HNSW/IVF indexes, embedding integration.
  Vector storage/search is independent of embedding generation.
- Oracle Text CONTEXT/CTXCAT/CTXRULE (check deprecation/lifecycle), linguistic, fuzzy, proximity and ranked search,
  document filters, stoplists, thesauri and synchronization. Distinct from LIKE and regular expressions.
- CONNECT BY hierarchies, cycle handling; SQL property graphs/GRAPH_TABLE (23ai), graph pattern matching,
  specialized graph analytics and RDF/SPARQL components. Object types, methods, inheritance, REF and collections
  are native data structures, not consumer domain entities.
- Discovery: ALL_SDO_GEOM_METADATA, ALL_SDO_INDEX_INFO, ALL_XML_TAB_COLS, ALL_XML_SCHEMAS,
  ALL_JSON_COLUMNS, ALL_JSON_DUALITY_VIEWS, ALL_PROPERTY_GRAPHS, ALL_TYPES/TYPE_ATTRS/TYPE_METHODS/COLL_TYPES,
  CTX_USER_INDEXES, ALL_INDEXES and version-specific vector catalogs.

## Security and descriptive metadata

- Users own same-named schemas; schema-only accounts, passwords, external/centralized/proxy authentication,
  profiles, account locking and resource limits. Common/local users and roles in multitenant environments.
- System/object/eligible column privileges, nested roles, default/active roles, GRANT/REVOKE, GRANT/ADMIN OPTION,
  secure application roles and code-based access control. Schema privileges in newer releases; no general DENY.
- AUTHID DEFINER/CURRENT_USER, SESSION_USER, CURRENT_SCHEMA, PROXY_USER, CLIENT_IDENTIFIER; changing schema
  does not grant privileges. CREATE CONTEXT, SYS_CONTEXT, DBMS_SESSION and DBMS_APPLICATION_INFO support
  application context; pooled connections require explicit cleanup of relevant session state.
- VPD (DBMS_RLS) dynamically applies predicates, including eligible DML and column-sensitive policies;
  privileged bypass and policy configuration matter. Real Application Security, Label Security, Database Vault,
  Data Redaction and sensitive-data protection have independent gates. Redaction is not authorization.
- TDE tablespace/column encryption, LOB encryption, keystores/key rotation, TLS/native network encryption,
  DBMS_CRYPTO; masking and Data Safe are specialized facilities. Check licensing independently.
- Unified Auditing, legacy auditing, FGA, policy activation, success/failure and retention; security audit,
  temporal history and business traceability are distinct.
- CDB root, seed, PDB and application containers; non-CDB architecture unsupported from 21c. PDB counts and
  operations have edition/license gates. Service, container, schema and business tenant are distinct.
- COMMENT on tables/columns/views/materialized views and supported objects; SQL domains and structured annotations
  in 23ai. No universal multilingual description or arbitrary extended-property facility for every object.
- Database/national character sets, Unicode, BYTE/CHAR, NLS_LANGUAGE/TERRITORY/SORT/COMP/LENGTH_SEMANTICS,
  NLS_NUMERIC_CHARACTERS/DATE_FORMAT/CALENDAR, linguistic/case/accent comparisons and data-bound collation
  (12.2 with prerequisites). Bind typed values rather than relying on implicit regional conversions.
- Discovery: ALL_USERS, DBA_USERS/ROLES/ROLE_PRIVS/SYS_PRIVS, ALL_TAB_PRIVS/ALL_COL_PRIVS, SESSION_ROLES/PRIVS,
  ALL_POLICIES, ALL_CONTEXT, UNIFIED_AUDIT_TRAIL, AUDIT_UNIFIED_POLICIES/ENABLED_POLICIES,
  ALL_TAB_COMMENTS/ALL_COL_COMMENTS, annotation catalogs and NLS_SESSION_PARAMETERS/NLS_DATABASE_PARAMETERS.

## Transactions and SQL operations

- ACID, implicit transaction start, COMMIT/ROLLBACK/SAVEPOINT/ROLLBACK TO; no general RELEASE SAVEPOINT
  or independent nested transactions. Autonomous and distributed transactions/2PC are distinct. DDL generally
  commits before execution and after success; migration rollback cannot be assumed. Autocommit is client-dependent.
- READ COMMITTED (statement snapshot), SERIALIZABLE (transaction snapshot, ORA-08177 conflicts), READ ONLY;
  no named READ UNCOMMITTED/REPEATABLE READ/SNAPSHOT levels. UNDO supports consistent reads.
- Row/table locks, SELECT FOR UPDATE NOWAIT/WAIT/SKIP LOCKED, LOCK TABLE, DBMS_LOCK, deadlock detection,
  DDL lock timeout; no conventional row-to-table lock escalation. Locking clauses have query restrictions.
- INSERT SELECT, INSERT ALL/FIRST (conditional multitable), multirow VALUES in newer releases, direct-path and
  array DML; UPDATE/DELETE with subqueries and newer direct joins. MERGE combines conditional DML but is not
  identical to conflict-target upsert under concurrency. TRUNCATE is DDL.
- RETURNING INTO for eligible INSERT/UPDATE/DELETE, multiple columns and bulk collections; output binds and
  generated-value recovery depend on controller. Check newer MERGE/OLD/NEW returning support separately.
- Inner/outer/cross/natural joins, APPLY/LATERAL, correlated subqueries, CTE and recursive factoring (no RECURSIVE
  keyword), UNION/INTERSECT/MINUS/EXCEPT and ALL variants with version gates; EXISTS, CONNECT BY.
- ORDER BY NULLS FIRST/LAST, OFFSET/FETCH (12c), WITH TIES/percent, ROWNUM, analytic and keyset pagination.
  Stable ordering requires a unique tie-breaker; row limiting and locking have combination restrictions.
- GROUP BY/HAVING, ROLLUP/CUBE/GROUPING SETS, LISTAGG, JSON/XML aggregates, approximate/statistical aggregates,
  analytic windows, ranking, LAG/LEAD, percentiles, user-defined aggregates, PIVOT/UNPIVOT, MODEL, MATCH_RECOGNIZE,
  SAMPLE, regular expressions and SQL macros.
- DBMS_ERRLOG/LOG ERRORS/REJECT LIMIT, FORALL/SAVE EXCEPTIONS/BULK COLLECT and array DML; partial success
  differs from atomic execution and independent transactions. Error logging has unsupported error/type cases.
- PHP OCI8 and PDO_OCI require separate qualification: binds (including output), arrays, LOB locators, REF CURSOR,
  implicit results, fetch/prefetch, persistent sessions, client library compatibility and transaction defaults.
- Preserve native error and functional category: ORA-00001 unique, 01400 not-null, 02290 check, 02291/02292 FK,
  00054 lock, 00060 deadlock, 08177 serialization, 01031 privilege, 00942 missing/inaccessible object,
  01555 snapshot too old, 12170 connection timeout. Retry safety depends on operation and transaction state.
- Observation: V$TRANSACTION/SESSION/LOCK/LOCKED_OBJECT/SQL/SQL_BIND_CAPTURE, DBA_BLOCKERS/WAITERS/2PC_PENDING,
  DBMS_TRANSACTION, DBMS_SESSION and SYS_CONTEXT; administrative privileges may be required.

## Optimization, administration and recovery

- Cost-based optimizer, join transformations, predicate pushdown, pruning, query rewrite, adaptive plans/cursor
  sharing, parallel execution, result and cursor caches. EXPLAIN PLAN and DBMS_XPLAN distinguish estimates,
  actual cursor plans and available runtime statistics.
- DBMS_STATS table/column/index/partition statistics, histograms, extended column/expression statistics,
  automatic/incremental collection, pending/locked statistics and import/export. Index presence is not usage.
- Hints, SQL Plan Management/baselines, profiles/patches, tuning/access advisors and automatic indexing;
  availability and licensing vary. AWR/ASH/ADDM and SQL Monitoring require explicit pack entitlement checks.
  SQL Trace/TKPROF, Statspack, alert log and ADR provide other diagnostic mechanisms.
- Resource Manager, consumer groups, CPU/session/parallel limits, PDB resource plans and cancellation/termination.
- RMAN physical full/incremental backups, redo/archive recovery, PITR/SCN, tablespace/PDB/block recovery,
  validation, retention, compression/encryption gates. Data Pump expdp/impdp/DBMS_DATAPUMP for logical transfer;
  transportable tablespaces, PDB cloning and network import have compatibility restrictions.
- RAC shared database instances, RAC One Node, Data Guard standby, Active Data Guard, fast-start failover,
  sharding, global services, Application Continuity/Transparent Application Continuity and FAN; driver and
  service configuration matter. Replay is not an unconditional guarantee of safe application retries.
- GoldenGate (separate product), LogMiner, XStream (license gate), materialized-view replication, AQ/TxEventQ;
  CDC, audit, history and availability replication have distinct semantics.
- Discovery: V$SQL_PLAN/SQL_PLAN_STATISTICS_ALL, ALL_TAB_STATISTICS/ALL_IND_STATISTICS, DBMS_XPLAN,
  V$VERSION, PRODUCT_COMPONENT_VERSION, V$INSTANCE, V$DATABASE, V$OPTION, DBA_REGISTRY, V$PARAMETER,
  V$CONTAINERS/V$PDBS, DBA_FEATURE_USAGE_STATISTICS and SYS_CONTEXT (container/schema/session identity).
  Check COMPATIBLE, MAX_STRING_SIZE and relevant settings. Installed/used options do not prove entitlement.

## Consolidation and qualification boundaries

- Keep product, release/update, installation/edition/license, object properties and connection/driver/privileges
  independent. USER_/ALL_/DBA_/CDB_ scopes and DBMS_METADATA visibility differ; absence is not proof of absence.
- Preserve native definitions and semantics independently of portable representation. Recognition, discovery,
  execution and generation are separate support levels; administrative capabilities need not enter the core API.
- A6 must verify primary references and exact gates, including 19c updates, 23ai/26ai feature availability,
  Free/Standard/Enterprise limits, Partitioning, compression, security, RAC, Active Data Guard, diagnostic/tuning
  packs, automatic indexing, JSON/vector/graph catalogs, temporal constraints and newer DML syntax.
- No Oracle instance or PHP driver has been tested. This inventory does not select MVP scope or change the contract.
