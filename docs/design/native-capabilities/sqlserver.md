# SQL Server native capability inventory

Status: preliminary documentary baseline, non-normative. SQL Server 2025 (17.x) is the reference,
not a minimum supported version or runtime qualification. See [sources](sources.md).
Distinguish installed SQL Server from Azure SQL Database, Managed Instance, Synapse and Fabric;
Windows, Linux, editions, optional components, cumulative updates and compatibility levels matter.

## Types and column semantics

- TINYINT (unsigned 8 bits), SMALLINT/INT/BIGINT (signed), DECIMAL/NUMERIC (precision up to 38),
  MONEY/SMALLMONEY, REAL/FLOAT and BIT (not a general SQL Boolean type).
- CHAR/VARCHAR, NCHAR/NVARCHAR, BINARY/VARBINARY and MAX variants; legacy TEXT/NTEXT/IMAGE
  deprecated. UTF-8 collations (2019+); VARCHAR lengths in bytes, NVARCHAR in byte-pairs.
- DATE, TIME, DATETIME, SMALLDATETIME, DATETIME2, DATETIMEOFFSET (offset, not zone identity);
  no general INTERVAL type. UNIQUEIDENTIFIER, ROWVERSION (TIMESTAMP synonym, not a date).
- XML, GEOMETRY, GEOGRAPHY, HIERARCHYID, SQL_VARIANT, JSON and VECTOR (2025 feature gates below).
  Alias types, CLR user-defined types and table types; no general native enum, array or range type.
- IDENTITY seed/increment, IDENTITY_INSERT, DBCC CHECKIDENT; no automatic uniqueness or gaplessness.
  SCOPE_IDENTITY, @@IDENTITY, IDENT_CURRENT differ in scope; OUTPUT supports multirow retrieval.
- Independent sequences (2012+), NEXT VALUE FOR, bounds, cache, cycle, restart and range allocation;
  consumed sequence values need not be recovered on rollback.
- Computed columns, virtual or PERSISTED; indexing depends on determinism, precision, type and SET options.
  Named DEFAULT constraints, expressions and sequences; no general automatic ON UPDATE column clause.
- ROWGUIDCOL is not a uniqueness or generation guarantee. ROWVERSION supports optimistic concurrency,
  changes on updates including no-op updates, and is not an audit timestamp or durable business identifier.
- SPARSE, XML COLUMN_SET, FILESTREAM, COLLATE, HIDDEN system-managed columns, GENERATED ALWAYS
  temporal/ledger columns, MASKED, ENCRYPTED WITH, NOT FOR REPLICATION.
- Discovery: sys.columns/types/identity_columns/computed_columns/default_constraints/sequences,
  sys.table_types, sys.assembly_types, sys.xml_schema_collections, COLUMNPROPERTY, TYPEPROPERTY.

## Integrity, relationships and indexes

- PRIMARY KEY, UNIQUE, CHECK, NOT NULL, FOREIGN KEY; named and composite constraints. CHECK UNKNOWN
  passes; nullable foreign keys follow MATCH SIMPLE-like semantics. No general deferrable or exclusion constraints.
- FK references eligible unique keys/indexes; NO ACTION, CASCADE, SET NULL/DEFAULT; multiple cascade paths
  and cycles restricted. Referencing columns are not automatically indexed.
- Unique indexes treat NULL as a key value; filtered unique indexes can enforce uniqueness only on non-NULL rows.
- Disabled versus untrusted constraints, WITH NOCHECK and WITH CHECK CHECK; replication exemptions.
  Distinguish declaration, enforcement and validation of existing data.
- Clustered/nonclustered rowstore, heap, unique, composite, ASC/DESC, INCLUDE, filtered indexes;
  computed-column indexing instead of general expression indexes. Disabled is not equivalent to invisible.
- Clustered/nonclustered columnstore, ordered columnstore (version-dependent), memory-optimized hash/range,
  XML primary/secondary/selective, spatial, full-text, JSON and vector indexes (feature gates below).
- Fill factor, compression, IGNORE_DUP_KEY, online/resumable maintenance and partition alignment;
  options and limits depend on index type, edition and version. IGNORE_DUP_KEY is not an upsert.
- Discovery: sys.key_constraints/check_constraints/foreign_keys/foreign_key_columns/indexes/index_columns,
  sys.hash_indexes/xml_indexes/spatial_indexes/fulltext_indexes/stats/data_spaces and columnstore DMVs.

## Tables and storage

- Permanent, heap, clustered rowstore/columnstore, memory-optimized, temporary (# local, ## global),
  table variables, external, partitioned, temporal, graph, ledger and FileTable. These categories overlap.
- Data/log files, PRIMARY and additional filegroups, file growth, read-only/default groups, separate
  index/LOB/partition placement; FILESTREAM and MEMORY_OPTIMIZED_DATA groups are specialized.
- In-Memory OLTP (2014+), SCHEMA_AND_DATA/SCHEMA_ONLY, optimistic concurrency, hash and ordered indexes,
  native compilation; constraints, data types, durability and DDL have version-specific restrictions.
- In-row, row-overflow and LOB storage; MAX values and partial .WRITE updates. FILESTREAM transactional
  file storage and FileTable directory semantics require compatible Windows deployment/configuration.
- Table variables are not necessarily memory-resident; deferred compilation (2019+, compatibility 150).
  Table types and READONLY table-valued parameters; client binding support is separate.
- External tables, PolyBase, external data sources/file formats/scoped credentials, linked servers,
  OPENQUERY/OPENROWSET/OPENDATASOURCE; connector, platform and edition dependencies.
- NONE/ROW/PAGE/COLUMNSTORE/COLUMNSTORE_ARCHIVE compression and XML compression (2022+);
  COMPRESS/DECOMPRESS functions are distinct from physical compression.
- Typical limits: 8 KiB pages, 1,024 ordinary columns, 128-character identifiers, 2,100 routine parameters;
  wide sparse tables, LOBs and index key limits have separate rules. Verify edition capacity limits.
- Discovery: sys.tables/objects/schemas/indexes/partitions/allocation_units/database_files/filegroups,
  sys.external_tables/external_data_sources/external_file_formats/filetables/table_types and storage/OLTP DMVs.

## Partitioning

- Horizontal single-column RANGE LEFT/RIGHT, independent reusable partition functions and schemes;
  schemes map partitions to filegroups. Persisted computed columns may be partition keys.
- N boundaries produce N+1 partitions; NULL normally maps leftmost, except explicit NULL boundary with
  RANGE RIGHT. No direct LIST/HASH/KEY, multicolumn or subpartitioning; no independently named child tables.
- Automatic row routing, partition elimination at compile/runtime, $PARTITION function; partition numbers
  may change after structural operations. Partitioning is not sharding.
- Aligned/nonaligned indexes; unique partitioned indexes require their partition column in the key.
  Nonpartitioned unique indexes can enforce global uniqueness independently of table partition keys.
- ALTER PARTITION FUNCTION SPLIT/MERGE affects dependent objects; NEXT USED per scheme; data movement,
  locking and columnstore restrictions. SWITCH requires compatible structures, empty destination and
  storage/constraint compatibility. TRUNCATE selected partitions (2016+) requires aligned indexes.
- Per-partition maintenance, compression, incremental statistics and lock escalation; up to 15,000
  partitions. Sliding-window retention requires explicit orchestration.
- Partitioned UNION ALL views are a separate mechanism, including distributed variants under restrictions.
- Discovery: sys.partition_functions/partition_parameters/partition_range_values/partition_schemes,
  sys.destination_data_spaces, sys.index_columns.partition_ordinal, sys.partitions, sys.dm_db_partition_stats.

## Views and programmable objects

- Views, conditional updatability, CHECK OPTION, SCHEMABINDING, VIEW_METADATA and ENCRYPTION;
  CREATE OR ALTER for eligible modules (2016 SP1+). Encrypted definitions may be unavailable to discovery.
- Indexed views: unique clustered index first, synchronous maintenance, deterministic/schema-bound definition,
  restricted aggregates/joins and SET options; optimizer substitution and NOEXPAND depend on edition.
- T-SQL/CLR/native-compiled procedures, temporary procedures, input/output/default/named parameters,
  table-valued parameters, integer return status and multiple result sets; no signature overloading or packages.
- Scalar, inline and multistatement table-valued functions; CLR functions and aggregates. T-SQL functions
  restrict side effects, dynamic SQL, transaction control, temporary tables and error handling.
- Statement-level DML AFTER/INSTEAD OF triggers, inserted/deleted row sets, multiple events, first/last order,
  recursion and replication options; no BEFORE or row-level DML triggers. DDL and LOGON triggers, EVENTDATA.
- Synonyms, dynamic SQL via EXEC/sp_executesql, QUOTENAME for identifiers; procedural variables, cursors,
  control flow, TRY/CATCH and THROW. CLR, external languages and ML services depend on installed components.
- SQL Server Agent jobs/schedules/alerts (not Express); Service Broker transactional queues, services,
  contracts, conversations, routes and activation. Edition/platform/configuration gates apply.
- Discovery: sys.objects/views/procedures/sql_modules/parameters/triggers/trigger_events/server_triggers,
  sys.synonyms/sql_expression_dependencies/assemblies/assembly_modules/external_languages/service_queues,
  msdb jobs, OBJECT_DEFINITION and dependency DMFs. Dynamic references may not be discoverable.
- sp_describe_first_result_set, sys.dm_exec_describe_first_result_set[_for_object],
  sp_describe_undeclared_parameters and WITH RESULT SETS; static inference can fail or be incomplete.

## Temporal capabilities

- System-versioned tables (2016+), current/history pair, DATETIME2 GENERATED ALWAYS ROW START/END,
  PERIOD FOR SYSTEM_TIME, optional HIDDEN columns; automatic history on update/delete.
- UTC transaction-start timestamps, half-open periods; zero-duration versions excluded from temporal
  queries but may exist in history. FOR SYSTEM_TIME AS OF, FROM TO, BETWEEN AND, CONTAINED IN, ALL.
- History table creation/reuse, independent indexes/partitioning/compression, consistency checks,
  suspend/resume versioning; history constraints and direct modifications restricted while enabled.
- History retention (2017+), asynchronous cleanup, partition switching under conditions; no general
  native application-time period, WITHOUT OVERLAPS, temporal FK or FOR PORTION OF DML.
- Bitemporal design combines system versioning with application-defined validity and additional integrity.
- Ledger (2022+): updatable and append-only, transaction/sequence metadata, ledger views, chained hashes,
  digests and verification procedures; external trusted digest storage matters. Not absolute immutability.
  Ledger cannot simply be disabled; historical deletion, types and structural operations are restricted.
- GETDATE/SYSDATETIME/SYSUTCDATETIME, DATETIMEOFFSET, AT TIME ZONE (Windows identifiers),
  DATEADD/DATEDIFF, DATETRUNC/DATE_BUCKET (2022+); distinguish clock semantics from validity.
- Discovery: sys.tables temporal/ledger/history/retention properties, sys.periods, sys.columns,
  sys.database_ledger_transactions/database_ledger_blocks, sys.time_zone_info.

## Spatial and semistructured capabilities

- GEOMETRY (planar), GEOGRAPHY (ellipsoidal), SRIDs, WKT/WKB, spatial predicates, distances, areas,
  buffers and tessellation indexes; no general native coordinate transformation equivalent to PostGIS.
- XML typed/untyped, XML schema collections, XQuery subset, query/value/exist/nodes/modify,
  FOR XML, XML indexes and selective paths; XML compression (2022+).
- JSON textual functions (2016+, OPENJSON requires compatibility 130), ISJSON, JSON_VALUE/QUERY/MODIFY,
  OPENJSON, FOR JSON, constructors and path predicates; computed-column indexes.
- Native binary JSON and specialized JSON indexing in the 2025 feature family; verify exact GA/preview,
  CU, compatibility and configuration independently. Do not assume duplicate-key normalization, scalar
  root support or representation preservation across engines; no general native JSON Schema validator.
- VECTOR and exact distance operations in 2025; dimension/precision limits, approximate indexing,
  VECTOR_SEARCH, FLOAT16 and preview gates require pinned release verification. Embedding generation
  and storage/search are separate capabilities.
- Full-text catalogs/indexes, CONTAINS/FREETEXT and tabular ranking variants, languages, stoplists,
  thesaurus, proximity and document filters; installation and index population matter.
- LIKE/PATINDEX, regular expressions and fuzzy string functions in recent releases; verify CU status.
- HIERARCHYID tree paths and traversal methods, not automatic parent integrity or uniqueness.
  Graph NODE/EDGE (2017+), MATCH, edge constraints and SHORTEST_PATH (2019+); no general Cypher/RDF API.
- Discovery: sys.types/columns/spatial_reference_systems/spatial_indexes/spatial_index_tessellations,
  sys.xml_schema_collections/xml_indexes/selective_xml_index_paths/fulltext_catalogs/fulltext_indexes,
  sys.fulltext_index_columns/fulltext_languages/fulltext_stoplists/edge_constraints; version-gated JSON/vector metadata.

## Security and descriptive metadata

- Server logins and database users, contained users, Windows/Kerberos, SQL authentication and Entra
  integration subject to deployment. Server/database roles, application roles, schema/object/column permissions.
- GRANT/DENY/REVOKE, delegation, EXECUTE AS, ownership chains and signed modules; effective permissions
  differ from explicit catalog entries, including column-level exceptions to DENY precedence.
- Row-Level Security (2016+), FILTER/BLOCK predicates and security policies; SESSION_CONTEXT can support
  tenant isolation only with trusted context assignment and connection lifecycle controls.
- Dynamic Data Masking (not encryption), granular UNMASK (2022+), TLS, TDE, backup encryption,
  Always Encrypted and secure enclaves (client/configuration dependent), certificates and key management.
- SQL Server Audit, Extended Events, DDL/LOGON triggers, CDC, Change Tracking and ledger have distinct purposes.
- Extended properties (including MS_Description convention), sensitivity classifications; descriptive metadata
  does not enforce access. Server/database/column/expression collations, case/accent/width/kana sensitivity,
  supplementary characters and UTF-8; comparison semantics affect uniqueness and migration.
- Discovery: sys.server_principals/database_principals/server_role_members/database_role_members,
  sys.server_permissions/database_permissions/security_policies/security_predicates/masked_columns,
  sys.column_master_keys/column_encryption_keys, sys.dm_database_encryption_keys, audit catalogs,
  sys.extended_properties/sensitivity_classifications, HAS_PERMS_BY_NAME, fn_my_permissions, fn_helpcollations.

## Transactions and SQL operations

- Joins including FULL OUTER and CROSS/OUTER APPLY, set operations, recursive CTEs, window functions,
  GROUPING SETS/ROLLUP/CUBE, PIVOT/UNPIVOT, TABLESAMPLE, TOP and OFFSET/FETCH (2012+).
- INSERT/UPDATE FROM/DELETE with joins, MERGE, SELECT INTO, INSERT EXEC, BULK INSERT, BCP and TVPs;
  no direct ON CONFLICT/ON DUPLICATE KEY UPDATE/REPLACE. MERGE requires concurrency qualification.
- OUTPUT INSERTED/DELETED and OUTPUT INTO, generated values, $action for MERGE; unordered results,
  trigger restrictions and possible output before rollback. Output does not prove commit.
- Autocommit, implicit/explicit transactions, SAVE TRANSACTION (no RELEASE), nested BEGIN/COMMIT counters,
  outermost commit, full rollback semantics; no independent nested transactions. MSDTC where supported.
- READ UNCOMMITTED/COMMITTED, REPEATABLE READ, SERIALIZABLE, SNAPSHOT; RCSI is statement-level versioning,
  SNAPSHOT transaction-level, neither a general substitute for serializability. Database options gate availability.
- Shared/exclusive/update/intent/key-range/schema locks, escalation, UPDLOCK/HOLDLOCK/NOWAIT/READPAST,
  lock timeouts, deadlock priority, sp_getapplock/sp_releaseapplock (session or transaction ownership).
  READPAST is not exact SKIP LOCKED; NOLOCK does not eliminate all locks.
- Optimistic ROWVERSION checks, TRY/CATCH, THROW, XACT_ABORT, XACT_STATE and @@TRANCOUNT;
  uncommittable transactions require full rollback. Preserve native errors (2601/2627, 547, 515,
  1205, 1222, 3960, 2628/8152) and distinguish retryable failures from integrity violations.
- Session SET options, SESSION_CONTEXT/CONTEXT_INFO, prepared statements, multiple results, cursors,
  MARS and parameter binding; verify sqlsrv/pdo_sqlsrv support separately, including TVPs and encryption.
- Discovery: sys.dm_exec_sessions/connections/requests, sys.dm_tran_locks/active_transactions,
  sys.dm_tran_session_transactions/database_transactions, sys.databases, DBCC USEROPTIONS.

## Optimization, administration and recovery

- Cost-based optimizer, estimated/actual XML plans, STATISTICS IO/TIME, cache, parallel/batch execution,
  adaptive processing, scalar UDF inlining, parameter-sensitive plans and optional-parameter optimization
  (version/compatibility dependent); hints, plan guides and Query Store plan forcing/hints.
- Automatic/manual/filtered/incremental statistics, sampling/FULLSCAN, first-column histograms and density;
  Query Store (2016+) history, waits and retention. Actual execution diagnostics may execute DML.
- Index rebuild/reorganize, online/resumable operations, low-priority waits, compression, DBCC CHECKDB,
  CHECKTABLE and file maintenance; Resource Governor, tempdb, accelerated recovery and optimized locking
  depend on edition/version/configuration. No general VACUUM equivalent required for conventional storage.
- SIMPLE/FULL/BULK_LOGGED recovery, full/differential/log/file/filegroup/partial backups, COPY_ONLY,
  compression/encryption/checksums, external storage, point-in-time and piecemeal restore under conditions.
  Database snapshots and BACPAC exports are not substitutes for tested backups.
- Always On availability groups (including Basic/distributed variants), failover cluster instances,
  log shipping, legacy mirroring; synchronous/asynchronous replicas and failover depend on topology.
- Snapshot/transactional/merge/peer-to-peer replication; CDC and Change Tracking retention and consumers,
  CDC commonly requires Agent on installed SQL Server. Replication is not backup or functional audit.
- Linked servers and distributed queries; no general transparent native sharding of conventional tables.
- Monitoring: Extended Events, error logs, wait statistics, deadlock graphs, Query Store, DMVs,
  sys.dm_exec_query_stats/query_plan, sys.dm_db_index_usage_stats/index_physical_stats/stats_properties,
  sys.dm_os_wait_stats, sys.dm_io_virtual_file_stats, sys.availability_groups, sys.dm_hadr_database_replica_states,
  msdb backup/restore history, cdc.change_tables and sys.change_tracking_tables.

## Consolidation backlog

- Pin primary references and exact version/CU, edition, platform, compatibility and component requirements;
  particularly JSON/vector/regex preview versus GA, edition limits, CLR, Agent, Broker and external access.
- Discover product identity with SERVERPROPERTY (ProductVersion, ProductLevel, ProductUpdateLevel,
  Edition, EngineEdition), sys.databases compatibility_level, sys.configurations and scoped configurations.
  Metadata visibility depends on permissions; absent catalog rows do not prove feature absence.
- Verify index limits, temporal/ledger restrictions, partition SWITCH and columnstore interactions,
  result metadata, concurrency behavior and PHP driver capabilities independently.
- Contrast semantic equivalence and loss at A6; no experimental qualification, contract amendment or MVP
  selection is asserted. Recognition, discovery, utilization and generation remain independent dimensions.
