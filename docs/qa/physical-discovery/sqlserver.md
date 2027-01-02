# SQL Server preliminary physical discovery qualification

[Multiengine qualification](README.md)

Status: preliminary implementation evidence, not a normative specification.

## Reproduction identity

- Engine: SQL Server 2022 Developer, RTM-CU28, 16.0.4325.4, Linux x64.
- SDK: .NET 10.0.404.
- Implementation: arp-dotnet commit `cdb7235` (native fixture introduced in `73f1323`).
- Fixture: `providers/tests/SqlEngines.Integration/SqlServerDiscoveryQualification.cs`.
- Entry point: `SqlEngines.Integration`, opt-in `ARP_SQLSERVER_QUALIFICATION=true`.
- SQL Server image digest: `sha256:4525e3efac9f3e241cb003bb2ff2a82818b502f37e12049d788b1a9fa7e13b7f`.
- SDK image digest: `sha256:fe0fd4e93bd2fbb47c883b7a6369e5c8d3db8bf01cdc5981f6ee35fbdf3ff4fb`.

The A2E4B2 local run reported locked restore, format check, build with zero warnings and errors,
seven native semantic and reproducibility checks, physical facts reproducibility, and cleanup PASS.
The run preceded the final commit; the user confirmed the commit and clean branch afterward.
The original execution log is not bundled here. Reproduce using an isolated owned database named
`arpcds`, the `db` host, and matching `ARP_DB_PASSWORD` and `ARP_CDS_RUN_TOKEN` ownership marker.
Do not run the fixture against an existing application database.

## Observed comparison

| Capability | Native evidence | Current physical output |
| --- | --- | --- |
| Columns | 14 ordered columns | 14 columns |
| Identity | bigint, seed 10, increment 5 | identity true; seed and increment absent |
| Alias type | code, underlying nvarchar, 40 bytes | nativeType code; base and schema absent |
| Unicode | nvarchar(40), 80 bytes, BIN2 collation | nativeType nvarchar(40); collation absent |
| Decimal | precision 12, scale 2 | decimalGeometry retained |
| Defaults | literal 7, explicit NULL, sequence and functions | absent |
| Computed columns | amount times 2 virtual, times 3 persisted | generated true; expression and persistence absent |
| CHECK | two untrusted, one disabled | absent; scalar mappings suppressed |
| Foreign key | parent_id to parent.id, SET NULL / CASCADE | absent |
| Indexes | three indexes, four catalog entries; filtered, included and unique | absent |
| Sequence | start 10, increment 5, cache 20, bigint bounds | absent |
| Temporal values | datetime2(3), datetimeoffset(6) | native names; precision absent |
| UUID | uniqueidentifier, newid default | native name; default absent |
| Row version | timestamp catalog name, eight bytes | generated false; not a temporal value |
| Variant | sql_variant | native name only |
| Description | Qualification label | absent |
| System-versioned table | history table, hidden period columns | observation rejected |
| Partitioning | RANGE RIGHT, boundaries 10 and 20 | observation rejected |

The facts primary key is retained. Non-nullability is explicit for non-nullable columns; nullable
columns omit the nullable property in this constrained fixture. Omission is not proof of non-nullability.
No scalar mapping is emitted for facts. Do not generalize this result to unconstrained tables.

## Attribution and remaining work

The current physical output is evidence of provider behavior under the existing contract, not proof
that every omission is a schema limitation. Audit the schema and provider separately before assigning
each gap to one or both. Rowversion generation is a semantic discrepancy requiring review.
Temporal and partitioned observations are rejected, but the fixture does not establish the precise
exception reason. Repeated observations use the same schema; independently rebuilt schemas and
system-generated constraint names are not yet qualified.

The fixture is not exhaustive: isolated scalar mapping, complete native type inventory, parameter
variants, independent reconstruction, value round trips, write semantics and cross-stack parity
remain pending. No new runtime support or contract changes are claimed.
