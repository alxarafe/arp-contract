# MariaDB native capability inventory

Status: preliminary synthesis of research; not an exhaustive or experimentally qualified inventory.
Version-specific limits and source mappings remain subject to review. See [sources](sources.md).

## Types and column semantics

- Integers: TINYINT, SMALLINT, MEDIUMINT, INT, BIGINT (8, 16, 24, 32, 64 bits); signed and unsigned;
  display width and ZEROFILL are distinct from numeric capacity. BOOLEAN is a TINYINT(1) alias.
- Exact decimal: DECIMAL, NUMERIC, DEC, FIXED; precision, scale and sign. Approximate FLOAT, DOUBLE, REAL.
- BIT; CHAR, VARCHAR and national variants; BINARY, VARBINARY; TINY/TEXT/MEDIUM/LONG text and blob families.
- ENUM and SET: ordered declared members; SET permits multiple selections.
- DATE, TIME (including durations), DATETIME, TIMESTAMP, YEAR; fractional precision and timezone behavior.
- UUID, INET4, INET6, JSON, spatial types, VECTOR, XMLTYPE (version-dependent); Oracle compatibility aliases.
- Anchored procedural types TYPE OF and ROW TYPE OF; do not assume ordinary column support.
- Column name, ordinal, nullability, comment, charset, collation, invisible, compression and engine options.
- Defaults: absent, NULL, typed literal, expression, function, sequence and permitted column references;
  ON UPDATE and implicit server defaults. Catalog normalization may erase original declaration distinctions.
- Generated columns: VIRTUAL and PERSISTENT/STORED, expression, dependencies and index restrictions.
- AUTO_INCREMENT versus independent sequences: start, increment, bounds, cycle, cache, type, engine and state.
  Sequence advancement is operational state, not structural drift. Neither mechanism guarantees gapless values.

## Integrity, relationships and indexes

- Primary and unique keys, composite ordered components, NOT NULL, column/table CHECK, named constraints.
- Foreign keys: ordered source/target mappings, cross-schema and self references, supporting indexes;
  referenced indexes need not be unique. RESTRICT/NO ACTION, CASCADE, SET NULL; SET DEFAULT unsupported.
- Nullable composite references, engine and partition restrictions; cascades do not activate triggers.
- Constraint existence differs from enforcement and historical validation; session checks can be disabled.
- Index dimensions: primary/unique/nonunique, BTREE/HASH/RTREE, FULLTEXT/SPATIAL/VECTOR, composite,
  prefix length, ASC/DESC, generated-column index, clustered/secondary, explicit/implicit/internal.
- Ignored indexes remain maintained; optimizer visibility is independent of integrity enforcement.
- Catalogs: TABLE_CONSTRAINTS, KEY_COLUMN_USAGE, REFERENTIAL_CONSTRAINTS, CHECK_CONSTRAINTS, STATISTICS,
  INDEX_STATISTICS, INNODB_SYS_FOREIGN and INNODB_SYS_FOREIGN_COLS; SHOW INDEX and SHOW CREATE TABLE.

## Tables, storage and partitioning

- Permanent, temporary, partitioned, system-versioned, application-period, bitemporal, external, distributed,
  sequence-generated, system and instrumentation tables; categories can overlap.
- Engines to review: InnoDB, Aria, MyISAM, MEMORY, ARCHIVE, CSV, BLACKHOLE, MERGE, CONNECT, FederatedX,
  Spider, ColumnStore, MyRocks, Mroonga, OQGRAPH, SEQUENCE, S3, SphinxSE, VIDEX; historical XtraDB.
- Availability depends on release, distribution and plugins. Transactions, rollback, locking, recovery,
  persistence, compression, encryption, external access and specialized indexing depend on the engine.
- Table options: ENGINE, charset/collation, ROW_FORMAT, AUTO_INCREMENT, COMMENT, size hints, CHECKSUM,
  DELAY_KEY_WRITE, PACK_KEYS, KEY_BLOCK_SIZE, data/index directories, TABLESPACE, page compression,
  encryption/key ID, statistics options, CONNECTION, UNION, INSERT_METHOD, TRANSACTIONAL and plugin options.
- Partition methods: RANGE/LIST (including COLUMNS), HASH/KEY (including LINEAR), SYSTEM_TIME;
  subpartitions, bounds, expressions, names, order, rotation, placement and comments.
- Partition constraints: engine compatibility, foreign-key incompatibility, unique keys include partition
  columns, maximum partition count and version-specific spatial restrictions.
- ADD/DROP/REORGANIZE/COALESCE/EXCHANGE/CONVERT partitions, REMOVE PARTITIONING and validation options.
- Discovery: TABLES, ENGINES, PLUGINS, PARTITIONS, FILES; SHOW ENGINES/PLUGINS/TABLE STATUS/CREATE TABLE.

## Views and programmable objects

- Views: ordinary, updatable, insertable, read-only, nested and multitable; MERGE/TEMPTABLE/UNDEFINED;
  LOCAL/CASCADED CHECK OPTION, DEFINER/INVOKER, column aliases. No ordinary persistent materialized views.
- Procedures, stored functions, aggregate functions and external UDFs; IN/OUT/INOUT, defaults where supported,
  return types, result sets, cursors, dynamic SQL, handlers, SIGNAL/RESIGNAL, anchored types and comments.
- Routine declarations of determinism and SQL access are not necessarily verified guarantees.
- Packages: specification/body, public/private routines, variables, initialization, session state and dialect.
- Triggers: BEFORE/AFTER INSERT/UPDATE/DELETE, row-level OLD/NEW, ordering, multiple triggers and
  version-dependent event/column syntax; no ordinary statement-level or INSTEAD OF view triggers.
- Scheduled events: once/repeated, start/end, interval, retention, enabled state, replication, timezone,
  definer, body, last execution and scheduler state.
- Discovery: VIEWS, ROUTINES, PARAMETERS, TRIGGERS, EVENTS, mysql.func and relevant SHOW CREATE/STATUS commands.
  Existence, definition visibility, execution permission and side effects are independent.

## Temporal capabilities

- System versioning: explicit/implicit ROW START/END, PERIOD FOR SYSTEM_TIME, history retention,
  excluded columns, timestamp and transaction-precise modes, add/drop versioning.
- Historical queries: AS OF, BETWEEN, FROM/TO, ALL; current versus historical rows.
- Application periods: start/end, implicit constraints, ADD/DROP PERIOD, WITHOUT OVERLAPS,
  UPDATE/DELETE FOR PORTION OF and automatic interval splitting.
- Bitemporal tables combine system and application time. Historical retention is not immutable audit evidence.
- History administration: DELETE HISTORY, historical partitions, time/size rotation, automatic partitions,
  export/restore and privileges. Version-dependent support requires review.
- Discovery: TABLES, COLUMNS, PERIODS, KEY_PERIOD_USAGE, PARTITIONS, mysql.transaction_registry and SHOW CREATE.

## Specialized data and search

- Spatial: GEOMETRY, POINT, LINESTRING, POLYGON, multi-types and collections; SRID, WKT/WKB/GeoJSON,
  predicates, distances, area, length, envelope, set operations and spatial indexes. SRID alone does not
  establish geodetic semantics; ordinary spatial calculations are planar.
- JSON: textual alias, validation, JSONPath, extraction, modification, construction, aggregation, JSON_TABLE,
  generated-column indexes; Dynamic Columns are a separate binary mechanism.
- XML: text, EXTRACTVALUE, UPDATEXML; version-dependent XMLTYPE requires separate qualification.
- Vector: fixed dimension, float32 components, vector indexes, Euclidean/cosine distance, M and DISTANCE;
  index count/nullability restrictions and version-dependent limits.
- Full-text: MATCH AGAINST, natural language/boolean/query expansion, stopwords, token limits, Mroonga;
  regular expressions. Discovery includes GEOMETRY_COLUMNS, SPATIAL_REF_SYS, COLUMNS and STATISTICS.

## Security, namespaces and descriptive metadata

- Database/schema namespace, qualified names, identifier case rules, server/session SQL mode and timezone.
- Users and host-qualified accounts, authentication plugins, roles, nested/default/active roles, PUBLIC,
  global/schema/table/column/routine privileges, delegation, proxy, DEFINER/INVOKER, TLS and account limits.
- No general native row-policy facility equivalent to PostgreSQL RLS; filtered views/routines are alternatives.
- Audit plugins, encryption at rest and key management depend on installation/configuration.
- Comments on tables, columns, indexes, partitions, routines and events; character sets and collations.
- Discovery: SCHEMATA, USER/SCHEMA/TABLE/COLUMN_PRIVILEGES, APPLICABLE_ROLES, ENABLED_ROLES,
  mysql.roles_mapping, CHARACTER_SETS, COLLATIONS; SHOW GRANTS/PRIVILEGES/CREATE USER/FULL COLUMNS.
- Physical authorization differs from application authorization; physical comments are not business metadata.

## SQL execution and transactions

- Queries: projection, predicates, subqueries, joins, grouping/HAVING/ROLLUP, UNION/INTERSECT/EXCEPT,
  ordering, LIMIT/OFFSET/FETCH, CTEs (recursive and ordinary), windows, JSON_TABLE; no native FULL OUTER JOIN.
- Writes: INSERT (single/multiple/select), UPDATE/DELETE (including multitable), IGNORE, ON DUPLICATE KEY UPDATE,
  REPLACE, LOAD DATA/XML, supported RETURNING variants and temporal writes. REPLACE differs from UPDATE.
- Transactions: BEGIN/START, COMMIT/ROLLBACK, autocommit, savepoints, read-only/read-write, consistent snapshot,
  chaining, XA, implicit commits. Mixed transactional/nontransactional engines weaken atomicity.
- Isolation: READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, SERIALIZABLE; MVCC, row/gap/metadata/table locks,
  advisory locks, deadlocks, timeouts, WAIT/NOWAIT/SKIP LOCKED where supported.
- Execution: PREPARE/EXECUTE/DEALLOCATE, EXECUTE IMMEDIATE, bound values, LAST_INSERT_ID, ROW_COUNT,
  SQLSTATE/native errors/warnings, multiple results. Distinguish matched and affected rows.
- DDL: CREATE/ALTER/DROP/RENAME/TRUNCATE, LIKE, AS SELECT, online algorithms/locking, conditional creation
  and replacement. Atomic DDL is not necessarily rollback-capable; implicit commits may precede failure.

## Optimization and diagnostics

- Estimated execution plans: EXPLAIN, including JSON and partition information; runtime plans: ANALYZE.
  ANALYZE executes the statement and must not be treated as a harmless preview of writes.
- Optimizer trace: session-scoped JSON decisions, subject to privilege and memory limits.
- Index and column statistics, persistent statistics and histograms; histogram use by default from 10.4.3
  when available. Statistics are operational observations, not structural definitions.
- Further inventory targets: optimizer switches and hints, Performance Schema, sys schema, process lists,
  slow/general/error logs, user statistics and engine-specific instrumentation.

## Replication, availability and change capture

- Binary log records structural and data changes when enabled; statement, row and mixed formats.
- Primary/replica replication, selective replication, relay logs, file/offset and GTID positions.
  MariaDB and MySQL GTID formats are not interchangeable.
- Change capture through binary-log consumption is distinct from application audit and temporal history.
- Further inventory targets: semi-synchronous and multi-source replication, parallel apply, Galera,
  failover, read routing and consistency guarantees. Availability depends on deployment.

## Administration, resources and recovery

- Inventory targets pending individual source verification: global/session variables, status counters,
  connection and statement limits, resource quotas, plugin lifecycle, table maintenance, logical dumps,
  physical backups, incremental backups, crash recovery and point-in-time recovery.
- Replication alone is not a backup: destructive operations can propagate to replicas.
- Administrative capabilities are catalogued separately from application-facing operations; inclusion
  does not imply that ARP will administer servers or implement backup tooling.

## Consolidation backlog

Review exact version boundaries, edition/plugin availability, discovery privileges, numeric/type limits,
SQL dialect differences, catalog completeness and engine-specific restrictions against primary sources.
Also review server configuration, replication/topology, backup/restore, optimizer and diagnostics,
resource management, extensions and administrative scope for omissions relevant to ARP.
No experimental qualification has been performed. No MVP selection or current ARP coverage is asserted.

## Closing notes for the documentary baseline

- Ignored indexes (10.6+) remain maintained but are excluded from optimizer selection. Invisible
  columns can be explicitly selected even when omitted from SELECT *.
- PERIODS metadata is available from 11.4; historical dump support has a dedicated option from 10.11.
  Temporal declarations and implicit constraints may not be fully visible in SHOW CREATE TABLE.
- INFORMATION_SCHEMA.ENGINES exposes SUPPORT, TRANSACTIONS, XA and SAVEPOINTS per engine;
  INFORMATION_SCHEMA.PLUGINS exposes installed plugin status. Neither proves object-level or
  connection-level availability. Authentication, audit and encryption depend on deployment.
- This baseline is ready for cross-engine research, not a claim of exhaustive source verification.
  Unverified details in the consolidation backlog remain open for A2E5BIS-A6; experimental
  qualification is deferred to the selected MVP. No runtime or contract change is implied.
