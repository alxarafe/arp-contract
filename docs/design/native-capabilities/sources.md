# Primary source register

MariaDB official documentation entry points for follow-up verification. These are reference targets, not a
claim that every individual assertion has been checked against a pinned version. Record exact page, version
and evidence during consolidation; no experimental evidence is included in this increment.

- [MariaDB Server documentation](https://mariadb.com/docs/server/)
- [Data types](https://mariadb.com/docs/server/reference/data-types)
- [Information schema tables](https://mariadb.com/docs/server/reference/system-tables/information-schema/information-schema-tables)
- [CREATE statements](https://mariadb.com/docs/server/reference/sql-statements/data-definition/create)
- [System-versioned tables](https://mariadb.com/docs/server/reference/sql-structure/temporal-tables/system-versioned-tables)
- [Partitioning overview](https://mariadb.com/docs/server/server-usage/partitioning-tables/partitioning-overview)

Oracle: independent preliminary inventory completed; see [Oracle](oracle.md).
The [A6 evidence archive](evidence-a6/README.md) retains the selective source reviews and unresolved verification.

## MariaDB: individually reviewed references

- [EXPLAIN](https://mariadb.com/docs/server/reference/sql-statements/administrative-sql-statements/analyze-and-explain-statements/explain): estimated plans and metadata locks.
- [ANALYZE statement](https://mariadb.com/docs/server/reference/sql-statements/administrative-sql-statements/analyze-and-explain-statements/analyze-statement): actual execution.
- [Optimizer trace](https://mariadb.com/docs/server/ha-and-performance/optimization-and-tuning/query-optimizer/optimizer-trace/optimizer-trace-overview): scope and limitations.
- [Histogram statistics](https://mariadb.com/docs/server/ha-and-performance/optimization-and-tuning/query-optimizations/statistics-for-optimizing-queries/histogram-based-statistics): collection and default use.
- [Replication overview](https://mariadb.com/docs/server/ha-and-performance/standard-replication/replication-overview): topology and logs.
- [GTID](https://mariadb.com/docs/server/ha-and-performance/standard-replication/gtid): positions and incompatibility with MySQL.
- [Binary log](https://mariadb.com/docs/server/server-management/server-monitoring-logs/binary-log/overview-of-the-binary-log): change events and recovery.
- [Replication and backups](https://mariadb.com/docs/server/server-usage/backup-and-restore/replication-as-a-backup-solution): replication is not a backup.

Reviewed 2026-12-30; documentation evidence only, not runtime qualification.

## MySQL 8.4 LTS: primary reference targets

These manual entry points support follow-up verification; individual claims and exact version boundaries
remain subject to A6 review. No runtime evidence is asserted.

- [Data types](https://dev.mysql.com/doc/refman/8.4/en/data-types.html).
- [Defaults](https://dev.mysql.com/doc/refman/8.4/en/data-type-defaults.html).
- [Generated columns](https://dev.mysql.com/doc/refman/8.4/en/create-table-generated-columns.html).
- [Indexes](https://dev.mysql.com/doc/refman/8.4/en/create-index.html).
- [Foreign keys](https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html).
- [CHECK constraints](https://dev.mysql.com/doc/refman/8.4/en/create-table-check-constraints.html).
- [Storage engines](https://dev.mysql.com/doc/refman/8.4/en/storage-engines.html).
- [Partitioning](https://dev.mysql.com/doc/refman/8.4/en/partitioning.html).
- [Stored objects](https://dev.mysql.com/doc/refman/8.4/en/stored-programs-views.html).
- [Stored program restrictions](https://dev.mysql.com/doc/refman/8.4/en/stored-program-restrictions.html).
- [Temporal types](https://dev.mysql.com/doc/refman/8.4/en/datetime.html).
- [Time zones](https://dev.mysql.com/doc/refman/8.4/en/time-zone-support.html).
- [Spatial functions](https://dev.mysql.com/doc/refman/8.4/en/spatial-analysis-functions.html).
- [JSON type](https://dev.mysql.com/doc/refman/8.4/en/json.html).
- [JSON functions](https://dev.mysql.com/doc/refman/8.4/en/json-function-reference.html).
- [Full-text search](https://dev.mysql.com/doc/refman/8.4/en/fulltext-search.html).
- [Access control](https://dev.mysql.com/doc/refman/8.4/en/access-control.html).
- [Roles](https://dev.mysql.com/doc/refman/8.4/en/roles.html).
- [Privileges](https://dev.mysql.com/doc/refman/8.4/en/privileges-provided.html).
- [Partial revokes](https://dev.mysql.com/doc/refman/8.4/en/partial-revokes.html).
- [Data dictionary](https://dev.mysql.com/doc/refman/8.4/en/data-dictionary.html).
- [Atomic DDL](https://dev.mysql.com/doc/refman/8.4/en/atomic-ddl.html).
- [InnoDB transactions](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-model.html).
- [Savepoints](https://dev.mysql.com/doc/refman/8.4/en/savepoint.html).
- [Information functions](https://dev.mysql.com/doc/refman/8.4/en/information-functions.html).
- [Information Schema](https://dev.mysql.com/doc/refman/8.4/en/information-schema.html).
- [Performance Schema](https://dev.mysql.com/doc/refman/8.4/en/performance-schema.html).
- [Execution plans](https://dev.mysql.com/doc/refman/8.4/en/explain.html).
- [Replication](https://dev.mysql.com/doc/refman/8.4/en/replication.html).
- [Group Replication](https://dev.mysql.com/doc/refman/8.4/en/group-replication.html).
- [Binary log](https://dev.mysql.com/doc/refman/8.4/en/binary-log.html).
- [Clone plugin](https://dev.mysql.com/doc/refman/8.4/en/clone-plugin.html).
- [Backup and recovery](https://dev.mysql.com/doc/refman/8.4/en/backup-and-recovery.html).
- [Document Store](https://dev.mysql.com/doc/refman/8.4/en/document-store.html).

## PostgreSQL 18: primary reference targets

These are follow-up verification targets, not individually verified evidence. Extension versions
and later major releases remain open for A6; no runtime evidence is asserted.

- [datatype](https://www.postgresql.org/docs/18/datatype.html).
- [ddl-generated-columns](https://www.postgresql.org/docs/18/ddl-generated-columns.html).
- [ddl-identity-columns](https://www.postgresql.org/docs/18/ddl-identity-columns.html).
- [sql-createsequence](https://www.postgresql.org/docs/18/sql-createsequence.html).
- [ddl-constraints](https://www.postgresql.org/docs/18/ddl-constraints.html).
- [sql-createtable](https://www.postgresql.org/docs/18/sql-createtable.html).
- [indexes](https://www.postgresql.org/docs/18/indexes.html).
- [ddl-inherit](https://www.postgresql.org/docs/18/ddl-inherit.html).
- [ddl-partitioning](https://www.postgresql.org/docs/18/ddl-partitioning.html).
- [storage-toast](https://www.postgresql.org/docs/18/storage-toast.html).
- [limits](https://www.postgresql.org/docs/18/limits.html).
- [postgres-fdw](https://www.postgresql.org/docs/18/postgres-fdw.html).
- [sql-createview](https://www.postgresql.org/docs/18/sql-createview.html).
- [sql-creatematerializedview](https://www.postgresql.org/docs/18/sql-creatematerializedview.html).
- [sql-refreshmaterializedview](https://www.postgresql.org/docs/18/sql-refreshmaterializedview.html).
- [sql-createfunction](https://www.postgresql.org/docs/18/sql-createfunction.html).
- [sql-createprocedure](https://www.postgresql.org/docs/18/sql-createprocedure.html).
- [plpgsql-transactions](https://www.postgresql.org/docs/18/plpgsql-transactions.html).
- [sql-createtrigger](https://www.postgresql.org/docs/18/sql-createtrigger.html).
- [event-triggers](https://www.postgresql.org/docs/18/event-triggers.html).
- [sql-createrule](https://www.postgresql.org/docs/18/sql-createrule.html).
- [sql-createaggregate](https://www.postgresql.org/docs/18/sql-createaggregate.html).
- [rangetypes](https://www.postgresql.org/docs/18/rangetypes.html).
- [functions-range](https://www.postgresql.org/docs/18/functions-range.html).
- [functions-datetime](https://www.postgresql.org/docs/18/functions-datetime.html).
- [datatype-json](https://www.postgresql.org/docs/18/datatype-json.html).
- [functions-json](https://www.postgresql.org/docs/18/functions-json.html).
- [datatype-xml](https://www.postgresql.org/docs/18/datatype-xml.html).
- [textsearch](https://www.postgresql.org/docs/18/textsearch.html).
- [hstore](https://www.postgresql.org/docs/18/hstore.html).
- [pgtrgm](https://www.postgresql.org/docs/18/pgtrgm.html).
- [ddl-rowsecurity](https://www.postgresql.org/docs/18/ddl-rowsecurity.html).
- [ddl-priv](https://www.postgresql.org/docs/18/ddl-priv.html).
- [ddl-schemas](https://www.postgresql.org/docs/18/ddl-schemas.html).
- [role-membership](https://www.postgresql.org/docs/18/role-membership.html).
- [auth-methods](https://www.postgresql.org/docs/18/auth-methods.html).
- [encryption-options](https://www.postgresql.org/docs/18/encryption-options.html).
- [collation](https://www.postgresql.org/docs/18/collation.html).
- [sql-comment](https://www.postgresql.org/docs/18/sql-comment.html).
- [transaction-iso](https://www.postgresql.org/docs/18/transaction-iso.html).
- [explicit-locking](https://www.postgresql.org/docs/18/explicit-locking.html).
- [dml-returning](https://www.postgresql.org/docs/18/dml-returning.html).
- [sql-merge](https://www.postgresql.org/docs/18/sql-merge.html).
- [sql-insert](https://www.postgresql.org/docs/18/sql-insert.html).
- [sql-copy](https://www.postgresql.org/docs/18/sql-copy.html).
- [sql-prepare-transaction](https://www.postgresql.org/docs/18/sql-prepare-transaction.html).
- [errcodes-appendix](https://www.postgresql.org/docs/18/errcodes-appendix.html).
- [using-explain](https://www.postgresql.org/docs/18/using-explain.html).
- [planner-stats](https://www.postgresql.org/docs/18/planner-stats.html).
- [routine-vacuum](https://www.postgresql.org/docs/18/routine-vacuum.html).
- [monitoring-stats](https://www.postgresql.org/docs/18/monitoring-stats.html).
- [warm-standby](https://www.postgresql.org/docs/18/warm-standby.html).
- [logical-replication](https://www.postgresql.org/docs/18/logical-replication.html).
- [logicaldecoding](https://www.postgresql.org/docs/18/logicaldecoding.html).
- [backup](https://www.postgresql.org/docs/18/backup.html).
- [runtime-config](https://www.postgresql.org/docs/18/runtime-config.html).
- [catalog-pg-constraint](https://www.postgresql.org/docs/18/catalog-pg-constraint.html).
- [catalog-pg-attribute](https://www.postgresql.org/docs/18/catalog-pg-attribute.html).
- [catalog-pg-proc](https://www.postgresql.org/docs/18/catalog-pg-proc.html).
- [PostGIS documentation](https://postgis.net/documentation/).
- [pgvector upstream](https://github.com/pgvector/pgvector).

## SQL Server 2025: primary reference targets

These links are verification targets, not individually pinned evidence. Confirm release/CU and feature gates at A6.

- [Edition and feature matrix](https://learn.microsoft.com/en-us/sql/sql-server/editions-and-components-of-sql-server-2025).
- [Release notes](https://learn.microsoft.com/en-us/sql/sql-server/sql-server-2025-release-notes).
- [Data types](https://learn.microsoft.com/en-us/sql/t-sql/data-types/data-types-transact-sql).
- [CREATE TABLE](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-table-transact-sql).
- [ROWVERSION](https://learn.microsoft.com/en-us/sql/t-sql/data-types/rowversion-transact-sql).
- [CREATE SEQUENCE](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-sequence-transact-sql).
- [Index design](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide).
- [Capacity limits](https://learn.microsoft.com/en-us/sql/sql-server/maximum-capacity-specifications-for-sql-server).
- [Partitioning](https://learn.microsoft.com/en-us/sql/relational-databases/partitions/partitioned-tables-and-indexes).
- [ALTER PARTITION FUNCTION](https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-partition-function-transact-sql).
- [Indexed views](https://learn.microsoft.com/en-us/sql/relational-databases/views/create-indexed-views).
- [User-defined functions](https://learn.microsoft.com/en-us/sql/relational-databases/user-defined-functions/create-user-defined-functions-database-engine).
- [CREATE PROCEDURE](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-procedure-transact-sql).
- [CREATE TRIGGER](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-trigger-transact-sql).
- [Temporal tables](https://learn.microsoft.com/en-us/sql/relational-databases/tables/temporal-tables).
- [Ledger](https://learn.microsoft.com/en-us/sql/relational-databases/security/ledger/ledger-overview).
- [JSON type](https://learn.microsoft.com/en-us/sql/t-sql/data-types/json-data-type).
- [JSON index](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-json-index-transact-sql).
- [Vector type](https://learn.microsoft.com/en-us/sql/t-sql/data-types/vector-data-type).
- [Vector index](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-vector-index-transact-sql).
- [Spatial data](https://learn.microsoft.com/en-us/sql/relational-databases/spatial/spatial-data-sql-server).
- [XML data](https://learn.microsoft.com/en-us/sql/relational-databases/xml/xml-data-sql-server).
- [Full-text search](https://learn.microsoft.com/en-us/sql/relational-databases/search/full-text-search).
- [Row-level security](https://learn.microsoft.com/en-us/sql/relational-databases/security/row-level-security).
- [Always Encrypted](https://learn.microsoft.com/en-us/sql/relational-databases/security/encryption/always-encrypted-database-engine).
- [Permissions](https://learn.microsoft.com/en-us/sql/relational-databases/security/permissions-database-engine).
- [Audit](https://learn.microsoft.com/en-us/sql/relational-databases/security/auditing/sql-server-audit-database-engine).
- [Catalog views](https://learn.microsoft.com/en-us/sql/relational-databases/system-catalog-views/catalog-views-transact-sql).
- [Locking and row versioning](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide).
- [OUTPUT](https://learn.microsoft.com/en-us/sql/t-sql/queries/output-clause-transact-sql).
- [MERGE](https://learn.microsoft.com/en-us/sql/t-sql/statements/merge-transact-sql).
- [PHP drivers](https://learn.microsoft.com/en-us/sql/connect/php/microsoft-php-driver-for-sql-server).
- [Query processing](https://learn.microsoft.com/en-us/sql/relational-databases/performance/intelligent-query-processing).
- [Query Store](https://learn.microsoft.com/en-us/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store).
- [Backup and restore](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/back-up-and-restore-of-sql-server-databases).
- [Replication](https://learn.microsoft.com/en-us/sql/relational-databases/replication/sql-server-replication).
- [Change tracking and CDC](https://learn.microsoft.com/en-us/sql/relational-databases/track-changes/track-data-changes-sql-server).

## Oracle 26ai: primary reference targets

These links are verification targets, not individually pinned evidence. Confirm release updates,
compatibility, editions, platform and licensing gates at A6.

- [SQL Language Reference](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/).
- [Data types](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Data-Types.html).
- [CREATE TABLE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-TABLE.html).
- [CREATE INDEX](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-INDEX.html).
- [CREATE SEQUENCE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-SEQUENCE.html).
- [Constraints](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/constraint.html).
- [CREATE VIEW](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-VIEW.html).
- [CREATE MATERIALIZED VIEW](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-MATERIALIZED-VIEW.html).
- [PL/SQL](https://docs.oracle.com/en/database/oracle/oracle-database/26/lnpls/).
- [PL/SQL packages](https://docs.oracle.com/en/database/oracle/oracle-database/26/arpls/).
- [Concepts](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/).
- [Partitioning and data warehousing](https://docs.oracle.com/en/database/oracle/oracle-database/26/vldbg/).
- [Development Guide](https://docs.oracle.com/en/database/oracle/oracle-database/26/adfns/).
- [Flashback archive](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-FLASHBACK-ARCHIVE.html).
- [Spatial](https://docs.oracle.com/en/database/oracle/oracle-database/26/spatl/).
- [XML DB](https://docs.oracle.com/en/database/oracle/oracle-database/26/adxdb/).
- [JSON](https://docs.oracle.com/en/database/oracle/oracle-database/26/adjsn/).
- [JSON duality](https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/).
- [Vector search](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/).
- [Oracle Text](https://docs.oracle.com/en/database/oracle/oracle-database/26/ccref/).
- [Object relational](https://docs.oracle.com/en/database/oracle/oracle-database/26/adobj/).
- [Security](https://docs.oracle.com/en/database/oracle/oracle-database/26/dbseg/).
- [Advanced security](https://docs.oracle.com/en/database/oracle/oracle-database/26/asoag/).
- [Multitenant](https://docs.oracle.com/en/database/oracle/oracle-database/26/multi/).
- [Globalization](https://docs.oracle.com/en/database/oracle/oracle-database/26/nlspg/).
- [Database Reference](https://docs.oracle.com/en/database/oracle/oracle-database/26/refrn/).
- [SQL tuning](https://docs.oracle.com/en/database/oracle/oracle-database/26/tgsql/).
- [Performance tuning](https://docs.oracle.com/en/database/oracle/oracle-database/26/tgdba/).
- [Backup and recovery](https://docs.oracle.com/en/database/oracle/oracle-database/26/bradv/).
- [Utilities](https://docs.oracle.com/en/database/oracle/oracle-database/26/sutil/).
- [Data Guard](https://docs.oracle.com/en/database/oracle/oracle-database/26/sbydb/).
- [RAC](https://docs.oracle.com/en/database/oracle/oracle-database/26/racad/).
- [Licensing](https://docs.oracle.com/en/database/oracle/oracle-database/26/dblic/).
- [PHP OCI8](https://www.php.net/manual/en/book.oci8.php).
- [PHP PDO_OCI](https://www.php.net/manual/en/ref.pdo-oci.php).
