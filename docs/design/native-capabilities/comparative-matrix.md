# Comparative matrix

Non-normative documentary classifications, reconciled by A6.6 and consolidated in A6.7. Read with the
[catalog](catalog.md), [review decisions](review-decisions.md) and [evidence index](evidence-a6/README.md).
The 1,850 comparisons are not runtime conformance, portability certification or ARP support.

## Reference profiles

| Engine | Documentary profile | Conditions (not qualified) |
| --- | --- | --- |
| MariaDB | Community Server 11.8 LTS, InnoDB default | Other engines/plugins and Oracle mode optional; XMLTYPE 12.3 outside profile. |
| MySQL | 8.4 LTS Community, InnoDB | NDB separate; FEDERATED/MEMORY installation-dependent; no implied HeatWave/cloud. |
| PostgreSQL | 18 core | Bundled and external extensions explicitly identified; installation required. |
| SQL Server | 2025 (17.x), installed product | CU, edition, OS, compatibility, license and configuration unresolved; Azure/Fabric separate; preview is not GA. |
| Oracle | AI Database 26ai, including RU 23.26.1 for assertions | COMPATIBLE, RU, edition, options, platform and licensing; no extrapolation to later RU. |

These are comparison profiles, not ARP minimum versions. Native in an optional component means native within that
expanded profile only; installation, configuration, object, permission, license and connection conditions remain separate.

## Classification and evidence

- **native**: direct mechanism for the defined semantics, under its own limits; not necessarily lossless.
- **partial**: direct support for part, not all, of the semantics.
- **equivalent**: different mechanism satisfying the purpose within explicit conditions; not exact DDL or result equivalence.
- **emulable**: composition of mechanisms within a bounded scope; concurrency, errors, transactions and side effects need qualification.
- **unavailable**: documented absence for the bounded semantics/profile; not universal impossibility.
- **pending**: insufficient evidence or unresolved semantics; never infer absence.

Evidence grades are independent: D = selective primary-source support for a proposition; I = inventory/audit trace
or provisional interpretation; P = specific evidence missing. The grade and codes shown here are the original matrix
grade and codes, even when a classification changed. Later evidence and the exact scope of a changed cell are in the
review register and its sources. No evidence-grade promotion is inferred from a classification change.

Every row links to the original five-engine notes by block and line number. These notes retain the mechanism,
local availability conditions, evidence codes and exact scope verbatim. Read the original notes and any R-number
review decision together; for a changed cell the retained classification and scoped review decision take precedence.
D-codes are local to the corresponding matrix block; I-codes resolve to the original inventory or catalog audit.

## Classification totals

| State | Original | Retained |
| --- | ---: | ---: |
| native | 1249 | 1256 |
| partial | 110 | 113 |
| equivalent | 39 | 39 |
| emulable | 112 | 112 |
| unavailable | 54 | 68 |
| pending | 286 | 262 |
| Total | 1850 | 1850 |

## DATA

Original mechanism and condition notes: [block A](evidence-a6/ARP-A2E5BIS-A6.4A-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.integer-type` | native (I: `m8`) | native (I: `y10`) | native (I: `p11`) | native (I: `s10`) | equivalent (I: `o10`) | 62 |
| `cap.decimal-type` | native (I: `m10`) | native (I: `y10`) | native (I: `p11`) | native (I: `s10`) | native (I: `o10`) | 63 |
| `cap.floating-point-type` | native (I: `m10`) | native (I: `y10`) | native (I: `p11`) | native (I: `s10`) | native (I: `o10`) | 64 |
| `cap.monetary-type` | pending (I: `m10`) | unavailable (P: no specific source; see register); R01 | native (I: `p11`) | native (I: `s10`) | unavailable (I: `o10`) | 65 |
| `cap.boolean-type` | partial (I: `m8`) | partial (I: `y10`) | native (I: `p11`) | partial (I: `s10`) | native (I: `o10`) | 66 |
| `cap.bit-string-type` | native (I: `m11`) | native (I: `y10`) | native (I: `p11`) | unavailable (I: `s10`) | pending (P: no specific source; see register) | 67 |
| `cap.character-type` | native (I: `m11`) | native (I: `y12`) | native (I: `p13`) | native (I: `s12`) | native (I: `o13`) | 68 |
| `cap.large-text-type` | native (I: `m11`) | native (I: `y12`) | native (I: `p13`) | native (I: `s12`) | native (I: `o13`) | 69 |
| `cap.binary-type` | native (I: `m11`) | native (I: `y12`) | native (I: `p13`) | native (I: `s12`) | native (I: `o13`) | 70 |
| `cap.large-binary-type` | native (I: `m11`) | native (I: `y12`) | native (I: `p13`, `p50`) | native (I: `s12`, `s57`) | native (I: `o13`, `o68`) | 71 |
| `cap.character-encoding` | native (I: `m16`, `m44`, `m101`) | native (I: `y12`, `y46`, `y110`) | native (I: `p151`) | native (I: `s12`) | native (I: `o13`, `o183`) | 72 |
| `cap.collation` | native (I: `m16`, `m44`, `m101`) | native (I: `y12`, `y110`) | native (I: `p22`, `p151`) | native (I: `s164`) | native (I: `o29`, `o183`) | 73 |
| `cap.date-type` | native (I: `m13`) | native (I: `y14`, `y83`) | native (I: `p13`, `p102`) | native (I: `s14`) | native (I: `o16`) | 74 |
| `cap.time-type` | native (I: `m13`) | native (I: `y14`) | native (I: `p13`) | native (I: `s14`) | unavailable (I: `o16`) | 75 |
| `cap.timestamp-type` | native (I: `m13`) | native (I: `y14`, `y83`) | native (I: `p13`, `p102`) | native (I: `s14`) | native (I: `o16`) | 76 |
| `cap.year-type` | native (I: `m13`) | native (I: `y14`) | unavailable (P: no specific source; see register); R02 | unavailable (P: no specific source; see register); R03 | unavailable (P: no specific source; see register); R04 | 77 |
| `cap.interval-type` | partial (I: `m13`) | unavailable (P: no specific source; see register); R05 | native (I: `p13`, `p102`) | unavailable (I: `s14`) | native (I: `o16`) | 78 |
| `cap.uuid-type` | native (D: `m14`, `D-MUUID`) | unavailable (I: `y16`) | native (I: `p13`) | native (I: `s16`) | unavailable (I: `o19`) | 79 |
| `cap.network-address-type` | native (I: `m14`) | unavailable (I: `y16`) | native (I: `p13`) | pending (P: no specific source; see register); R14 | pending (P: no specific source; see register) | 80 |
| `cap.physical-row-locator` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (D: `p13`, `p50`, `D-PSYS`) | pending (P: no specific source; see register) | native (I: `o19`, `o29`) | 81 |
| `cap.row-version-token` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | partial (D: `D-PSYS`) | native (I: `s24`) | partial (I: `o29`) | 82 |
| `cap.enumerated-value-set` | native (I: `m12`) | native (I: `y12`) | native (I: `p16`) | pending (P: no specific source; see register); R06 | native (D: `o19`, `A-ENUM`, `D-OENUM`) | 83 |
| `cap.multi-valued-enumeration` | native (I: `m12`) | native (I: `y12`) | pending (P: no specific source; see register) | pending (P: no specific source; see register); R13 | pending (P: no specific source; see register) | 84 |
| `cap.reusable-domain` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p16`) | partial (P: no specific source; see register); R16 | native (D: `o19`, `o29`, `o181`, `A-ENUM`, `D-OENUM`) | 85 |
| `cap.multi-column-domain` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (D: `A-DOMAIN`, `D-OENUM`) | 86 |
| `cap.array-type` | pending (P: no specific source; see register) | unavailable (P: no specific source; see register); R07 | native (D: `p16`, `A-ARRAY`, `D-PARRAY`) | unavailable (P: no specific source; see register); R08 | native (I: `o19`) | 87 |
| `cap.nested-collection-type` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `o19`, `o65`) | 88 |
| `cap.composite-type` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p16`) | pending (P: no specific source; see register) | native (I: `o19`) | 89 |
| `cap.object-type` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | partial (I: `s16`) | native (I: `o19`, `o156`) | 90 |
| `cap.reference-type` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `o19`, `o156`) | 91 |
| `cap.range-type` | pending (P: no specific source; see register) | unavailable (P: no specific source; see register); R09 | native (I: `p16`, `p102`) | unavailable (P: no specific source; see register); R10 | unavailable (I: `o19`) | 92 |
| `cap.multirange-type` | pending (P: no specific source; see register) | unavailable (P: no specific source; see register); R11 | native (I: `p16`, `p102`) | unavailable (P: no specific source; see register); R12 | pending (P: no specific source; see register) | 93 |
| `cap.variant-type` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `s16`) | native (I: `o19`) | 94 |
| `cap.user-defined-type` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p16`) | native (I: `s16`) | native (I: `o19`) | 95 |
| `cap.anchored-type` | native (I: `m15`) | pending (P: no specific source; see register) | native (P: no specific source; see register); R17 | pending (P: no specific source; see register) | native (P: no specific source; see register); R18 | 96 |
| `cap.table-valued-type` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `s59`, `s16`) | pending (P: no specific source; see register) | 97 |
| `cap.json-type` | native (I: `m14`, `m86`) | native (I: `y16`, `y97`) | native (I: `p13`, `p120`) | native (D: `s16`, `s138`, `D-SJSON`) | native (I: `o19`, `o146`) | 98 |
| `cap.xml-type` | unavailable (D: `m14`, `m88`, `A-XML`, `D-MXML`) | unavailable (I: `y101`) | native (I: `p13`, `p125`) | native (I: `s16`, `s134`) | native (I: `o19`, `o144`) | 99 |
| `cap.spatial-type` | native (I: `m14`, `m83`) | native (I: `y16`, `y94`) | native (I: `p13`, `p117`) | native (I: `s16`, `s132`) | native (I: `o19`, `o141`) | 100 |
| `cap.vector-type` | native (D: `m14`, `m89`, `D-M118`) | unavailable (I: `y16`) | unavailable (I: `p129`) | native (I: `s16`, `s141`) | native (I: `o19`, `o151`) | 101 |
| `cap.dynamic-key-value-type` | partial (I: `m86`) | partial (I: `y101`) | native (I: `p125`, `p16`) | partial (I: `s16`, `s138`) | partial (I: `o19`, `o146`) | 102 |
| `cap.hierarchical-path-type` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (P: no specific source; see register); R19 | native (I: `s147`) | pending (P: no specific source; see register) | 103 |
| `cap.text-search-representation` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p13`, `p127`) | pending (P: no specific source; see register); R15 | pending (P: no specific source; see register) | 104 |
| `cap.external-file-value` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | partial (I: `s57`) | native (I: `o13`, `o68`) | 105 |
| `cap.type-cast` | native (I: `m8`) | native (I: `y12`, `A-NORMALIZE`) | native (I: `p16`, `p93`) | native (I: `s12`) | native (I: `o183`) | 106 |
| `cap.uuid-generation` | native (D: `m14`, `D-MUUID7`) | native (I: `y16`) | native (D: `A-UUID`, `D-P18`) | native (P: no specific source; see register); R20 | native (D: `o19`, `A-UUID`, `D-OUUID`) | 107 |
| `cap.uuid-validation` | native (I: `m14`) | native (I: `y16`) | native (I: `A-UUID`, `p13`) | partial (I: `s16`); R21 | native (D: `o19`, `A-UUID`, `D-OUUIDVAL`) | 108 |
| `cap.network-address-conversion` | native (I: `m14`) | native (I: `y16`) | native (I: `p13`) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | 109 |

## STRUCTURE

Original mechanism and condition notes: [block A](evidence-a6/ARP-A2E5BIS-A6.4A-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.namespace` | native (I: `m96`) | native (I: `y110`) | native (I: `p143`) | native (I: `s51`) | native (I: `o165`, `o179`) | 115 |
| `cap.table` | native (I: `m38`) | native (I: `y41`) | native (I: `p44`) | native (I: `s51`) | native (I: `o61`) | 116 |
| `cap.temporary-table` | native (I: `m38`) | native (I: `y41`) | native (I: `p44`) | native (I: `s51`) | native (I: `o61`) | 117 |
| `cap.unlogged-table` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p44`) | native (P: no specific source; see register); R22 | partial (I: `o72`) | 118 |
| `cap.external-table` | native (I: `m38`, `m40`) | native (I: `y41`) | native (I: `p44`, `p53`) | native (I: `s51`, `s61`) | native (I: `o61`) | 119 |
| `cap.distributed-table` | native (I: `m38`, `m40`) | native (I: `y41`) | pending (P: no specific source; see register) | pending (I: `s85`) | native (I: `o65`) | 120 |
| `cap.inherited-table` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p44`, `p48`) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | 121 |
| `cap.typed-table` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p44`) | pending (P: no specific source; see register) | native (I: `o61`) | 122 |
| `cap.table-variable` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `s59`) | pending (P: no specific source; see register) | 123 |
| `cap.column` | native (I: `m16`) | native (I: `y22`) | native (I: `p23`) | native (I: `s26`) | native (I: `o29`) | 124 |
| `cap.invisible-column` | native (I: `m16`, `m159`) | native (I: `y18`) | pending (P: no specific source; see register) | partial (I: `s26`) | native (I: `o26`, `o29`) | 125 |
| `cap.sparse-column` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `s26`, `s65`) | pending (P: no specific source; see register) | 126 |
| `cap.column-default` | native (I: `m17`) | native (I: `y18`) | native (I: `p18`) | native (I: `s22`) | native (I: `o26`) | 127 |
| `cap.default-on-null` | partial (I: `m20`) | partial (I: `y20`) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (D: `o22`, `o26`, `A-DEFAULT`, `D-ODEFAULT`) | 128 |
| `cap.automatic-update-value` | partial (I: `m17`) | partial (I: `y18`, `y83`) | unavailable (I: `p20`) | unavailable (I: `s22`, `s99`) | emulable (I: `o26`, `A-DEFAULT`) | 129 |
| `cap.generated-column` | native (I: `m19`) | native (I: `y18`) | native (D: `p20`, `D-PGEN`) | native (I: `s22`) | native (I: `o26`) | 130 |
| `cap.identity-column` | native (I: `m20`) | native (I: `y20`) | native (I: `p18`) | native (I: `s18`) | native (I: `o22`) | 131 |
| `cap.sequence` | native (I: `m20`) | unavailable (I: `y20`) | native (I: `p18`) | native (I: `s20`) | native (I: `o22`) | 132 |
| `cap.generated-primary-key` | pending (P: no specific source; see register) | native (D: `A-GIPK`, `D-GIPK`) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | 133 |
| `cap.view` | native (I: `m56`) | native (I: `y67`) | native (I: `p77`) | native (I: `s91`) | native (I: `o98`) | 134 |
| `cap.updatable-view` | native (I: `m56`) | native (I: `y67`) | native (I: `p77`) | native (I: `s91`) | native (I: `o98`) | 135 |
| `cap.materialized-view` | unavailable (I: `m56`) | unavailable (I: `y67`) | native (I: `p79`) | equivalent (I: `s93`) | native (I: `o100`) | 136 |
| `cap.view-query-rewrite` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `s93`) | native (I: `o100`, `o223`) | 137 |
| `cap.synonym` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `s101`) | native (I: `o111`) | 138 |
| `cap.storage-engine` | native (I: `m40`, `m42`, `m44`, `m163`) | native (I: `y43`, `y46`) | native (I: `p46`) | partial (I: `s51`, `s55`) | partial (I: `o61`) | 139 |
| `cap.clustered-row-storage` | native (I: `m30`) | native (I: `y35`) | partial (I: `p186`) | native (I: `s40`) | native (I: `o61`) | 140 |
| `cap.table-cluster-storage` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `o61`) | 141 |
| `cap.columnar-storage` | native (I: `m40`) | pending (P: no specific source; see register) | pending (I: `p46`) | native (I: `s42`, `s51`) | partial (I: `o70`) | 142 |
| `cap.memory-optimized-storage` | native (I: `m40`) | native (I: `y43`) | pending (P: no specific source; see register) | native (I: `s55`) | partial (I: `o70`) | 143 |
| `cap.tablespace` | native (I: `m44`) | native (I: `y48`) | native (I: `p46`) | equivalent (I: `s53`) | native (I: `o65`) | 144 |
| `cap.large-object-storage` | native (I: `m11`, `m44`) | native (I: `y12`, `y46`) | native (I: `p50`) | native (I: `s57`) | native (I: `o68`) | 145 |
| `cap.table-storage-options` | native (I: `m44`) | native (I: `y46`, `y48`) | native (I: `p46`, `p50`) | native (I: `s53`, `s63`, `s65`) | native (I: `o65`, `o72`) | 146 |
| `cap.storage-compression` | native (I: `m16`, `m42`, `m44`) | native (I: `y46`) | native (I: `p22`, `p50`) | native (I: `s63`) | native (I: `o68`, `o70`) | 147 |
| `cap.storage-deduplication` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `o68`) | 148 |
| `cap.object-create` | native (I: `m118`) | native (I: `y139`, `A-NORMALIZE`) | native (I: `p173`) | native (I: `s91`) | native (I: `o98`, `o72`) | 149 |
| `cap.object-alter` | native (I: `m118`) | native (I: `y139`) | native (I: `p173`) | native (I: `s91`) | native (I: `o72`) | 150 |
| `cap.object-drop` | native (I: `m118`) | native (I: `y139`) | native (I: `p173`) | pending (P: no specific source; see register); R26 | native (I: `o130`) | 151 |
| `cap.object-rename` | native (I: `m118`) | native (I: `y139`) | pending (P: no specific source; see register); R25 | native (D: `D-SRENAME`) | native (I: `o89`) | 152 |
| `cap.table-clone-definition` | native (I: `m118`) | native (I: `y139`) | native (P: no specific source; see register); R23 | partial (I: `s176`) | partial (I: `o72`) | 153 |
| `cap.table-create-as-query` | native (I: `m118`) | native (I: `y139`) | native (P: no specific source; see register); R24 | native (I: `s176`) | native (I: `o72`) | 154 |
| `cap.edition-based-object-evolution` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `o113`) | 155 |

## INTEGRITY

Original mechanism and condition notes: [block A](evidence-a6/ARP-A2E5BIS-A6.4A-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.primary-key` | native (I: `m25`) | native (I: `y27`, `A-GIPK`) | native (I: `p28`) | native (I: `s33`) | native (I: `o36`) | 161 |
| `cap.unique-constraint` | native (I: `m25`, `A-NULL`) | native (I: `y27`, `A-NULL`) | native (I: `p28`, `p34`, `A-NULL`) | native (I: `s33`, `s37`, `A-NULL`) | native (I: `o36`, `o41`, `A-NULL`) | 162 |
| `cap.conditional-uniqueness` | emulable (I: `m19`, `m25`, `m30`) | emulable (D: `D-YINDEX`) | native (I: `p34`) | native (I: `s37`) | equivalent (I: `o51`) | 163 |
| `cap.not-null-constraint` | native (I: `m25`) | native (I: `y27`) | native (I: `p28`, `p30`) | native (I: `s33`) | native (I: `o36`) | 164 |
| `cap.foreign-key` | native (I: `m26`) | native (I: `y27`, `y29`) | native (I: `p28`, `p32`) | native (I: `s35`) | native (I: `o36`) | 165 |
| `cap.referential-action` | native (I: `m26`, `m28`) | native (I: `y29`) | native (I: `p32`) | native (I: `s35`) | partial (I: `o39`) | 166 |
| `cap.check-constraint` | native (I: `m25`) | native (I: `y27`) | native (I: `p28`) | native (I: `s33`) | native (I: `o36`) | 167 |
| `cap.exclusion-constraint` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (D: `p28`, `p34`, `D-P18`) | pending (P: no specific source; see register) | unavailable (I: `o41`) | 168 |
| `cap.cross-table-assertion` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (D: `A-ASSERT`, `D-OASSERT`) | 169 |
| `cap.constraint-enforcement-control` | native (I: `m29`) | native (I: `y27`, `A-FKCHECK`) | native (D: `p30`, `D-P18`) | native (I: `s38`) | native (I: `o45`) | 170 |
| `cap.constraint-validation-control` | partial (I: `m29`) | partial (D: `y29`, `A-FKCHECK`, `D-YFK`) | native (I: `p30`) | native (I: `s38`) | native (I: `o45`) | 171 |
| `cap.constraint-deferral` | pending (P: no specific source; see register) | unavailable (I: `y27`, `y29`) | native (I: `p28`) | unavailable (I: `s33`) | native (I: `o43`) | 172 |
| `cap.constraint-inheritance` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p30`, `p48`) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | 173 |
| `cap.constraint-optimizer-trust` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | partial (I: `p30`) | native (I: `s38`) | native (I: `o45`) | 174 |
| `cap.foreign-table-integrity-declaration` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (D: `p53`, `A-FOREIGN`, `D-PFOREIGN`) | pending (P: no specific source; see register) | native (P: no specific source; see register); R27 | 175 |
| `cap.constraint-index-association` | native (I: `m26`) | native (I: `y29`, `y35`) | native (I: `p28`, `p32`) | native (I: `s33`, `s40`) | native (I: `o43`, `o55`) | 176 |

## INDEX

Original mechanism and condition notes: [block B](evidence-a6/ARP-A2E5BIS-A6.4B-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.index` | native (D: `m30`, `D-B-MCREATE`) | native (I: `y32`) | native (I: `p36`) | native (I: `s40`, `s42`) | native (I: `o48`) | 62 |
| `cap.composite-index` | native (D: `m30`, `D-B-MCREATE`) | native (I: `y32`) | native (D: `p36`, `D-B-PINDEX`) | native (I: `s40`) | native (I: `o48`) | 63 |
| `cap.prefix-index` | native (D: `m30`, `D-B-MCREATE`) | native (I: `y32`) | emulable (D: `D-B-PINDEX`) | emulable (D: `D-B-SCOMPUTED`) | emulable (D: `o48`, `D-B-OPREFIX`) | 64 |
| `cap.expression-index` | equivalent (I: `m30`, `m19`) | native (I: `y32`) | native (D: `p36`, `D-B-PINDEX`) | equivalent (I: `s40`) | native (I: `o26`, `o48`) | 65 |
| `cap.predicate-index` | pending (I: `m19`, `m30`) | unavailable (I: `y32`) | native (D: `p34`, `p36`, `D-B-PINDEX`) | native (I: `s40`) | partial (I: `o51`) | 66 |
| `cap.covering-index` | unavailable (I: `m30`); R28 | unavailable (I: `y32`) | native (D: `p36`, `D-B-PINDEX`) | native (I: `s40`) | unavailable (I: `o51`) | 67 |
| `cap.index-optimizer-exclusion` | native (D: `m32`, `m159`, `D-B-MIGN`) | native (D: `y32`, `D-B-YDIS`) | unavailable (I: `p36`) | pending (I: `s40`) | native (I: `o53`) | 68 |
| `cap.index-disable` | partial (D: `D-B-MDIS`) | partial (D: `D-B-YDIS`) | pending (P: no specific source; see register) | native (I: `s40`) | native (I: `o53`) | 69 |
| `cap.columnstore-index` | pending (I: `m40`) | pending (P: no specific source; see register) | pending (I: `p46`) | native (I: `s42`, `s63`) | partial (I: `o70`) | 70 |
| `cap.fulltext-index` | native (I: `m30`, `m91`) | native (I: `y32`, `y103`) | native (I: `p127`) | native (I: `s42`, `s144`) | native (I: `o154`) | 71 |
| `cap.spatial-index` | native (I: `m30`, `m83`) | native (I: `y32`, `y94`) | native (I: `p117`) | native (I: `s42`, `s132`) | native (I: `o141`) | 72 |
| `cap.xml-index` | pending (I: `m88`) | pending (I: `y101`) | pending (I: `p125`) | native (I: `s42`, `s134`) | native (I: `o144`) | 73 |
| `cap.json-index` | equivalent (I: `m86`) | native (I: `y32`, `y97`) | native (I: `p120`) | native (D: `s42`, `s136`, `s138`, `A-SQLJSON`, `D-B-SJSON`) | native (I: `o146`) | 74 |
| `cap.multi-valued-index` | pending (I: `m86`) | native (I: `y32`, `y97`) | native (D: `D-B-PGIN`) | partial (I: `s138`); R29 | native (I: `o146`) | 75 |
| `cap.vector-index` | native (D: `m89`, `A-VECTOR`, `D-B-MVECTOR`) | unavailable (I: `y101`) | native (I: `p129`) | native (D: `s42`, `s141`, `A-SQLVECTOR`, `D-B-SVECTOR`) | native (I: `o151`) | 76 |
| `cap.index-operator-class` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (D: `p36`, `D-B-PINDEX`) | pending (P: no specific source; see register) | equivalent (I: `o48`) | 77 |
| `cap.index-storage-options` | native (D: `m30`, `m44`, `D-B-MCREATE`) | native (I: `y48`) | native (D: `p36`, `D-B-PINDEX`) | native (I: `s44`) | native (I: `o48`, `o53`) | 78 |
| `cap.index-online-maintenance` | native (D: `m118`, `D-B-MCREATE`) | native (D: `D-B-YONLINE`) | native (D: `p36`, `p66`, `p173`, `D-B-PINDEX`) | native (I: `s44`, `s202`) | native (I: `o53`, `o89`) | 79 |
| `cap.index-rebuild` | equivalent (D: `m118`, `D-B-MCREATE`) | equivalent (D: `D-B-YONLINE`) | native (I: `p36`, `p186`) | native (I: `s202`) | native (I: `o89`) | 80 |
| `cap.automatic-index-management` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | unavailable (D: `D-B-SAUTO`) | native (I: `o53`, `o228`) | 81 |

## PARTITION

Original mechanism and condition notes: [block B](evidence-a6/ARP-A2E5BIS-A6.4B-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.partitioning` | native (I: `m47`) | native (I: `y56`) | native (I: `p61`) | native (I: `s72`) | native (I: `o81`) | 87 |
| `cap.subpartitioning` | native (I: `m47`) | native (I: `y56`) | native (D: `p61`, `D-B-PHYBRID`) | unavailable (I: `s72`) | native (I: `o81`) | 88 |
| `cap.partition-boundary-control` | native (I: `m47`) | native (I: `y56`) | native (I: `p61`) | native (I: `s74`) | native (I: `o84`) | 89 |
| `cap.automatic-partition-creation` | partial (I: `m77`) | unavailable (I: `y56`) | unavailable (I: `p61`) | unavailable (I: `s83`); R30 | native (I: `o81`) | 90 |
| `cap.partition-routing` | native (D: `m47`, `D-B-MPART`) | native (D: `y56`, `D-B-YPARTSEL`) | native (D: `p69`, `D-B-PHYBRID`) | native (I: `s76`) | native (I: `o84`) | 91 |
| `cap.partition-pruning` | native (D: `D-B-MPART`) | native (D: `y56`, `D-B-YPART`) | native (I: `p71`) | native (I: `s76`) | native (I: `o91`) | 92 |
| `cap.partition-explicit-access` | native (D: `D-B-MPART`) | native (D: `y56`, `D-B-YPARTSEL`) | native (D: `p69`, `D-B-PHYBRID`) | partial (I: `s76`) | native (I: `o91`) | 93 |
| `cap.partition-index-alignment` | partial (I: `m49`) | partial (I: `y59`) | partial (I: `p63`, `p66`) | native (I: `s78`) | native (I: `o86`) | 94 |
| `cap.partition-indexing-control` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | equivalent (D: `p63`, `D-B-PHYBRID`) | pending (P: no specific source; see register) | native (D: `o86`, `D-B-OPARTIDX`, `D-B-OPARTTABLE`) | 95 |
| `cap.partition-lifecycle` | native (I: `m51`) | native (I: `y56`) | native (D: `p63`, `D-B-PHYBRID`) | native (I: `s80`, `s83`) | native (I: `o89`) | 96 |
| `cap.partition-exchange` | native (I: `m51`) | native (I: `y56`) | equivalent (D: `p63`, `D-B-PHYBRID`) | equivalent (I: `s80`) | native (I: `o89`) | 97 |
| `cap.partition-storage-options` | native (I: `m47`) | native (I: `y63`, `y46`, `y48`) | native (D: `p63`, `p46`, `D-B-PHYBRID`) | native (I: `s72`, `s83`) | native (I: `o84`, `o91`) | 98 |
| `cap.partitioned-view` | unavailable (I: `m56`); R31 | pending (I: `y67`) | pending (I: `p77`) | native (I: `s85`) | pending (I: `o98`) | 99 |
| `cap.hybrid-partition-storage` | unavailable (D: `D-B-MLIMIT`) | unavailable (D: `y41`, `y59`, `D-B-YLIMIT`) | native (D: `D-B-PHYBRID`) | pending (P: no specific source; see register) | native (I: `o61`, `o81`) | 100 |
| `cap.partition-wise-execution` | pending (D: `D-B-MPART`) | pending (I: `y56`) | native (D: `D-B-PWISE`) | pending (I: `s76`) | native (I: `o91`) | 101 |

## PROGRAM

Original mechanism and condition notes: [block B](evidence-a6/ARP-A2E5BIS-A6.4B-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.stored-function` | native (I: `m58`, `m60`) | native (I: `y69`) | native (I: `p82`, `p85`) | native (I: `s97`) | native (I: `o103`) | 107 |
| `cap.stored-procedure` | native (I: `m58`) | native (I: `y69`) | native (I: `p82`, `p88`) | native (I: `s95`) | native (I: `o103`) | 108 |
| `cap.user-defined-aggregate` | native (I: `m58`) | native (D: `D-B-YUDF`) | native (I: `p93`) | native (I: `s97`) | native (I: `o208`) | 109 |
| `cap.external-routine` | native (I: `m58`) | native (I: `y69`) | native (I: `p85`) | native (I: `s95`, `s97`, `s101`) | native (I: `o106`) | 110 |
| `cap.routine-overloading` | pending (I: `m61`) | unavailable (I: `y69`) | native (I: `p82`) | unavailable (I: `s95`) | native (I: `o103`) | 111 |
| `cap.routine-package` | native (D: `m61`, `D-B-MPACKAGE`, `D-B-MPACKBODY`) | unavailable (I: `y69`) | unavailable (I: `p82`) | unavailable (I: `s95`) | native (I: `o103`) | 112 |
| `cap.routine-parameter` | native (I: `m58`) | native (I: `y69`) | native (I: `p82`) | native (I: `s95`) | native (I: `o103`) | 113 |
| `cap.routine-result` | native (I: `m58`) | native (I: `y69`) | native (I: `p82`) | native (I: `s95`, `s97`) | native (I: `o106`, `o103`) | 114 |
| `cap.routine-language` | native (I: `m58`, `m61`) | native (I: `y69`) | native (I: `p85`) | native (I: `s101`) | native (I: `o103`) | 115 |
| `cap.routine-exception-handling` | native (I: `m58`) | native (I: `y69`) | native (I: `p82`, `p88`) | native (I: `s101`, `s187`) | native (I: `o103`) | 116 |
| `cap.routine-execution-properties` | native (I: `m60`) | native (I: `y75`, `y69`, `y112`) | native (I: `p85`, `p88`) | native (I: `s97`, `s91`, `s22`) | native (I: `o103`) | 117 |
| `cap.dml-trigger` | native (I: `m62`) | native (I: `y72`) | native (I: `p90`) | native (I: `s99`) | native (I: `o108`) | 118 |
| `cap.event-trigger` | pending (I: `m62`, `m64`) | pending (I: `y72`) | native (I: `p93`) | native (I: `s99`) | native (I: `o108`) | 119 |
| `cap.statement-rewrite-rule` | pending (I: `m56`, `m62`) | pending (I: `y67`, `y72`) | native (I: `p77`, `p93`) | pending (I: `s99`) | pending (I: `o108`) | 120 |
| `cap.dynamic-sql` | native (I: `m58`, `m116`) | native (I: `y69`) | native (I: `p82`) | native (I: `s101`) | native (I: `o110`) | 121 |
| `cap.sql-macro` | pending (I: `m58`) | pending (I: `y69`) | pending (I: `p82`) | pending (I: `s97`) | native (D: `o106`, `o208`, `D-B-OMACRO`) | 122 |
| `cap.custom-operator` | pending (I: `m58`) | pending (I: `y69`) | native (I: `p93`) | pending (P: no specific source; see register) | native (D: `D-B-OOPER`) | 123 |
| `cap.scheduled-job` | native (I: `m64`) | native (I: `y75`) | unavailable (I: `p95`) | native (I: `s103`) | native (I: `o112`) | 124 |
| `cap.durable-message-queue` | emulable (I: `m112`, `m114`, `m64`) | emulable (I: `y75`, `y134`) | emulable (I: `p95`, `p164`, `p167`) | native (I: `s103`) | native (I: `o112`, `o238`) | 125 |
| `cap.event-notification` | pending (I: `m64`) | pending (I: `y75`) | native (D: `p95`, `D-B-PLISTEN`) | native (D: `D-B-SNOTIFY`) | native (I: `o112`) | 126 |
| `cap.routine-dependency-management` | partial (I: `m66`) | partial (I: `y78`) | native (I: `p96`) | native (I: `s91`, `s105`) | native (I: `o98`, `o114`) | 127 |

## QUERY

Original mechanism and condition notes: [block C](evidence-a6/ARP-A2E5BIS-A6.4C-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.projection` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o204`) | 63 |
| `cap.predicate` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o204`) | 64 |
| `cap.subquery` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o204`) | 65 |
| `cap.inner-join` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o204`) | 66 |
| `cap.left-right-outer-join` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o204`) | 67 |
| `cap.full-outer-join` | emulable (I: `m108`) | emulable (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o204`) | 68 |
| `cap.cross-join` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o204`) | 69 |
| `cap.lateral-join` | pending (I: `m108`) | native (I: `y127`) | native (I: `p159`) | equivalent (I: `s174`) | native (I: `o204`) | 70 |
| `cap.set-union` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o204`) | 71 |
| `cap.set-intersection` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | partial (I: `s174`) | native (I: `o204`) | 72 |
| `cap.set-difference` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | partial (I: `s174`) | native (I: `o204`) | 73 |
| `cap.distinct` | native (I: `m108`) | native (I: `y127`) | native (D: `p159`, `D-C-PSELECT`) | native (I: `s174`) | native (I: `o204`) | 74 |
| `cap.grouping` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o208`) | 75 |
| `cap.aggregate-function` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o208`) | 76 |
| `cap.grouping-sets` | partial (I: `m108`) | partial (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o208`) | 77 |
| `cap.ordered-aggregation` | native (D: `D-C-MAGG`) | native (D: `D-C-YAGG`) | native (I: `p159`) | native (D: `D-C-SAGG`) | native (I: `o208`) | 78 |
| `cap.window-function` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o208`) | 79 |
| `cap.common-table-expression` | native (D: `m108`, `A-MARIACTE`, `D-C-MUPDATE`) | native (I: `y127`) | native (D: `p159`, `D-C-PWITH`) | native (I: `s174`) | native (I: `o204`) | 80 |
| `cap.recursive-query` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o204`) | 81 |
| `cap.ordering` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o206`) | 82 |
| `cap.offset-pagination` | native (I: `m108`) | native (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o206`) | 83 |
| `cap.keyset-pagination` | emulable (I: `m108`) | emulable (I: `y127`) | emulable (D: `p159`, `D-C-PSELECT`) | emulable (I: `s174`) | emulable (I: `o206`) | 84 |
| `cap.sampling` | pending (I: `m108`) | pending (I: `y127`) | native (I: `p159`) | native (I: `s174`) | native (I: `o208`) | 85 |
| `cap.pivot` | emulable (I: `m108`) | emulable (I: `y127`) | emulable (I: `p159`) | native (I: `s174`) | native (I: `o208`) | 86 |
| `cap.unpivot` | emulable (I: `m108`) | emulable (I: `y127`) | emulable (I: `p159`) | native (I: `s174`) | native (I: `o208`) | 87 |
| `cap.row-pattern-matching` | pending (I: `m108`) | pending (I: `y127`) | pending (I: `p159`) | pending (I: `s174`) | native (I: `o208`) | 88 |
| `cap.relational-model-calculation` | pending (I: `m108`) | pending (I: `y127`) | pending (I: `p159`) | pending (I: `s174`) | native (I: `o208`) | 89 |
| `cap.regular-expression` | native (I: `m91`) | native (I: `y103`) | native (D: `D-C-PREGEX`) | native (I: `s146`) | native (I: `o208`) | 90 |
| `cap.fuzzy-string-matching` | pending (I: `m91`) | pending (I: `y103`) | native (I: `p127`) | native (I: `s146`, `A-SQLFUZZY`) | native (I: `o154`) | 91 |
| `cap.prepared-statement` | native (I: `m116`) | native (I: `y136`) | native (I: `p175`) | native (I: `s190`) | native (I: `o110`) | 92 |
| `cap.cursor` | native (I: `m58`) | native (I: `y69`) | native (I: `p175`) | native (I: `s101`) | native (I: `o106`) | 93 |
| `cap.multiple-result-sets` | native (I: `m58`, `m116`) | native (I: `y69`, `y136`) | partial (I: `p82`, `p175`) | native (I: `s95`, `s190`) | native (I: `o106`) | 94 |
| `cap.remote-query` | native (I: `m40`) | native (I: `y41`) | native (I: `p53`) | native (I: `s61`, `s212`) | native (I: `o111`) | 95 |

## MUTATION

Original mechanism and condition notes: [block C](evidence-a6/ARP-A2E5BIS-A6.4C-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.insert` | native (I: `m110`) | native (I: `y130`) | native (D: `p162`, `D-C-PINSERT`) | native (I: `s176`) | native (D: `o199`, `D-C-OINSERT`) | 101 |
| `cap.multi-table-insert` | emulable (I: `m110`, `m112`) | emulable (I: `y130`, `y132`) | equivalent (D: `p159`, `p162`, `D-C-PWITH`) | emulable (I: `s176`, `s180`) | native (D: `o199`, `D-C-OINSERT`) | 102 |
| `cap.update` | native (I: `m110`) | native (I: `y130`) | native (I: `p162`) | native (I: `s176`) | native (I: `o199`) | 103 |
| `cap.delete` | native (I: `m110`) | native (I: `y130`) | native (I: `p162`) | native (I: `s176`) | native (I: `o199`) | 104 |
| `cap.multi-table-mutation` | native (I: `m110`) | native (I: `y130`) | equivalent (D: `p162`, `D-C-PWITH`) | emulable (I: `s176`, `s180`) | emulable (I: `o199`, `o192`) | 105 |
| `cap.truncate` | native (I: `m118`) | native (I: `y139`) | native (I: `p162`) | native (I: `s80`) | native (I: `o72`) | 106 |
| `cap.conflict-target-upsert` | partial (I: `m110`) | partial (D: `y130`, `D-C-YUPSERT`) | native (D: `p162`, `D-C-PINSERT`) | emulable (I: `s176`) | emulable (I: `o199`) | 107 |
| `cap.merge` | pending (I: `m110`) | unavailable (I: `y130`) | native (D: `p162`, `D-C-PISO`) | native (I: `s176`) | native (D: `o199`, `D-C-OMERGE`) | 108 |
| `cap.replace-on-conflict` | native (D: `m110`, `D-C-MREPLACE`) | native (I: `y130`) | emulable (I: `p162`, `p164`) | emulable (I: `s176`, `s180`) | emulable (I: `o199`, `o192`) | 109 |
| `cap.ignore-mutation-error` | native (I: `m110`) | native (D: `y130`, `D-C-YUPSERT`) | partial (D: `p162`, `D-C-PCOPY`) | partial (I: `s44`) | native (I: `o211`) | 110 |
| `cap.insert-returning` | native (D: `m110`, `A-RETURN`, `D-C-MINSERT`) | unavailable (I: `y130`) | native (D: `p162`, `A-RETURN`, `D-C-PRETURN`) | equivalent (D: `s178`, `A-RETURN`, `D-C-SOUTPUT`) | native (D: `o202`, `D-C-OINSERT`) | 111 |
| `cap.update-returning` | unavailable (D: `m110`, `A-RETURN`, `D-C-MUPDATE`) | unavailable (I: `y130`) | native (D: `p162`, `A-RETURN`, `D-C-PRETURN`) | equivalent (D: `s178`, `A-RETURN`, `D-C-SOUTPUT`) | native (I: `o202`) | 112 |
| `cap.delete-returning` | native (D: `m110`, `A-RETURN`, `D-C-MDELETE`) | unavailable (I: `y130`) | native (D: `p162`, `A-RETURN`, `D-C-PRETURN`) | equivalent (D: `s178`, `A-RETURN`, `D-C-SOUTPUT`) | native (I: `o202`) | 113 |
| `cap.merge-returning` | pending (I: `m110`) | unavailable (I: `y130`) | native (D: `p162`, `D-C-PRETURN`) | equivalent (D: `s178`, `D-C-SOUTPUT`) | native (D: `o202`, `D-C-OMERGE`) | 114 |
| `cap.replace-returning` | native (D: `m110`, `A-RETURN`, `D-C-MREPLACE`) | unavailable (I: `y130`) | pending (I: `A-RETURN`, `p162`) | pending (I: `A-RETURN`, `s176`) | pending (I: `o202`) | 115 |
| `cap.generated-value-retrieval` | native (I: `m116`) | native (D: `y20`, `y136`, `D-C-YUPSERT`) | native (D: `p162`, `D-C-PRETURN`) | native (D: `s18`, `D-C-SOUTPUT`) | native (I: `o202`) | 116 |
| `cap.affected-row-count` | native (I: `m116`) | native (D: `y136`, `D-C-YUPSERT`) | native (I: `p162`, `p175`) | native (I: `s178`) | native (I: `o215`) | 117 |
| `cap.bulk-load` | native (I: `m110`) | native (I: `y130`) | native (D: `p175`, `D-C-PCOPY`) | native (D: `s176`, `D-C-SBULK`) | native (I: `o199`) | 118 |
| `cap.bulk-bind-mutation` | pending (I: `m110`, `m116`) | pending (I: `y130`, `y136`) | pending (I: `p175`) | native (I: `s59`, `s176`) | native (I: `o199`, `o211`, `o213`) | 119 |
| `cap.partial-value-update` | native (I: `m86`) | native (I: `y97`) | native (I: `p120`) | native (I: `s57`, `s136`) | native (I: `o146`) | 120 |
| `cap.mutation-error-logging` | partial (I: `m110`) | partial (I: `y130`) | partial (D: `p175`, `D-C-PCOPY`) | partial (D: `s176`, `D-C-SBULK`) | native (D: `o211`, `D-C-OINSERT`) | 121 |

## TRANSACTION

Original mechanism and condition notes: [block C](evidence-a6/ARP-A2E5BIS-A6.4C-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.transaction-lifecycle` | native (I: `m112`) | native (I: `y132`) | native (I: `p164`) | native (I: `s180`) | native (I: `o192`) | 127 |
| `cap.savepoint` | native (I: `m112`) | native (I: `y132`) | native (I: `p164`) | native (I: `s180`) | native (I: `o192`) | 128 |
| `cap.nested-transaction` | emulable (I: `m112`) | emulable (I: `y132`) | partial (I: `p164`) | partial (I: `s180`) | emulable (I: `o192`) | 129 |
| `cap.autonomous-transaction` | pending (I: `m112`) | pending (I: `y132`) | unavailable (I: `p82`) | pending (I: `s180`) | native (I: `o108`, `o192`) | 130 |
| `cap.read-only-transaction` | native (I: `m112`) | native (I: `y132`) | native (I: `p164`) | pending (I: `s182`) | native (I: `o195`) | 131 |
| `cap.transaction-isolation` | native (I: `m114`) | native (I: `y134`) | native (D: `p164`, `D-C-PISO`) | native (I: `s182`) | native (I: `o195`) | 132 |
| `cap.multiversion-concurrency` | native (I: `m42`) | native (I: `y43`, `y134`) | native (I: `p164`) | native (I: `s182`) | native (I: `o195`) | 133 |
| `cap.transaction-consistent-snapshot` | native (I: `m112`) | native (I: `y132`) | native (D: `p164`, `D-C-PISO`) | native (I: `s182`) | native (I: `o195`) | 134 |
| `cap.transaction-locking` | native (I: `m114`) | native (I: `y134`) | native (I: `p167`) | native (I: `s184`) | native (I: `o197`) | 135 |
| `cap.explicit-row-lock` | native (I: `m114`) | native (I: `y134`) | native (I: `p167`) | equivalent (D: `s184`, `D-C-SHINT`) | native (I: `o197`) | 136 |
| `cap.lock-wait-policy` | native (I: `m114`) | native (I: `y134`) | native (I: `p167`) | partial (D: `s184`, `D-C-SHINT`) | native (I: `o197`) | 137 |
| `cap.advisory-lock` | native (I: `m114`) | native (I: `y134`) | native (I: `p167`) | native (I: `s184`) | native (I: `o197`) | 138 |
| `cap.optimistic-concurrency` | emulable (I: `m110`, `m116`) | emulable (I: `y130`, `y136`) | emulable (I: `p162`, `p167`) | native (I: `s24`, `s55`, `s187`) | emulable (I: `o29`, `o149`) | 139 |
| `cap.deadlock-detection` | native (I: `m114`) | native (D: `y134`, `D-C-YERROR`) | native (I: `p169`) | native (I: `s184`) | native (I: `o197`) | 140 |
| `cap.transaction-error-state` | native (I: `m116`) | native (D: `y136`, `D-C-YERROR`) | native (I: `p169`) | native (I: `s187`) | native (I: `o215`) | 141 |
| `cap.distributed-transaction` | native (I: `m112`) | native (I: `y132`) | native (I: `p171`) | native (I: `s180`) | native (I: `o192`) | 142 |
| `cap.transactional-ddl` | partial (I: `m118`) | partial (I: `y118`, `y139`) | native (I: `p173`) | native (I: `s180`) | partial (I: `o192`) | 143 |

## TEMPORAL

Original mechanism and condition notes: [block D](evidence-a6/ARP-A2E5BIS-A6.4D-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.temporal-arithmetic` | native (I: `m13`) | native (I: `y83`) | native (I: `p102`, `p110`) | native (I: `s125`) | native (I: `o133`) | 64 |
| `cap.time-zone-conversion` | native (I: `m13`, `m96`) | native (I: `y14`, `y83`) | native (I: `p102`, `p110`) | native (I: `s125`) | native (I: `o16`, `o133`) | 65 |
| `cap.database-clock` | native (I: `m71`) | native (I: `y83`) | native (I: `p110`) | native (I: `s115`, `s125`) | native (I: `o121`, `o133`) | 66 |
| `cap.range-operations` | emulable (I: `m74`, `m108`) | emulable (I: `y83`, `y127`) | native (I: `p102`) | emulable (I: `s119`, `s174`) | emulable (I: `o127`, `o204`) | 67 |
| `cap.system-versioning` | native (D: `m71`, `D-D-MSYSTEM`) | emulable (I: `y85`, `y87`) | emulable (I: `p107`) | native (I: `s113`, `s115`, `s117`) | equivalent (I: `o121`, `o124`) | 68 |
| `cap.application-period` | native (D: `m74`, `D-D-MAPP`) | emulable (I: `y85`, `y87`) | partial (I: `p105`) | emulable (I: `s119`) | native (I: `o127`) | 69 |
| `cap.temporal-nonoverlap` | native (D: `m74`, `D-D-MAPP`) | emulable (I: `y85`) | native (D: `p34`, `p105`, `D-D-PCREATE`) | emulable (I: `s119`) | emulable (I: `o127`) | 70 |
| `cap.temporal-foreign-key` | pending (P: no specific source; see register) | emulable (I: `y85`, `y87`) | native (D: `p34`, `p105`, `D-D-PCREATE`) | emulable (I: `s119`) | emulable (I: `o127`) | 71 |
| `cap.portion-of-period-mutation` | native (D: `m74`, `D-D-MAPP`) | emulable (I: `y85`) | emulable (I: `p107`) | emulable (I: `s119`) | emulable (I: `o127`) | 72 |
| `cap.bitemporal-data` | native (D: `m38`, `m76`, `D-D-MSYSTEM`) | emulable (I: `y85`) | emulable (I: `p107`) | emulable (I: `s121`) | equivalent (I: `o127`) | 73 |
| `cap.system-time-query` | native (D: `m73`, `D-D-MSYSTEM`) | emulable (I: `y85`) | emulable (I: `p107`) | native (I: `s115`) | equivalent (I: `o121`, `o124`) | 74 |
| `cap.valid-time-query` | equivalent (I: `m74`) | emulable (I: `y85`, `y87`) | equivalent (I: `p102`, `p107`) | emulable (I: `s119`, `s121`) | native (I: `o127`) | 75 |
| `cap.historical-snapshot-query` | partial (I: `m71`, `m73`) | unavailable (I: `y87`) | unavailable (I: `p107`) | partial (I: `s115`) | native (I: `o121`, `o124`) | 76 |
| `cap.historical-transaction-query` | partial (I: `m79`) | partial (I: `y152`) | partial (I: `p194`) | partial (I: `s122`) | native (I: `o121`, `o124`) | 77 |
| `cap.history-retention` | native (D: `m71`, `m77`, `m161`, `D-D-MSYSTEM`) | emulable (I: `y87`) | emulable (I: `p107`) | native (I: `s117`, `s119`) | native (I: `o124`) | 78 |
| `cap.history-storage-management` | native (I: `m77`) | emulable (I: `y87`) | emulable (I: `p107`) | native (I: `s117`) | native (I: `o124`) | 79 |
| `cap.historical-export` | native (D: `m77`, `m161`, `D-D-MDUMP`) | emulable (I: `y87`, `y162`) | emulable (I: `p107`, `p198`) | partial (I: `s113`, `s205`) | pending (P: no specific source; see register) | 80 |
| `cap.immutable-data` | emulable (I: `m97`, `m62`) | emulable (I: `y112`, `y72`) | emulable (I: `p137`, `p90`) | native (I: `s122`) | native (I: `o65`, `o131`) | 81 |
| `cap.tamper-evident-history` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `s122`) | native (I: `o131`) | 82 |

## SPECIALIZED

Original mechanism and condition notes: [block D](evidence-a6/ARP-A2E5BIS-A6.4D-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.json-validation` | native (I: `m86`) | native (I: `y97`) | native (I: `p120`, `p123`) | native (I: `s136`) | native (I: `o146`) | 88 |
| `cap.json-schema-validation` | native (D: `D-D-MJSCHEMA`) | native (D: `y97`, `D-D-YSCHEMA`) | emulable (I: `p123`) | emulable (I: `s136`) | native (D: `o146`, `D-D-OJSCHEMA`) | 89 |
| `cap.json-query` | native (I: `m86`) | native (I: `y97`) | native (I: `p120`, `p123`) | native (I: `s136`) | native (I: `o146`) | 90 |
| `cap.json-construction` | native (I: `m86`) | native (I: `y97`) | native (I: `p123`) | native (I: `s136`) | native (I: `o146`) | 91 |
| `cap.json-mutation` | native (I: `m86`) | native (I: `y97`) | native (I: `p120`) | native (D: `s136`, `s138`, `D-D-SJSON`) | native (I: `o146`) | 92 |
| `cap.json-relational-projection` | native (I: `m86`) | native (I: `y97`) | native (I: `p123`) | equivalent (I: `s136`) | native (I: `o146`) | 93 |
| `cap.json-containment` | native (I: `m86`) | native (I: `y97`) | native (I: `p120`) | native (D: `s136`, `s138`, `D-D-SCONTAINS`) | partial (I: `o146`) | 94 |
| `cap.json-storage-metrics` | partial (I: `m86`) | native (I: `y97`) | partial (I: `p120`) | partial (I: `s138`) | pending (P: no specific source; see register) | 95 |
| `cap.document-relational-duality` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `o149`) | 96 |
| `cap.document-api` | pending (P: no specific source; see register) | native (I: `y167`) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (D: `D-D-OSODA`) | 97 |
| `cap.key-value-operations` | native (I: `m86`) | equivalent (I: `y97`) | native (I: `p125`) | equivalent (I: `s136`) | equivalent (I: `o146`) | 98 |
| `cap.xml-validation` | partial (I: `m88`, `A-XML`) | partial (I: `y101`) | native (I: `p125`) | native (I: `s134`) | native (I: `o144`) | 99 |
| `cap.xml-schema-validation` | pending (I: `m88`, `A-XML`) | unavailable (I: `y101`) | unavailable (I: `p125`) | native (I: `s134`) | native (I: `o144`) | 100 |
| `cap.xml-query` | partial (I: `m88`) | partial (I: `y101`) | native (I: `p125`) | native (I: `s134`) | native (I: `o144`) | 101 |
| `cap.xml-mutation` | partial (I: `m88`) | partial (I: `y101`) | pending (P: no specific source; see register) | native (I: `s134`) | native (D: `D-D-OXML`) | 102 |
| `cap.xml-construction` | emulable (I: `m88`) | emulable (I: `y101`) | native (I: `p125`) | native (I: `s134`) | native (I: `o144`) | 103 |
| `cap.xml-relational-projection` | emulable (I: `m88`, `m108`) | emulable (I: `y101`, `y127`) | native (I: `p125`) | equivalent (I: `s134`) | native (I: `o144`) | 104 |
| `cap.xml-transformation` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `o144`) | 105 |
| `cap.spatial-validation` | partial (D: `m83`, `D-D-MVALID`) | native (I: `y94`) | native (D: `p117`, `D-D-PGVALID`) | native (I: `s132`) | native (I: `o141`) | 106 |
| `cap.spatial-serialization` | native (I: `m83`) | native (I: `y94`) | native (I: `p117`) | native (I: `s132`) | native (I: `o141`) | 107 |
| `cap.spatial-predicate` | native (I: `m83`) | native (I: `y94`) | native (I: `p117`) | native (I: `s132`) | native (I: `o141`) | 108 |
| `cap.spatial-measurement` | native (I: `m83`) | native (I: `y94`) | native (I: `p117`) | native (I: `s132`) | native (I: `o141`) | 109 |
| `cap.spatial-operation` | native (I: `m83`) | native (I: `y94`) | native (I: `p117`) | native (I: `s132`) | native (I: `o141`) | 110 |
| `cap.spatial-transform` | pending (P: no specific source; see register) | native (I: `y94`) | native (D: `p117`, `D-D-PGTRANSFORM`) | unavailable (I: `s132`) | native (I: `o141`) | 111 |
| `cap.spatial-nearest-neighbor` | emulable (I: `m83`, `m108`) | emulable (I: `y94`, `y127`) | native (I: `p117`) | native (D: `s132`, `s174`, `D-D-SNN`) | native (I: `o141`) | 112 |
| `cap.spatial-topology` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p117`) | pending (P: no specific source; see register) | native (I: `o141`) | 113 |
| `cap.raster-operations` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p117`) | pending (P: no specific source; see register) | native (I: `o19`, `o141`) | 114 |
| `cap.vector-distance` | native (D: `m89`, `D-D-MVDIST`) | pending (P: no specific source; see register) | native (D: `p129`, `D-D-PVECTOR`) | native (I: `s141`) | native (I: `o151`) | 115 |
| `cap.vector-exact-search` | native (D: `m89`, `D-D-MVDIST`) | pending (P: no specific source; see register) | native (D: `p129`, `D-D-PVECTOR`) | native (I: `s141`) | native (I: `o151`) | 116 |
| `cap.vector-approximate-search` | native (I: `m89`) | unavailable (I: `y101`) | native (D: `p129`, `D-D-PVECTOR`) | native (D: `s141`, `A-SQLVECTOR`, `D-D-SVECTOR`) | native (I: `o151`) | 117 |
| `cap.embedding-generation` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (I: `p129`) | native (D: `s141`, `D-D-SEMBED`) | native (I: `o151`) | 118 |
| `cap.fulltext-search` | native (I: `m91`) | native (I: `y103`) | native (I: `p127`) | native (I: `s144`) | native (I: `o154`) | 119 |
| `cap.text-analysis` | native (I: `m91`) | native (I: `y103`) | native (I: `p127`) | native (I: `s144`) | native (I: `o154`) | 120 |
| `cap.hierarchy-traversal` | emulable (I: `m108`) | emulable (I: `y127`) | native (D: `p159`, `D-D-PLTREE`) | native (I: `s147`) | native (I: `o156`) | 121 |
| `cap.graph-definition` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `s51`, `s147`) | native (I: `o156`) | 122 |
| `cap.graph-pattern-query` | emulable (I: `m108`) | emulable (I: `y127`) | emulable (I: `p159`) | native (I: `s147`) | native (I: `o156`) | 123 |
| `cap.graph-shortest-path` | emulable (I: `m108`) | emulable (I: `y127`) | emulable (I: `p159`) | native (I: `s147`) | native (D: `o156`, `D-D-OMGRAPH`, `D-D-OPGX`) | 124 |
| `cap.graph-analytics` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `o156`) | 125 |
| `cap.rdf-query` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | unavailable (I: `s147`) | native (I: `o156`) | 126 |

## SECURITY

Original mechanism and condition notes: [block D](evidence-a6/ARP-A2E5BIS-A6.4D-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.principal` | native (I: `m97`) | native (I: `y112`) | native (I: `p137`) | native (I: `s155`) | native (I: `o165`) | 132 |
| `cap.authentication` | native (I: `m97`) | native (I: `y115`) | native (I: `p145`) | native (I: `s155`) | native (I: `o165`) | 133 |
| `cap.account-lifecycle` | native (I: `m97`) | native (I: `y115`) | native (I: `p137`) | native (I: `s155`) | native (I: `o165`) | 134 |
| `cap.role-membership` | native (I: `m97`) | native (I: `y112`) | native (I: `p137`) | native (I: `s155`) | native (I: `o167`) | 135 |
| `cap.privilege-management` | native (I: `m97`) | native (I: `y112`) | native (I: `p137`, `p143`) | native (I: `s157`) | native (I: `o167`) | 136 |
| `cap.effective-permission-check` | partial (I: `m102`) | partial (I: `y121`) | native (I: `p153`) | native (I: `s157`, `s167`) | partial (I: `o186`) | 137 |
| `cap.execution-security-context` | native (I: `m56`, `m97`) | native (I: `y67`, `y112`) | native (I: `p85`, `p143`) | native (I: `s157`) | native (I: `o167`, `o169`) | 138 |
| `cap.row-level-security` | emulable (I: `m99`) | emulable (I: `y112`) | native (D: `p140`, `D-D-PRLS`) | native (D: `s159`, `D-D-SRLS`) | native (I: `o172`) | 139 |
| `cap.column-sensitive-policy` | emulable (I: `m97`, `m99`) | emulable (I: `y112`) | emulable (I: `p137`, `p140`) | partial (I: `s159`) | native (D: `o172`, `D-D-OVPD`) | 140 |
| `cap.data-masking` | emulable (I: `m97`, `m99`) | native (D: `y115`, `D-D-YSEC`) | emulable (I: `p147`) | native (D: `s161`, `D-D-SMASK`) | native (I: `o172`, `o175`) | 141 |
| `cap.transport-encryption` | native (I: `m97`) | native (I: `y115`) | native (I: `p147`) | native (I: `s161`) | native (I: `o175`) | 142 |
| `cap.storage-encryption` | native (D: `m42`, `m100`, `D-D-MKEY`) | native (I: `y46`, `y115`) | equivalent (I: `p147`) | native (I: `s161`) | native (I: `o68`, `o175`) | 143 |
| `cap.client-side-encryption` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `s26`, `s161`) | pending (P: no specific source; see register) | 144 |
| `cap.cryptographic-functions` | native (I: `m100`) | native (D: `y115`, `D-D-YSEC`) | native (I: `p147`) | native (I: `s161`) | native (I: `o175`) | 145 |
| `cap.key-management` | native (D: `m100`, `D-D-MKEY`) | native (I: `y115`) | partial (I: `p147`) | native (I: `s161`) | native (I: `o175`) | 146 |
| `cap.security-audit` | native (I: `m100`) | native (D: `y115`, `D-D-YAUDIT`) | native (I: `p149`) | native (I: `s163`) | native (I: `o177`) | 147 |
| `cap.sql-firewall` | pending (P: no specific source; see register) | native (D: `y115`, `D-D-YFIRE`) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (D: `A-FIREWALL`, `D-D-OFIRE`) | 148 |
| `cap.security-label` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p147`) | partial (I: `s164`) | native (I: `o172`) | 149 |

## METADATA

Original mechanism and condition notes: [block E](evidence-a6/ARP-A2E5BIS-A6.4E-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.catalog-introspection` | native (I: `m33`, `m52`, `m66`, `m79`, `m91`, `m102`) | native (I: `y22`, `y36`, `y51`, `y63`, `y78`, `y89`, `y105`, `y121`, `y141`, `y158`, `y168`) | native (I: `p23`, `p39`, `p55`, `p72`, `p96`, `p112`, `p132`, `p153`, `p177`) | native (I: `s28`, `s46`, `s67`, `s86`, `s105`, `s127`, `s149`, `s167`, `s192`) | native (I: `o31`, `o56`, `o75`, `o93`, `o114`, `o135`, `o159`, `o186`, `o218`, `o240`) | 66 |
| `cap.metadata-visibility-control` | native (I: `m66`, `m163`) | native (I: `y22`, `y121`, `A-GIPK`) | native (I: `p153`) | native (I: `s91`, `s105`, `s222`) | native (I: `o31`, `o247`) | 67 |
| `cap.definition-extraction` | native (I: `m17`, `m33`, `m52`, `m66`, `m161`) | native (I: `y22`, `y118`, `A-NORMALIZE`) | native (I: `p23`, `p39`, `p96`) | native (I: `s105`) | native (I: `o75`, `o114`) | 68 |
| `cap.data-dictionary-serialization` | pending (P: no specific source; see register) | native (I: `y118`) | equivalent (I: `p23`, `p39`) | equivalent (I: `s46`, `s105`) | equivalent (I: `o75`, `o114`) | 69 |
| `cap.object-description` | native (I: `m16`, `m101`) | native (I: `y120`) | native (I: `p149`) | native (I: `s164`) | native (I: `o181`) | 70 |
| `cap.object-annotation` | emulable (I: `m101`) | partial (I: `y120`) | emulable (I: `p149`) | native (I: `s164`) | native (I: `o181`, `A-ANNOTATION`) | 71 |
| `cap.object-dependency-discovery` | partial (I: `m33`, `m66`) | partial (I: `y36`, `y78`) | native (I: `p23`, `p96`) | native (I: `s105`) | native (I: `o114`) | 72 |
| `cap.result-metadata-inference` | native (I: `m116`) | native (I: `y136`) | native (D: `D-E-PPROTO`) | native (I: `s108`) | native (I: `o114`) | 73 |
| `cap.effective-capability-detection` | native (I: `m52`, `m163`) | native (I: `y51`, `y141`) | native (I: `p132`, `p177`) | native (I: `s222`) | native (I: `o240`, `o247`) | 74 |

## OPTIMIZATION

Original mechanism and condition notes: [block E](evidence-a6/ARP-A2E5BIS-A6.4E-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.estimated-plan` | native (I: `m123`) | native (I: `y146`) | native (I: `p182`) | native (I: `s197`) | native (I: `o223`) | 80 |
| `cap.actual-execution-plan` | native (I: `m123`) | native (I: `y146`) | native (I: `p182`) | native (I: `s197`) | native (I: `o223`) | 81 |
| `cap.optimizer-trace` | native (D: `m125`, `D-E-MTRACE`) | native (I: `y146`) | partial (I: `p182`, `p149`) | partial (I: `s197`, `s213`) | partial (I: `o228`) | 82 |
| `cap.optimizer-statistics` | native (I: `m126`) | native (I: `y146`) | native (I: `p184`) | native (I: `s200`) | native (I: `o226`) | 83 |
| `cap.optimizer-control` | native (I: `m128`) | native (I: `y146`) | native (I: `p182`) | native (I: `s197`) | native (I: `o228`) | 84 |
| `cap.plan-cache` | partial (I: `m116`) | partial (I: `y146`) | native (I: `p182`) | native (I: `s197`) | native (I: `o223`) | 85 |
| `cap.result-cache` | native (D: `D-E-MCACHE`) | unavailable (I: `y146`) | emulable (I: `p71`) | emulable (I: `s93`) | native (I: `o103`, `o223`) | 86 |
| `cap.plan-management` | pending (P: no specific source; see register) | partial (I: `y146`) | partial (I: `p182`) | native (I: `s197`) | native (I: `o228`) | 87 |
| `cap.adaptive-execution` | partial (I: `m125`, `m126`) | partial (I: `y146`) | partial (I: `A-PGOPT`) | native (I: `s59`, `s197`) | native (I: `o223`) | 88 |
| `cap.parallel-execution` | pending (P: no specific source; see register) | partial (I: `y46`) | native (I: `p46`, `p182`) | native (I: `s197`) | native (I: `o91`, `o72`) | 89 |
| `cap.jit-execution` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p182`) | partial (I: `s55`, `s95`) | partial (I: `o108`) | 90 |
| `cap.query-rewrite-optimization` | native (I: `m125`, `m128`) | native (I: `y146`) | native (I: `p53`, `p71`) | native (I: `s197`) | native (I: `o223`) | 91 |
| `cap.server-monitoring` | native (I: `m128`, `m142`) | native (I: `y141`, `y146`, `y168`) | native (I: `p177`, `p187`) | native (I: `s192`, `s213`) | native (I: `o218`, `o240`) | 92 |
| `cap.statement-history` | native (I: `m128`) | native (I: `y146`) | native (I: `p149`, `p187`) | native (I: `s200`, `s213`) | native (I: `o223`, `o228`) | 93 |
| `cap.diagnostic-log` | native (I: `m128`) | native (I: `y146`) | native (I: `p149`) | native (I: `s213`) | native (I: `o228`) | 94 |
| `cap.asynchronous-io` | native (D: `D-E-MIO`) | native (D: `D-E-YIO`) | native (D: `A-PGOPT`, `D-E-PIO`) | native (D: `s213`, `D-E-SIO`) | native (D: `o240`, `D-E-OIO`) | 95 |

## RESILIENCE

Original mechanism and condition notes: [block E](evidence-a6/ARP-A2E5BIS-A6.4E-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.transaction-log` | native (I: `m133`) | native (I: `y152`) | native (I: `p189`) | native (I: `s205`) | native (I: `o195`, `o232`) | 101 |
| `cap.physical-replication` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `p189`) | native (I: `s208`) | native (I: `o235`) | 102 |
| `cap.logical-replication` | native (I: `m134`) | native (I: `y152`) | native (I: `p191`) | native (I: `s210`) | native (I: `o238`) | 103 |
| `cap.replication-topology` | native (I: `m134`, `m137`) | native (I: `y152`, `y155`) | native (I: `p189`, `p196`) | native (I: `s208`, `s210`) | native (I: `o235`) | 104 |
| `cap.replication-apply` | native (I: `m134`, `m137`) | native (I: `y152`) | native (I: `p189`, `p191`) | native (I: `s208`, `s210`) | native (I: `o235`) | 105 |
| `cap.replication-filtering` | partial (I: `m134`) | partial (I: `y152`) | native (I: `p191`) | native (I: `s210`) | native (I: `o238`) | 106 |
| `cap.change-data-capture` | native (I: `m136`) | native (I: `y157`) | native (I: `p194`) | native (I: `s210`) | native (I: `o238`) | 107 |
| `cap.change-tracking` | emulable (I: `m133`, `m136`) | emulable (I: `y152`, `y157`) | emulable (I: `p194`) | native (I: `s210`) | emulable (I: `o238`) | 108 |
| `cap.change-event-streaming` | native (D: `D-E-MXCDC`) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (D: `A-SQLSTREAM`, `D-E-SCES`) | pending (P: no specific source; see register) | 109 |
| `cap.high-availability` | native (I: `m137`) | native (I: `y155`) | native (I: `p189`, `p196`) | native (I: `s208`) | native (I: `o235`) | 110 |
| `cap.failover` | partial (D: `m137`, `D-E-MXOV`) | native (I: `y155`) | partial (I: `p189`, `p196`) | native (I: `s208`) | native (I: `o235`) | 111 |
| `cap.read-routing` | native (D: `m137`, `D-E-MXROUTE`) | native (I: `y155`) | equivalent (I: `p196`) | native (I: `s208`) | native (I: `o235`) | 112 |
| `cap.application-replay` | native (D: `D-E-MXROUTE`) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (D: `o235`, `D-E-OREPLAY`) | 113 |
| `cap.logical-backup` | native (I: `m142`) | native (I: `y162`) | native (I: `p198`) | native (I: `s205`) | native (I: `o232`) | 114 |
| `cap.physical-backup` | native (D: `m142`, `D-E-MBACK`, `D-E-MINCR`) | native (I: `y162`) | native (I: `p198`) | native (I: `s205`) | native (I: `o232`) | 115 |
| `cap.backup-validation` | partial (D: `D-E-MBACK`) | partial (I: `y162`) | native (D: `p198`, `D-E-PVERIFY`) | native (D: `s205`, `D-E-SVERIFY`) | native (I: `o232`) | 116 |
| `cap.database-cloning` | equivalent (D: `D-E-MBACK`) | native (D: `y162`, `D-E-YCLONE`) | equivalent (I: `p198`) | equivalent (I: `s205`) | native (I: `o232`) | 117 |
| `cap.restore` | native (I: `m77`, `m142`) | native (I: `y162`) | native (I: `p198`) | native (I: `s205`) | native (I: `o232`) | 118 |
| `cap.crash-recovery` | native (I: `m42`, `m142`) | native (I: `y162`) | native (I: `p44`) | native (I: `s202`, `s205`) | native (I: `o192`, `o232`) | 119 |
| `cap.point-in-time-recovery` | native (D: `m142`, `D-E-MPITR`) | native (I: `y162`) | native (I: `p198`) | native (I: `s205`) | native (I: `o232`) | 120 |
| `cap.object-recovery` | emulable (D: `m142`, `D-E-MPITR`) | emulable (I: `y162`) | emulable (I: `p198`) | emulable (I: `s205`) | native (I: `o130`, `o232`) | 121 |
| `cap.transaction-compensation` | emulable (I: `m133`, `m136`) | emulable (I: `y152`, `y157`) | emulable (I: `p194`) | emulable (I: `s210`) | native (I: `o124`) | 122 |
| `cap.database-snapshot` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | partial (I: `p164`, `p198`) | native (I: `s205`) | partial (I: `o130`) | 123 |

## ADMINISTRATION

Original mechanism and condition notes: [block E](evidence-a6/ARP-A2E5BIS-A6.4E-comparative-matrix.md.txt).

| ID | MariaDB | MySQL | PostgreSQL | SQL Server | Oracle | Original line |
| --- | --- | --- | --- | --- | --- | ---: |
| `cap.configuration-management` | native (I: `m96`, `m142`) | native (I: `y110`, `y165`) | native (I: `p200`) | native (I: `s190`) | native (I: `o240`) | 129 |
| `cap.session-context` | native (I: `m96`) | native (I: `y110`) | native (I: `p143`, `p200`) | native (I: `s159`, `s190`) | native (I: `o169`, `o183`) | 130 |
| `cap.connection-management` | native (I: `m142`) | native (I: `y165`) | native (I: `p200`) | native (I: `s192`) | native (I: `o231`) | 131 |
| `cap.connection-pooling` | native (I: `m137`) | native (I: `y155`) | native (I: `p196`) | native (I: `s159`) | native (I: `o169`, `o213`) | 132 |
| `cap.client-protocol` | native (I: `m116`) | native (I: `y136`, `y167`) | native (D: `p175`, `D-E-PPROTO`) | native (I: `s190`) | native (I: `o213`) | 133 |
| `cap.resource-limits` | native (I: `m97`, `m142`) | native (I: `y165`) | native (I: `p200`) | native (I: `s202`) | native (I: `o165`, `o231`) | 134 |
| `cap.resource-governance` | partial (I: `m97`, `m142`) | native (I: `y165`) | partial (I: `p200`) | native (D: `s202`, `D-E-SGOV`) | native (I: `o231`) | 135 |
| `cap.component-lifecycle` | native (I: `m40`, `m42`, `m142`) | native (I: `y165`) | native (I: `p132`) | native (I: `s101`) | native (I: `o240`) | 136 |
| `cap.table-maintenance` | native (I: `m142`) | native (I: `y165`) | native (I: `p186`) | native (I: `s202`) | native (I: `o226`) | 137 |
| `cap.checkpoint-management` | native (I: `m42`, `m142`) | native (I: `y162`) | native (I: `p186`) | native (I: `s205`) | native (I: `o232`) | 138 |
| `cap.storage-management` | native (I: `m44`) | native (I: `y48`) | native (I: `p55`) | native (I: `s53`, `s202`) | native (I: `o65`, `o75`) | 139 |
| `cap.database-upgrade` | native (I: `m142`) | native (I: `y162`) | native (I: `p198`) | native (I: `s222`) | native (I: `o240`) | 140 |
| `cap.multitenant-container-management` | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | pending (P: no specific source; see register) | native (I: `o179`, `o232`) | 141 |
| `cap.sharding` | native (I: `m40`) | native (I: `y43`) | native (I: `p196`) | unavailable (I: `s212`) | native (I: `o65`, `o235`) | 142 |
