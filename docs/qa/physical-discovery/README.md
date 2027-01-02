# Multiengine physical discovery qualification

[Quality index](../README.md)

Status: implementation evidence and proposed qualification plan, not a normative contract.

Keep business CRUD fixtures separate from technical type fixtures. Inventory the union of native column
types and relevant variants for the pinned engine versions, including deprecated types and extension
dependencies. Record exclusions explicitly; do not treat unavailable or untested capabilities as equivalent.

| Engine | Reference implementation | Evidence |
| --- | --- | --- |
| MariaDB | PHP | Consolidation pending |
| MySQL | PHP | Consolidation pending |
| PostgreSQL | Java | Consolidation pending |
| SQL Server | .NET | [Preliminary qualification](sqlserver.md) |
| Oracle | Rust (planned) | Qualification pending |

For each case record engine version, implementation revision, fixture, native observation, physical
representation, expected semantics, reproducibility, and limitations. Distinguish discovery,
representation, interpretation, execution and cross-stack interoperability. A pass at one level
does not establish a pass at another.

## Qualification gate before physical contract redesign

The proposed expanded qualification covers integer ranges and signedness, exact decimals, floating
point, character and binary lengths, Unicode, collations, booleans, bit strings, temporal precision
and zones, identifiers, JSON, XML, arrays, composite types, enumerations, domains, spatial and network
types, ranges, vectors, variants and user-defined types. Include generation, defaults, constraints,
relations and indexes as separate capability cases.

Inventory actual native types and parameter variants per version before defining coverage totals.
Use isolated unconstrained fixtures for type mapping and separate fixtures for constraint interactions.
Test boundary values, nulls and relevant conversion losses in later execution qualification.
Record unsupported, unknown, untested and equivalent representations separately. Defaults must
preserve semantics rather than invent capabilities.

Sequence: SQL Server consolidation; Rust/Oracle foundation and discovery; exhaustive inventory and
technical fixtures for all five engines; comparative evidence; standards review; common contract redesign.
No contract changes or implementation parity are approved by this record.
