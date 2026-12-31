# PostgreSQL native capability inventory

Status: preliminary documentary baseline, non-normative. PostgreSQL 18 is the reference,
not a minimum supported version or runtime qualification. See [sources](sources.md).
Later major releases and extension versions require independent verification; no PostgreSQL 19
release status or feature claim is asserted here. Distinguish core, build options, bundled extensions,
third-party extensions, managed services and client capabilities.

## Types and column semantics

- SMALLINT, INTEGER, BIGINT (signed 16/32/64 bits), NUMERIC (including negative scale from 15),
  REAL, DOUBLE PRECISION, MONEY, BOOLEAN, BIT/VARBIT; no unsigned integer counterparts.
- CHAR, VARCHAR, TEXT, BYTEA; DATE, TIME, TIMETZ, TIMESTAMP, TIMESTAMPTZ, INTERVAL;
  UUID, INET, CIDR, MACADDR/MACADDR8, geometric types, JSON/JSONB, XML, TSVECTOR/TSQUERY,
  OID/reg* and PG_LSN. Distinguish pseudo-types from storable types.
- Arrays, composite types, enums, domains, ranges and multiranges; user-defined types and casts.
  CITEXT, HSTORE, PostGIS and pgvector are extension-dependent.
- Literal/expression defaults, identity ALWAYS/BY DEFAULT, SERIAL shorthand and independent
  sequences with ownership, increment, bounds, cache and cycle. Sequence consumption is not rolled back.
- Stored generated columns (12+), virtual generated columns (18+, default; additional restrictions
  on user-defined functions/types); no general invisible-column or automatic ON UPDATE clause.
- Per-column collation, storage and compression (TOAST, pglz/lz4 subject to build).
- Discovery: pg_attribute (attidentity, attgenerated, attisdropped, attcompression), pg_type,
  pg_attrdef, pg_sequence, pg_depend, pg_get_expr, information_schema.columns/domains/element_types.

## Integrity, relationships and indexes

- PRIMARY KEY, UNIQUE, NOT NULL, CHECK, FOREIGN KEY and EXCLUDE. Deferral for eligible primary,
  unique, foreign and exclusion constraints; not general CHECK/NOT NULL deferral.
- Named NOT NULL catalog representation and NOT ENFORCED CHECK/FK in 18; NOT VALID and VALIDATE
  support varies by constraint and operation. Distinguish enforcement, validation and inheritance.
- FK MATCH SIMPLE/FULL, referential actions, eligible unique referenced keys; no automatic index
  on referencing columns. MATCH PARTIAL is not implemented.
- NULLS NOT DISTINCT (15+), partial unique indexes; WITHOUT OVERLAPS and PERIOD (18+),
  GiST operator classes and potentially btree_gist for scalar equality.
- B-tree, hash, GiST, SP-GiST, GIN, BRIN; bloom extension and custom access methods/operator classes.
  Expression, partial, composite, INCLUDE, ordering/null ordering, concurrent creation/reindex.
  No general invisible index; CLUSTER is a physical reordering, not persistent clustered identity.
- Discovery: pg_constraint (including conenforced/conperiod in 18), pg_index, pg_class, pg_am,
  pg_opclass, pg_opfamily, pg_amop, pg_amproc, pg_indexes, pg_get_indexdef, pg_get_constraintdef.

## Tables and storage

- Permanent, temporary (ON COMMIT PRESERVE/DELETE/DROP), unlogged, foreign, inherited, typed,
  partitioned tables and materialized views. Unlogged data is not crash-safe or physically replicated.
- Heap is the default table access method; custom methods may be installed. Columnar storage is not
  assumed. Tablespaces, fillfactor, autovacuum and parallel-worker settings are object-dependent.
- Multiple inheritance and ONLY; inherited columns and eligible CHECK/NOT NULL constraints do not
  imply inherited uniqueness, foreign keys, indexes or identity semantics.
- TOAST storage PLAIN/MAIN/EXTERNAL/EXTENDED; large objects have independent OIDs, ACL and lifecycle.
  Typical reference limits: 1 GB field, 4 TB large object, 32 TB relation at 8 KiB blocks,
  1600 table columns, 1664 result columns, 32 index keys by default, 63-byte identifiers.
- FDW, foreign servers, user mappings, IMPORT FOREIGN SCHEMA; postgres_fdw/file_fdw bundled,
  other wrappers external. Pushdown, write and transaction support depend on wrapper.
- Discovery: pg_class, pg_namespace, pg_am, pg_tablespace, pg_inherits, pg_foreign_table,
  pg_foreign_server, pg_foreign_data_wrapper, pg_user_mapping, pg_largeobject_metadata,
  pg_relation_size and pg_total_relation_size.

## Partitioning

- Declarative RANGE/LIST/HASH, expression keys, multicolumn range/hash, default range/list,
  multilevel partitioning; no native automatic interval or SYSTEM_TIME partitioning.
- Root has no row storage; leaves are independent relations with local indexes and settings.
  CREATE PARTITION OF, ATTACH, DETACH (including CONCURRENTLY/FINALIZE with restrictions),
  DROP/TRUNCATE; split/merge/exchange require combinations of operations.
- Unique/primary keys must include partition keys and cannot use expression partition keys;
  exclusion constraints require equality on partition keys. No global physical indexes.
  Foreign keys supported subject to object restrictions; concurrent index creation on root unsupported.
- Automatic routing and row movement on update; direct leaf access, default partition or error
  for unmatched rows. BEFORE INSERT triggers cannot change the destination partition.
- Plan/execution pruning distinct from inheritance constraint exclusion; pruning need not use indexes.
- Discovery: pg_partitioned_table, pg_inherits, pg_class.relispartition/relpartbound,
  pg_get_partkeydef, pg_get_partition_constraintdef, pg_partition_tree/root/ancestors.

## Views and programmable objects

- Ordinary, temporary, recursive and automatically updatable views; LOCAL/CASCADED CHECK OPTION,
  security_barrier and security_invoker (15+); INSTEAD OF row triggers and rewrite rules.
- Materialized views persist results, support indexes, tablespace/access method and WITH NO DATA;
  REFRESH (including CONCURRENTLY with populated view and suitable unique index). No core automatic
  incremental refresh or ordinary direct DML.
- Functions and procedures (11+): overloads by input signature, named/default/variadic arguments,
  IN/OUT/INOUT subject to routine kind, scalar/composite/set/table/refcursor results, dynamic SQL,
  cursors, exceptions and DO blocks. No native package or autonomous transaction facility.
- SQL, PL/pgSQL, C/internal; bundled PL/Perl, PL/Python, PL/Tcl and external languages depend on
  installation and trusted/untrusted status. Volatility, strictness, leakproof, parallel safety,
  cost/rows, support functions, security invoker/definer and configuration settings.
- Functions cannot control transactions; procedures/DO can under eligible CALL/DO contexts,
  with restrictions for SECURITY DEFINER, SET clauses and exception subtransactions.
- BEFORE/AFTER/INSTEAD OF, row/statement triggers, INSERT/UPDATE/DELETE/TRUNCATE (statement only),
  UPDATE OF, WHEN, transition tables, deferred constraint triggers, alphabetical ordering,
  enable/disable and replication firing modes. Partition/foreign-table restrictions apply.
- Event triggers for DDL start/end, sql_drop, table_rewrite and login (17+); privileged creation.
  Rewrite rules are distinct from triggers. Custom aggregates, operators, casts and transforms.
- No core SQL event scheduler; pg_cron/pgAgent external. LISTEN/NOTIFY is not a durable queue.
- Discovery: pg_proc/prokind, pg_language, pg_aggregate, pg_operator, pg_cast, pg_trigger,
  pg_event_trigger, pg_rewrite, pg_views, pg_matviews, pg_depend, pg_get_functiondef,
  pg_get_viewdef, pg_get_triggerdef, pg_get_ruledef and information_schema routines/parameters.

## Temporal capabilities

- DATE/TIME/TIMESTAMP variants, INTERVAL, infinity where supported; TIMESTAMPTZ preserves an
  instant, not the original zone identifier. Range/multirange types support open/closed/unbounded
  bounds, overlap, containment, adjacency, union/intersection/difference and range aggregation.
- WITHOUT OVERLAPS and PERIOD foreign keys (18+) enforce non-overlap and complete referenced
  coverage, potentially across multiple rows. Scalar equality may require btree_gist.
- No core system-versioned tables, FOR SYSTEM_TIME, FOR PORTION OF DML or declarative bitemporality.
  History tables/triggers/extensions can implement additional semantics; MVCC/WAL/PITR are not
  equivalent to queryable functional history.
- Transaction, statement and wall-clock timestamps differ; none inherently gives commit time.
  AT TIME ZONE, date_trunc, date_bin, age, generate_series; calendar days can differ from 24 hours.
- Discovery: pg_type, pg_range, pg_constraint.conperiod, pg_get_constraintdef, pg_timezone_names,
  pg_timezone_abbrevs. History semantics cannot be inferred merely from column names or triggers.

## Spatial and semistructured capabilities

- Core planar point, line, lseg, box, path, polygon, circle; not a full GIS/SRID model.
  External PostGIS provides geometry/geography, SRIDs, transformations, geodetic operations,
  spatial indexes, WKT/WKB/GeoJSON and optional raster/topology components.
- JSON preserves input text/order/duplicate keys; JSONB normalizes representation (last duplicate
  key wins), supports containment, comparison, subscripting and GIN jsonb_ops/jsonb_path_ops.
  Expression/partial indexes; logical property updates do not imply physical partial writes.
- SQL/JSON paths, constructors, extraction, aggregation, JSON_EXISTS/QUERY/VALUE and JSON_TABLE
  (17+); JSON Schema validation requires additional mechanisms.
- XML (libxml build), documents/fragments, XPath 1.0, XMLTABLE, XML constructors/serialization;
  no general native XSD validation or full XQuery. HSTORE bundled extension: flat text key/value.
- TSVECTOR/TSQUERY, parsers, dictionaries, stemming, stop words, phrase/prefix search, ranking,
  highlighting, GIN/GiST; pg_trgm, unaccent and fuzzystrmatch are bundled extensions.
- External pgvector: dense/half/sparse/binary representations, distance operators, exact search,
  approximate HNSW/IVFFlat; metrics and dimensional limits depend on type and extension version.
  Vector storage does not generate embeddings.
- Discovery: pg_type, pg_extension, pg_available_extensions/versions, pg_depend, pg_opclass,
  pg_ts_config/dict/parser/template; PostGIS geometry_columns, geography_columns, spatial_ref_sys.

## Security and descriptive metadata

- Unified roles with LOGIN, SUPERUSER, CREATEDB, CREATEROLE, REPLICATION, BYPASSRLS, limits and
  password expiry; membership ADMIN/INHERIT/SET options (16+). Ownership, object/column ACL,
  grant options, default privileges for future objects; MAINTAIN and parameter privileges.
- RLS policies per role/command, permissive OR/restrictive AND, USING/WITH CHECK, default deny;
  owner normally bypasses unless FORCE, superusers/BYPASSRLS bypass, TRUNCATE and integrity checks
  are not generally filtered. Verify effective connection privileges, not merely policy presence.
- Schema USAGE/CREATE and search_path; database/schema/row/instance isolation are distinct.
  SECURITY DEFINER routines require safe name resolution and privilege configuration.
- pg_hba authentication: SCRAM, deprecated MD5, password, peer/ident, certificates, GSS/SSPI,
  LDAP/RADIUS/PAM/BSD and OAuth (18+) subject to platform/build/configuration; trust/reject.
- TLS, certificate verification, pgcrypto extension, external storage encryption; no core general TDE.
  Views or extensions for masking; security labels require providers (e.g. sepgsql).
- Connection/statement/error/slow-query logging, statistics, external pgaudit; functional audit
  requires separate semantics. COMMENT on objects, shared comments, security labels, dependencies.
- Database/client encodings; database/column/expression collations, libc/ICU/builtin providers,
  nondeterministic collations and version tracking; effects on comparison and uniqueness.
- Discovery: pg_roles, pg_auth_members, pg_database, pg_namespace, pg_class, pg_attribute,
  pg_policy/pg_policies, pg_default_acl, pg_parameter_acl, pg_description/pg_shdescription,
  pg_seclabel, pg_collation, pg_hba_file_rules, has_*_privilege, pg_has_role, row_security_active.

## Transactions and SQL operations

- Full outer joins, lateral, set operations, recursive and modifying CTEs, SEARCH/CYCLE,
  materialization controls, windows, FILTER, ordered-set aggregates, GROUPING SETS/ROLLUP/CUBE,
  DISTINCT ON, TABLESAMPLE, LIMIT/OFFSET and FETCH WITH TIES.
- Multirow INSERT, UPDATE FROM, DELETE USING, RETURNING (OLD/NEW explicit in 18), ON CONFLICT,
  MERGE (15+, RETURNING 17+), TRUNCATE; MERGE and UPSERT differ in concurrency guarantees.
- BEGIN/COMMIT/ROLLBACK, savepoints, chaining, read-only and eligible deferrable transactions;
  subtransactions not independent nested transactions. MVCC, READ COMMITTED default,
  READ UNCOMMITTED maps to READ COMMITTED, REPEATABLE READ snapshot, SERIALIZABLE SSI.
- Table/row/page/predicate/object locks; FOR UPDATE/NO KEY UPDATE/SHARE/KEY SHARE, NOWAIT,
  SKIP LOCKED; cooperative advisory locks shared/exclusive, session/transaction scoped.
- SQLSTATE diagnostics, serialization/deadlock retries require transaction-level reasoning;
  errors in explicit transactions normally require rollback or rollback to savepoint.
- PREPARE TRANSACTION/COMMIT PREPARED/ROLLBACK PREPARED (2PC, configuration and external
  coordination); no automatic distributed atomicity across arbitrary FDWs/connections.
- Most DDL transactional; CREATE/DROP DATABASE, CREATE TABLESPACE, concurrent index creation
  and VACUUM cannot run in ordinary transaction blocks. Sequence consumption is not reversible.
- COPY text/CSV/binary, STDIN/STDOUT, prepared statements, positional parameters, server cursors,
  WITH HOLD, extended protocol and client-dependent pipeline mode.
- Discovery: pg_stat_activity, pg_locks, pg_prepared_xacts, pg_settings, pg_prepared_statements,
  pg_cursors, pg_blocking_pids, transaction settings and timeout parameters.

## Optimization, administration and recovery

- EXPLAIN estimated and ANALYZE actual execution, buffers/WAL, JSON/XML/YAML, parallelism,
  JIT build/configuration, generic/custom plans; hints require external mechanisms.
- ANALYZE, histograms, most-common values, correlation, distinct counts, extended statistics
  (dependencies, multicolumn/expression); statistics are not integrity constraints.
- VACUUM/autovacuum, VACUUM FULL, REINDEX/concurrent, CLUSTER, CHECKPOINT, amcheck extension.
- Monitoring: pg_stat_activity/database/all_tables/all_indexes/io/wal/replication/subscription,
  progress views, pg_stats/pg_stats_ext; pg_stat_statements and auto_explain additional modules.
- Physical WAL streaming, synchronous/asynchronous/cascading replication, slots, warm/hot standby,
  promotion; no general cross-major physical replication or native multi-primary writes.
- Logical publications/subscriptions, row filters, column lists, replica identity, initial sync,
  cross-major compatibility restrictions, stored generated column publication in 18; no automatic
  DDL, sequence-state or large-object replication in 18. Conflict handling is not general multi-master.
- Logical decoding, slots, output plugins, pgoutput, transaction boundaries and WAL positions;
  CDC does not imply functional audit or exactly-once consumption.
- External failover orchestration, pooling, load balancing and sharding (e.g. Patroni, PgBouncer,
  Citus); distinguish from core promotion and recovery. Replica reads may lag writes.
- pg_dump/dumpall/restore, pg_basebackup, incremental physical backup and pg_combinebackup (17+),
  WAL archive/PITR, pg_verifybackup, pg_upgrade. Replication is not backup.
- Global/database/role/session/transaction settings, connection limits, statement/lock/transaction
  timeouts, work memory and parallel workers; no general native resource-group equivalent.

## Consolidation backlog

- Verify individual claims and version boundaries against pinned primary references at A6;
  review later major releases separately, without treating development documentation as release evidence.
- Pin PostGIS, pgvector and other extension versions, installation/build prerequisites and privileges.
- Contrast semantic equivalence, loss and absence across engines; verify limits and exceptional cases.
- Distinguish recognition, discovery, utilization and generation; no runtime qualification or MVP
  selection is asserted. Preserve native semantics without requiring speculative abstractions.
