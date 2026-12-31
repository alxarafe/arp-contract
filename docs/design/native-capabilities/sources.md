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

PostgreSQL, SQL Server and Oracle: pending independent research.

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
