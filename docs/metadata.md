# ARP-META-001 — Estructura y terminología de metadatos

Esta decisión normaliza nombres y rutas del candidato activo, sin cambiar su comportamiento ni publicar una versión.
Las denominaciones propias de ARP son **Data Dictionary**, **Physical Definition**, **Logical Definition** y
**Projection**. CDS se conserva únicamente donde representa una identidad contractual o una referencia histórica.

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

Este inventario identifica los puntos de adaptación por contrato; no afirma haber auditado el contenido actual
de repositorios externos. Angular y AUR pueden tener inventarios o enlaces a estos assets que deberán revisarse
al adoptar este commit. No cambian el contrato HTTP ni los contratos de los runtimes.

La demo Angular de este repositorio se mantiene fuera del cambio, conforme al alcance solicitado.
Quedan identificadas estas referencias locales pendientes: `demo/client/angular/scripts/assets.mjs`,
`demo/client/angular/src/catalog.ts`, `demo/client/angular/tests/browser/demo.spec.mjs`,
`demo/client/angular/README.md` y `demo/client/angular/VALIDATION.md`.
La copia de assets y sus enlaces necesitan la misma sustitución de rutas antes de volver a construir la demo
contra este árbol; los comandos documentados necesitan los nuevos nombres de verificadores.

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