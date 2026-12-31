# MySQL native capability inventory

Status: preliminary documentary baseline, non-normative. MySQL 8.4 LTS is the reference,
not a minimum supported version or a runtime qualification. See [sources](sources.md).
Earlier 8.0 and later releases, NDB Cluster, commercial editions and managed services must
be distinguished from the reference Community Server.

## Types and column semantics

- Integers: TINYINT, SMALLINT, MEDIUMINT, INT, BIGINT (8/16/24/32/64 bits), signed and unsigned;
  BOOLEAN is a TINYINT(1) alias. DECIMAL (up to 65 digits, scale up to 30), FLOAT, DOUBLE, BIT.
- CHAR/VARCHAR, national variants, BINARY/VARBINARY, TEXT/BLOB families, ENUM and SET;
  character sets and collations affect comparison, length and index limits.
- DATE, TIME, DATETIME, TIMESTAMP, YEAR; fractional precision 0–6. TIMESTAMP converts between
  UTC and session time zone; DATETIME does not. TIMESTAMP has a 2038 upper boundary.
- Native binary JSON, geometry families; UUID and IP conversion functions rather than dedicated
  UUID/INET types. XML is textual; no native VECTOR in the 8.4 reference server.
- Literal and expression defaults (engine and expression restrictions); virtual/stored generated
  columns, invisible columns, automatic temporal initialization and updates, comments.
- AUTO_INCREMENT and SERIAL alias; no independent native sequence object. Generated identity
  retrieval is connection-specific and does not imply consecutive values.
- Discovery: COLUMNS (COLUMN_TYPE, DATA_TYPE, DEFAULT, EXTRA, GENERATION_EXPRESSION,
  precision/scale, lengths, SRS_ID, privileges), SHOW CREATE TABLE and SHOW FULL COLUMNS.

## Integrity, relationships and indexes

- Primary, unique, NOT NULL, CHECK and foreign keys; CHECK enforcement from 8.0.16,
  including NOT ENFORCED. No general exclusion or deferred constraint facility.
- Foreign-key actions and automatic supporting indexes depend on engine. InnoDB nonstandard
  referenced keys are deprecated and restricted by default in 8.4; NDB NO ACTION has deferred
  checking semantics. InnoDB partitioned tables cannot participate in foreign keys.
- BTREE, HASH, RTREE, FULLTEXT, composite, prefix, descending and unique indexes, subject to engine.
  Functional key parts use hidden virtual generated columns; multi-valued JSON indexes have
  distinct restrictions. Invisible indexes remain maintained. No general predicate/partial or INCLUDE index.
- InnoDB clustered primary key and secondary indexes; physical key layout is not logical identity.
- Discovery: TABLE_CONSTRAINTS, CHECK_CONSTRAINTS, KEY_COLUMN_USAGE, REFERENTIAL_CONSTRAINTS,
  STATISTICS, INNODB_FOREIGN, INNODB_FOREIGN_COLS and SHOW CREATE TABLE.

## Tables and storage engines

- Permanent, session temporary, internal temporary, partitioned, remote FEDERATED and distributed
  NDB tables. No native system-versioned tables or independent sequence tables.
- InnoDB (transactional, MVCC, foreign keys); NDB (distributed, transactional, READ COMMITTED);
  MyISAM, MEMORY, CSV, ARCHIVE, BLACKHOLE, MERGE, FEDERATED, internal TempTable and PERFORMANCE_SCHEMA.
  Availability, transactions, locks, indexes and compression differ by engine and installation.
- ENGINE, ROW_FORMAT, AUTO_INCREMENT, COMMENT, charset/collation, COMPRESSION, ENCRYPTION,
  statistics options, DATA/INDEX DIRECTORY and TABLESPACE; support varies by engine.
- InnoDB system, file-per-table, general, undo and temporary tablespaces; NDB disk data differs.
  Reference limits include 1017 columns, 64 secondary indexes, SQL row limit 65535 bytes and
  index key limits dependent on page size and row format (3072 bytes for typical 16 KiB DYNAMIC).
- Discovery: TABLES, ENGINES, PLUGINS, FILES, INNODB_TABLES, INNODB_TABLESPACES,
  INNODB_DATAFILES and SHOW TABLE STATUS. ENGINES reports transaction/XA/savepoint support.

## Partitioning

- RANGE/LIST (including COLUMNS), HASH/KEY (including LINEAR), RANGE/LIST subpartitioning by HASH/KEY.
  Pruning, explicit selection where supported, add/drop/truncate/reorganize/coalesce/exchange,
  rebuild/analyze/check/optimize and remove partitioning. No native SYSTEM_TIME or automatic interval.
- Native partitioning requires InnoDB or NDB; NDB has distinct KEY partitioning rules.
  InnoDB foreign keys, FULLTEXT and spatial columns/indexes have partitioning restrictions;
  temporary tables cannot be partitioned. Unique keys generally include partitioning columns.
  Maximum 8192 partitions including subpartitions for non-NDB tables; NDB limits differ.
- Discovery: PARTITIONS, TABLES and SHOW CREATE TABLE. Partition statistics are not exact row counts.

## Views and programmable objects

- Views: MERGE/TEMPTABLE/UNDEFINED, updatability and insertability restrictions, LOCAL/CASCADED
  CHECK OPTION, DEFINER/INVOKER. No persistent native materialized views or INSTEAD OF triggers.
- Procedures and functions, IN/OUT/INOUT procedure parameters, cursors, handlers, SIGNAL/RESIGNAL,
  procedure dynamic SQL and multiple results. No general routine overloading, packages, parameter
  defaults or anchored types. External loadable functions differ from stored SQL functions.
- BEFORE/AFTER INSERT/UPDATE/DELETE row triggers; multiple triggers and FOLLOWS/PRECEDES,
  OLD/NEW. No statement-level, view or DDL triggers; cascaded foreign-key actions do not fire triggers.
  NDB native API changes may bypass SQL triggers.
- Event scheduler: one-shot/recurring, start/end, preserve, enable/disable, definer context;
  overlapping executions are possible. Stored functions/triggers have restrictions on dynamic SQL,
  transactions and result sets; called procedures inherit context restrictions.
- Discovery: VIEWS, ROUTINES, PARAMETERS, TRIGGERS, EVENTS, performance_schema.user_defined_functions,
  SHOW CREATE statements; visibility depends on privileges.

## Temporal capabilities

- Temporal scalar types, date arithmetic, session time zone and named time zone tables; automatic
  initialization/update and fractional precision. Original zone identity is not retained by TIMESTAMP.
- No native system/application-period or bitemporal tables, FOR SYSTEM_TIME, WITHOUT OVERLAPS,
  FOR PORTION OF writes or SYSTEM_TIME partitioning in the reference server.
- Triggers, history tables and validity columns can emulate parts of these semantics. Binary logs,
  MVCC undo and point-in-time recovery are not directly queryable business history.
- Discovery: COLUMNS, TRIGGERS, PARTITIONS, EVENTS, mysql.time_zone* and SHOW CREATE TABLE.
  Column names alone do not establish business validity semantics.

## Spatial and semistructured capabilities

- GEOMETRY, POINT, LINESTRING, POLYGON, multi-types and collections; column SRID restrictions,
  geographic/cartesian SRS, WKT/WKB/GeoJSON, spatial predicates, measurements, transformations,
  validation, set operations and RTREE indexes. Function and SRS combinations have restrictions.
- JSON binary storage, JSONPath, extraction, construction, modification, aggregation, JSON_TABLE,
  JSON Schema validation/reporting, storage size/free, conditional partial updates, functional and
  multi-valued indexes. Duplicate object keys are normalized; JSON is not a lossless textual archive.
  NDB JSON support has separate limits (including three JSON columns per table).
- XML text, EXTRACTVALUE and UPDATEXML; no dedicated XML type or native XSD validation.
  No MariaDB Dynamic Columns equivalent or native vector indexing in 8.4.
- FULLTEXT natural language/boolean/query expansion, relevance, stopwords, token limits, ngram
  and optional MeCab parser; regular expressions are separate from indexed or semantic search.
- Discovery: ST_GEOMETRY_COLUMNS, ST_SPATIAL_REFERENCE_SYSTEMS, ST_UNITS_OF_MEASURE, COLUMNS,
  CHECK_CONSTRAINTS, STATISTICS, INNODB_FT_CONFIG, PLUGINS and SHOW CREATE TABLE.

## Security, namespaces and descriptive metadata

- Database/schema namespace, qualified names, identifier case rules, SQL mode, session timezone,
  character sets and collations (including utf8mb4_0900 variants).
- Host-qualified accounts, nested roles, multiple active/default/mandatory roles, global/schema/table/
  column/routine privileges, delegation, static/dynamic privileges and configurable partial revokes.
  DEFINER/INVOKER, account locking and resource limits; no general native row-level policy facility.
- Authentication plugins, caching_sha2_password default, mysql_native_password disabled by default
  in 8.4; password expiry/history, secondary passwords, multifactor authentication, TLS.
  Encryption/keyring, enterprise audit/firewall/masking depend on edition and installation.
- Transactional InnoDB data dictionary since 8.0, restricted internal tables, serialized dictionary
  information (SDI), atomic DDL distinct from user-rollback-capable DDL.
- Comments on tables, columns, indexes, partitions, routines and events; account JSON attributes.
- Discovery: SCHEMATA, USER/SCHEMA/TABLE/COLUMN_PRIVILEGES, APPLICABLE_ROLES, ENABLED_ROLES,
  USER_ATTRIBUTES, mysql.global_grants/role_edges/default_roles, SHOW GRANTS/CREATE USER,
  CURRENT_ROLE(), CHARACTER_SETS and COLLATIONS. Visibility is not proof of existence or absence.

## SQL execution and transactions

- Projection, predicates, subqueries, joins (no FULL OUTER JOIN), grouping/HAVING/ROLLUP,
  UNION/INTERSECT/EXCEPT (latter two since 8.0.31), CTEs, windows, LATERAL derived tables,
  LIMIT/OFFSET, JSON_TABLE. No general CUBE/GROUPING SETS or FETCH FIRST syntax.
- INSERT (single/multiple/select), UPDATE/DELETE including multitable, IGNORE, ON DUPLICATE KEY UPDATE,
  REPLACE, LOAD DATA/XML; no general MERGE or DML RETURNING. REPLACE differs from UPDATE.
- BEGIN/START, COMMIT/ROLLBACK, autocommit, savepoints (engine-dependent), read-only/read-write,
  consistent snapshot, chaining, XA, implicit commits. Mixed engines can weaken atomicity.
- InnoDB four isolation levels, REPEATABLE READ default, MVCC, record/gap/next-key/intention locks,
  metadata/table/advisory locks, deadlocks, timeouts, NOWAIT/SKIP LOCKED. NDB READ COMMITTED only.
- PREPARE/EXECUTE/DEALLOCATE, positional bound values, LAST_INSERT_ID (first generated identity
  for multirow insert), ROW_COUNT, CLIENT_FOUND_ROWS, SQLSTATE/native errors, diagnostics, warnings,
  multiple results. Distinguish matched and affected rows and connection-specific state.
- CREATE/ALTER/DROP/RENAME/TRUNCATE, LIKE, AS SELECT, COPY/INPLACE/INSTANT algorithms and lock options;
  conditional creation/replacement varies by object. Atomic DDL is not ordinary rollback-capable DDL.
- Discovery: ENGINES, INNODB_TRX, performance_schema.data_locks/data_lock_waits/metadata_locks,
  events_transactions_current, SHOW ENGINE INNODB STATUS, SHOW VARIABLES/STATUS.

## Optimization and diagnostics

- EXPLAIN (including JSON/TREE), EXPLAIN ANALYZE executes the supported statement; optimizer trace,
  persistent statistics, histograms, hints, Performance Schema, sys schema, slow/general/error logs.
  Query cache removed in 8.0. Operational observations are not structural definitions.

## Replication, availability and change capture

- Binary log (enabled by default), row/statement/mixed formats, row images, transaction compression,
  encryption, GTID, asynchronous/semi-synchronous replication, multi-source and parallel apply.
  MySQL and MariaDB GTID formats are not interchangeable.
- Group Replication (single/multi-primary), InnoDB Cluster/ClusterSet and Router are distinct
  deployment/tooling capabilities; NDB Cluster is distributed storage, not equivalent to replication.
- CDC via binary-log consumption is distinct from application audit and temporal history.
- Discovery: performance_schema replication tables, SHOW REPLICA STATUS and SHOW BINARY LOGS.

## Administration, resources and recovery

- Logical dumps/imports (mysqldump, MySQL Shell), physical backup tools including Enterprise Backup,
  Clone plugin (InnoDB data, not a complete server backup), redo/undo recovery, point-in-time recovery,
  LOCK INSTANCE FOR BACKUP. Replication alone is not a backup.
- Global/session variables, SET PERSIST/PERSIST_ONLY, resource groups, account limits, connection
  management, plugin/component lifecycle, ANALYZE/CHECK/OPTIMIZE/REPAIR subject to engine.
- Classic protocol and X Protocol; Document Store/X DevAPI are distinct from SQL execution.
- Discovery: performance_schema, sys, OPTIMIZER_TRACE, COLUMN_STATISTICS, RESOURCE_GROUPS,
  clone_status and server variables/status. Inventory does not imply ARP administration tooling.

## Consolidation backlog

Verify exact version boundaries, editions, NDB and specialized engine restrictions, XML and vector
capabilities outside 8.4, spatial semantics, catalog visibility, authentication and commercial components,
replication/backup limitations and cross-engine equivalents against pinned primary references at A6.
No experimental qualification, current ARP coverage or MVP selection is asserted. Preserve recognition,
discovery, utilization and generation as separate dimensions; no executable contract changes are implied.
