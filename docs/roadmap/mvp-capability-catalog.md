# ERP-oriented MVP capability catalog

Status: planning baseline for phase B; non-normative. No executable contract, release or runtime support claim.

## Selection criteria (A8.1)

Select bounded behaviors needed by a real ERP, considering functional need, dependencies, late architectural risk,
existing ARP coverage, portability and verifiability. Do not use a weighted score to hide critical risks.
P0 is the first vertical slice; P1 completes the MVP; P2 preserves a justified extension path; P3 is deferred without
speculative abstractions; PX requires a bounded decision. Priority is independent of native availability.
The [A6 catalog](../design/native-capabilities/catalog.md) and [matrix](../design/native-capabilities/comparative-matrix.md)
remain unchanged. Recognition, discovery, use and generation are independent dimensions.

| Priority | Count |
| --- | ---: |
| P0 | 33 |
| P1 | 32 |
| P2 | 158 |
| P3 | 145 |
| PX | 2 |
| Total | 370 |

## Delivery sequence

| Checkpoint | Count | Scope |
| --- | ---: | --- |
| I0 | 12 | Connection and effective capability preflight |
| I1 | 9 | Bidirectional metadata and create-only execution |
| I2 | 12 | Complete explicit-key CRUD and transaction certainty |
| I3 | 15 | Scalar fidelity and integrity |
| I4 | 9 | Identity and relationships |
| I5 | 4 | Atomic nested master/detail and concurrency |
| I6 | 4 | Bounded queries and ERP demonstration |

I0–I2 constitute one vertical slice. Start with PHP/MariaDB, then qualify P0 on MySQL, PostgreSQL, SQL Server and
Oracle before expanding to P1. Reference profiles are those in A6, not minimum supported versions.
Other runtime stacks require independent review and qualification. Do not silently degrade mandatory semantics;
unknown or unavailable mandatory behavior blocks execution. Emulation requires explicit approval and verification.

## First slice and phase B gate

Use an explicit signed integer primary key and required bounded character name (40 characters in the selected profile).
Keep authored intent, physical observation, target binding and publication distinct. Generate a create-only plan,
execute in an isolated namespace, discover and compare semantic facts, then exercise CRUD. Independently create an
external table, discover it, generate an editable logical prototype with provenance and operate on the original table.
Never invent business semantics or automatically perform destructive synchronization. Preserve unknown native facts.
Phase B must inspect current clean contract and PHP snapshots, resolve the authoring shape and portable scalar profile,
and preserve published guarantees. The retained A8.4 cases are the acceptance baseline, not executed tests.

## Retained evidence

The reports below are byte-preserved working evidence, including their original provisional status and limitations.
A8.1 is reconstructed from the agreed conversation criteria above, not an independently recovered report.
A8.2 is the individual priority register; A8.3 defines prerequisites and increment assignments; A8.4 defines acceptance.
A7 is static coverage evidence, not proof of runtime support. The two PX decisions remain open at their applicable gates.

| Report | Evidence | SHA-256 |
| --- | --- | --- |
| ARP-A2E5BIS-A7.1-contract-inventory.md | [Report](evidence-a7-a8/ARP-A2E5BIS-A7.1-contract-inventory.md.txt) | `f1a4681a1eb840960a7510e33f7459ff5c644727e3bce915d2b2dcf22ef2728f` |
| ARP-A2E5BIS-A7.2-contract-crosswalk.md | [Report](evidence-a7-a8/ARP-A2E5BIS-A7.2-contract-crosswalk.md.txt) | `38425428f836c78baa01a5e9e8640c3038befd6ea93f6dd1b814d33be66cd799` |
| ARP-A2E5BIS-A7.3-support-dimensions.md | [Report](evidence-a7-a8/ARP-A2E5BIS-A7.3-support-dimensions.md.txt) | `a40c46e6109dae26e0cfd6d54af05ca222474c8e99fa494af21f9d531f0a8b34` |
| ARP-A2E5BIS-A7.4-architectural-risks.md | [Report](evidence-a7-a8/ARP-A2E5BIS-A7.4-architectural-risks.md.txt) | `99bc1ef5b30db2b720761d9dcf4bee66c6105adf32e1cea0004d6b4a2d0f5fd3` |
| ARP-A2E5BIS-A7.5-consolidation.md | [Report](evidence-a7-a8/ARP-A2E5BIS-A7.5-consolidation.md.txt) | `31bf8bb4d34226522ac9096efe46e165503298382d86efc5399c30c0af6c37cb` |
| ARP-A2E5BIS-A8.2-mvp-priorities.md | [Report](evidence-a7-a8/ARP-A2E5BIS-A8.2-mvp-priorities.md.txt) | `41c79e1a4bae61359d6c0a818f7e3cbb311443a92a99833db0fa8f400eee5e87` |
| ARP-A2E5BIS-A8.3-implementation-increments.md | [Report](evidence-a7-a8/ARP-A2E5BIS-A8.3-implementation-increments.md.txt) | `bb0896371317c35addf5fe991521491bf0502145009da435d92678e7eea1f249` |
| ARP-A2E5BIS-A8.4-first-slice-acceptance.md | [Report](evidence-a7-a8/ARP-A2E5BIS-A8.4-first-slice-acceptance.md.txt) | `d33225e0ed7f9b93ca3a5098e6217684484f6ef83b8c43b41aaa99a8ba76a72a` |
