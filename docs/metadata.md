# ARP-META-001 — Estructura y terminología de metadatos

Esta decisión normaliza nombres y rutas del candidato activo, sin cambiar su comportamiento ni publicar una versión.
Las denominaciones propias de ARP son **Data Dictionary**, **Physical Definition**, **Logical Definition** y
**Projection**. CDS se conserva únicamente donde representa una identidad contractual o una referencia histórica.

El [registro maestro de decisiones y hoja de ruta](ARP-CRUD-decisiones-y-hoja-de-ruta.md) conserva A01–A18,
P01–P05 y D01–D08. ARP-META-001 ejecuta la reorganización y documenta el resto, sin implementarlo.
El [manual de integración CRUD ARP–AUR](ARP-AUR-manual-integracion-CRUD.md) conserva los ejemplos y la evidencia
observada; los acuerdos posteriores del registro prevalecen sobre sus recomendaciones de diseño.

## Organización recomendada para aplicaciones

```text
application/
├── config/
│   ├── databases.yaml
│   └── physical-bindings.yaml
├── metadata/
│   ├── dictionary/
│   └── modules/
│       └── demo/
│           ├── logical/
│           └── projections/
└── var/
    └── cache/
        └── arp/
            └── physical/
```

Es una recomendación, no una estructura obligatoria para consumidores. Los archivos y directorios no necesarios
son opcionales. No establece rutas predeterminadas, descubrimiento automático ni requisitos nuevos de carga.
Cada aplicación decide cómo suministra sus fuentes explícitas al runtime.

- `metadata/dictionary/`: Data Dictionary neutral, reutilizable por los módulos.
- `metadata/modules/<módulo>/logical/`: Logical Definition del módulo funcional.
- `metadata/modules/<módulo>/projections/`: Projection del módulo, con sus referencias declaradas.
- `config/databases.yaml`: ubicación recomendada para configuración de conexiones, propiedad de la aplicación.
- `config/physical-bindings.yaml`: ubicación recomendada para vinculaciones con recursos físicos del despliegue.
- `var/cache/arp/physical/`: Physical Definition generada a partir de observaciones físicas y de solo lectura;
  no se edita manualmente como metadato neutral de negocio.

La separación de configuración evita mezclar conexiones y vinculaciones físicas de cada entorno con definiciones
neutrales. Estos nombres no definen una gramática de configuración ni incorporan configuración ejecutable,
credenciales, generación de tablas o un generador de definiciones físicas.
Las observaciones físicas versionadas en los fixtures son evidencia estática ilustrativa, no una caché de producción.

## Identidad y formatos

La identidad de una definición depende de su `apiVersion` y de los identificadores declarados en su formato,
no del nombre del archivo ni del directorio. Por ejemplo, `items-public.yaml` sigue declarando
`apiVersion: arp.projection/v1` e `id: demo.items.public`; moverlo no cambia sus referencias semánticas.
El Data Dictionary conserva los identificadores declarados por sus elementos.
No se añaden campos obligatorios ni se renombran propiedades serializadas.

YAML es el formato preferente para autoría. El soporte JSON existente continúa intacto, con los mismos perfiles
y límites de entrada. La reorganización no cambia la gramática YAML/JSON, los tipos ni los valores predeterminados.

## Rutas del repositorio

El repositorio contractual organiza esquemas y vectores por capacidad y versión; no es una aplicación consumidora
y no necesita reproducir toda la estructura recomendada.

| Ruta anterior | Ruta activa |
| --- | --- |
| `schemas/cds/v1/` | `schemas/metadata/v1/` |
| `fixtures/cds/v1/` | `fixtures/metadata/v1/` |
| `fixtures/cds/read/v1/` | `fixtures/metadata/read/v1/` |
| `fixtures/cds/listget/v1/` | `fixtures/metadata/listget/v1/` |
| `examples/demo/cds/dictionary.yaml` | `examples/demo/metadata/dictionary/demo.yaml` |
| `examples/demo/cds/logical.yaml` | `examples/demo/metadata/modules/demo/logical/items.yaml` |
| `examples/demo/cds/public.yaml` | `examples/demo/metadata/modules/demo/projections/items-public.yaml` |
| `examples/demo/cds/summary.yaml` | `examples/demo/metadata/modules/demo/projections/items-summary.yaml` |
| `tools/check_cds_draft.py` | `tools/check_metadata_draft.py` |
| `tools/check_cds_compatibility_draft.py` | `tools/check_metadata_compatibility_draft.py` |
| `tools/check_cds_read_draft.py` | `tools/check_metadata_read_draft.py` |
| `tools/check_cds_listget_draft.py` | `tools/check_metadata_listget_draft.py` |
| `tests/test_cds*_draft.py` | `tests/test_metadata*_draft.py` |

Los manifiestos mantienen su estructura, identificadores y escenarios; solo cambian los valores que localizan
archivos reorganizados. Los ejemplos y los esquemas se trasladan sin modificar sus bytes.
`fixtures/dictionary/`, `fixtures/physical/`, módulos, menús y servicios conservan sus rutas descriptivas actuales.

## Compatibilidad y referencias pendientes

Las rutas de disco y los nombres de herramientas anteriores dejan de existir en el árbol activo. Un consumidor
que los tenga codificados deberá adaptar su inventario al actualizar a este commit. No se proporcionan alias
de rutas ni se publica una versión. Una adopción fijada a un commit previo conserva su inventario anterior.

En **arp-php**, **arp-java** y **arp-dotnet** queda pendiente revisar los siguientes puntos,
sin modificar esos repositorios:

- Copia o empaquetado de esquemas y resolución local de `$id`: asociar los mismos identificadores a las nuevas rutas.
- Cargadores de ejemplos y pruebas de conformidad: sustituir las rutas de la tabla, incluidas las observaciones
  físicas, diccionarios de lectura y obligaciones del proveedor LIST/GET.
- Scripts de CI, comandos documentados e importaciones de oráculos Python: usar los nuevos nombres de herramientas.
- Registro de fuentes y configuración de cada aplicación: separar conexiones y vinculaciones físicas de metadatos
  neutrales cuando se adopte la recomendación, sin introducir descubrimiento implícito.
- Evidencias de adopción: registrar el commit contractual probado; esta verificación estática no acredita conformidad
  de ningún runtime.

### Revisión correctiva: consumidores fijados y árbol actualizado

La inspección de los checkouts locales limpios identifica las referencias siguientes. Es una revisión de rutas,
no una nueva aceptación de los runtimes. Las revisiones citadas permiten distinguir evidencia fija de adopción futura.

| Consumidor inspeccionado | Pin contractual observado | Efecto de la reorganización |
| --- | --- | --- |
| PHP `3ea389c` | `contract.ref`, `listget-contract.ref`, `write-contract.ref`: `e3c2c08` | Las rutas CDS existen en ese pin. |
| Java `91b5212` | `contract.ref`: `7a62bba`; `listget-contract.ref`: `eb38cb9` | Las rutas CDS existen en esos pins. |
| .NET `2e6aa2c` | `contract.ref`: `7a62bba`; `listget-contract.ref`: `eb38cb9` | Las rutas CDS existen en esos pins. |
| Demo Angular de este árbol | Copia assets del árbol indicado por `ARP_CONTRACT_PATH` | Rutas adaptadas en esta corrección. |
| AUR `61c02f8` y showcase `e4ec479` | Sin referencias directas a las rutas trasladadas en los archivos versionados examinados | Sin cambio de rutas identificado. |

Los hashes completos se obtienen de los archivos `*.ref` en esas revisiones. Los consumidores que sigan
exportando su revisión fijada no necesitan cambiar rutas por ARP-META-001. Los enlaces documentales fijados
a esas revisiones también conservan su destino original; no se sustituyen por rutas nuevas dentro de un commit antiguo.

Si se apunta un consumidor al árbol actualizado mediante `ARP_CONTRACT_PATH`, `ARP_LISTGET_CONTRACT`,
`ARP_WRITE_CONTRACT_PATH` o una copia equivalente, debe adaptarse antes de ejecutarlo:

- PHP: `demo/crud.php`, `demo/seed/prepare.php`, `tests/cds-read.php`, `tests/Support/CoreSuite.php`,
  los lectores de fixtures de `tests/`, `providers/mariadb/tests/` y `providers/tests/` usan rutas trasladadas.
  `demo/crud-run` comprueba la ruta anterior y el pin de `write-contract.ref`; cambiar solo la ruta no basta
  para superar su guarda de revisión. Su CI exporta los pins desde `.github/workflows/ci.yml` y `crud-http.yml`.
- Java: `src/test/java/org/alxarafe/arp/dictionary/CdsReadTest.java` y las pruebas PostgreSQL de
  `providers/postgresql/` y `providers/tests/` leen esquemas, fixtures u observaciones desde las rutas antiguas.
- .NET: `tests/Alxarafe.Arp.Dictionary.Tests/CdsReadTests.cs`, `providers/tests/PostgreSql.Integration/`
  y `providers/tests/SqlEngines.Integration/` contienen los accesos equivalentes.
- Los tres `providers/integration-docker.py` localizan `examples/demo/cds/*.yaml` y comprueban revisiones
  contractuales concretas. Al adoptar una revisión nueva habrá que revisar tanto esos inventarios como sus pins,
  con la verificación contractual que corresponda a cada runtime, en una tarea separada.

La demo Angular conserva su pin AUR `ee60123` y las revisiones históricas de los hosts.
`bin/integration-crud` construye los assets desde el árbol actual, pero exporta separadamente el contrato
fijado por el `write-contract.ref` de PHP para el backend: esas dos fuentes no deben confundirse.
En esta corrección se actualizan `scripts/assets.mjs`, `src/catalog.ts`, la expectativa de
`tests/browser/demo.spec.mjs` y la documentación bajo `demo/client/angular/`.
Se comprueban doce copias byte a byte y las doce referencias del catálogo sin ejecutar navegador ni hosts.
No se cambia el comportamiento del cliente, su transporte, las versiones de paquetes ni los contratos públicos.
Los paquetes APF de AUR y el showcase permanecen sin modificaciones; los enlaces históricos de evidencia se conservan.

### Procedencia de los documentos URP

Los diez documentos de `docs/proposals/urp/` (README y capítulos 01–09) se incorporaron en
`b21a52d095b992f29aaab00dbc2709e4c5d96d72`, el 30 de noviembre de 2026, antes de ARP-META-001.
`cc4f8d3` y `3779d4a` ajustaron después únicamente el formato del README.
Son ancestros de `08e467e`; aparecen como añadidos al comparar con `main` porque ya estaban en la rama de origen.
Ni `08e467e` ni esta corrección añaden o modifican esos diez archivos. Se conserva íntegro su contenido;
esta constatación de procedencia no aprueba la propuesta URP ni implementa sus capacidades.

## CDS conservado y trazabilidad

- Los `$id` de los cinco esquemas conservan las URI `https://alxarafe.org/arp/drafts/cds/v1/...`.
  Una ruta local de archivo no es el identificador público del esquema.
- Se conservan `ARP-CDS-*`, los identificadores de escenarios, `CDS_READ_*`, `CDS_LISTGET_*`, `MODULES_CDS_INVALID`
  y las propiedades serializadas existentes como `cds`. Renombrarlos tendría consecuencias contractuales y requeriría
  una aprobación específica adicional. Los títulos históricos de los esquemas también permanecen intactos.
- Las variables y accesos internos que reflejan esas propiedades se mantienen para evitar cambios funcionales.
- Las especificaciones y decisiones anteriores con CDS en su nombre mantienen sus rutas y sus identificadores.
  Los documentos de entrada al archivo siguen enlazando a las decisiones originales.
- Se conserva íntegro el [archivo documental](history/README.md), incluido su manifiesto de hashes y revisión Git.
  Si un enlace archivado apunta a una ruta retirada, el verificador comprueba ese destino en `sourceRevision`,
  en lugar de modificar la copia histórica. Para consultar esos assets se debe abrir esa revisión Git;
  la tabla anterior permite localizar su equivalente activo. Los enlaces activos se comprueban en el árbol actual.

Las propuestas anteriores sobre persistencia, compatibilidad o presentación mantienen su estado documental;
ARP-META-001 no las implementa ni las aprueba como contrato nuevo.

## Verificación

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s tests
PYTHONDONTWRITEBYTECODE=1 python3 tools/check_documentation.py
PYTHONDONTWRITEBYTECODE=1 python3 tools/check_metadata_draft.py
PYTHONDONTWRITEBYTECODE=1 python3 tools/check_metadata_compatibility_draft.py
PYTHONDONTWRITEBYTECODE=1 python3 tools/check_metadata_read_draft.py
PYTHONDONTWRITEBYTECODE=1 python3 tools/check_metadata_listget_draft.py
git diff --check
```

Las comprobaciones son contractuales y documentales, sin integración completa de runtimes ni pruebas de navegador.
Se pueden ejecutar con las dependencias ya disponibles; si es necesario instalarlas o preparar otro entorno,
se utilizará Docker con `tools/requirements.txt`.