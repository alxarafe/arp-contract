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

Other engines: pending independent research.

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
