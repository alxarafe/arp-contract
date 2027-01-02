# Quality and conformance evidence

[Documentation index](../README.md)

## Repository checks

The [contract CI workflow](../../.github/workflows/contract-checks.yml) installs the Python requirements, runs
unit tests and invokes contract verification tools. See [tests](../../tests/) and [tools](../../tools/).
The documentation checker validates local references and historical hashes using Git objects; external URLs
are counted but not fetched. A source archive alone cannot complete historical verification.

The [Angular demo workflow](../../.github/workflows/demo-crud-angular.yml) is a separate integration check.
Its existence is not evidence that a particular revision passed. Consult its execution results and exact
revisions before making a runtime conformance claim.

## Recorded evidence

- [Multiengine physical discovery qualification](physical-discovery/README.md): preliminary evidence and coverage plan.

- [Compatibility and conformance record](../compatibility.md): historical entry point.
- [Dictionary checks](../dictionary-checks.md), [portability consolidation](../dictionary-portability-002.md),
  [check results](../dictionary-check-results.md): historical records with explicit integer-candidate updates.
- [CDS draft checks](../features/arp-cds-001-checks.md): historical evidence.
- [Master CRUD record](../ARP-CRUD-decisiones-y-hoja-de-ruta.md): subsequent decisions and implementation evidence.
- [ARP–AUR integration manual](../ARP-AUR-manual-integracion-CRUD.md): working review, including evidence boundaries.

Distinguish structural validation, finite semantic checks and runtime conformance. Results from one implementation
or revision do not establish parity across PHP, Java, .NET or Angular consumers. This index reports no new test run.
