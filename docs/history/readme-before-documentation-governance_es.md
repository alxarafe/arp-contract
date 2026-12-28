[Versión en inglés](readme-before-documentation-governance.md)

# Alxarafe Resource Platform — Contratos

**arp-contract** es la fuente autorizada y neutral respecto al lenguaje de las especificaciones, esquemas, ejemplos y
fixtures de conformidad de Alxarafe Resource Platform (ARP). ARP tiene implementaciones independientes en Java, .NET y
PHP; este repositorio define su **comportamiento contractual observable**, no su arquitectura interna.

## Orientación del producto y de la arquitectura

ARP es un conjunto de **capacidades declarativas y mecanismos de integración opcionales y reutilizables** para las
aplicaciones consumidoras. **No** contiene conocimiento del dominio de negocio ni sustituye el framework del ERP
consumidor. El ERP conserva sus definiciones de negocio, operaciones, cálculos, políticas y decisiones finales de
persistencia.

El objetivo es que las aplicaciones puedan combinar un diccionario portable, estructuras lógicas, metadatos de recursos
y campos, presentación y operaciones de dominio registradas, manteniendo el código de dominio aislado del framework y de
la infraestructura. Cada consumidor puede elegir solo las capacidades que necesita. Véase
**[ARP-ARCH-001 — Arquitectura y límites del producto](../../docs/architecture.md)** para los principios completos de diseño,
los límites previstos y las decisiones expresamente abiertas. Ese documento describe la orientación arquitectónica,
no un contrato implementado o de runtime.

## Estado del proyecto

**Arquitectura y gobernanza iniciales: todavía no se ha publicado ninguna versión del contrato ARP desde este
repositorio.** `ARP-CONTRACT-001` estableció la política de versiones y publicación; `ARP-ARCH-001` documenta la
orientación arquitectónica sin publicar un contrato de runtime.

La primera versión contractual prevista, `v0.1.0`, está sujeta a la revisión de publicación del diseño ARP-DICT-001
aprobado para implementación, sus esquemas y fixtures de conformidad. Hasta que exista esa versión, los ejemplos de
`v0.1.0` o `dictionary/v1` son ilustrativos y no afirman soporte de versiones.

## Revisión del borrador 1.0

El [borrador funcional](../../docs/contract-v1-draft.md) y la [propuesta de diccionario](../../docs/dictionary.md)
siguen pendientes de aprobación como conjunto. [ARP-INTEGER-001](../../docs/features/arp-integer-001.md)
incorpora exclusivamente la unificación incompatible de enteros al candidato activo, con
[semántica definitiva](../../docs/dictionary.md), esquemas y fixtures revisados; no publica una versión.
La [revisión de cambios](../../docs/review-contract-v1.md) separa documentación y contrato.
El [archivo documental](../../docs/history/README.md) conserva estados, decisiones y evidencias anteriores;
los enlaces históricos siguen disponibles. No se publica ninguna versión por esta revisión.

## Fuentes de referencia autorizadas

| Aspecto | Ubicación autorizada |
| --- | --- |
| Arquitectura, límites de responsabilidad y capacidades opcionales | [`docs/architecture.md`](../../docs/architecture.md) |
| Conjunto de contratos y versiones publicadas | Etiquetas Git anotadas en este repositorio |
| Reglas de numeración, inmutabilidad y compatibilidad | [`docs/versioning.md`](../../docs/versioning.md) |
| Adopción por las implementaciones y evidencias | [`docs/compatibility.md`](../../docs/compatibility.md) |
| Pasos para publicar una versión | [`docs/release-process.md`](../../docs/release-process.md) |
| Cambios legibles para personas | [`CHANGELOG.md`](../../CHANGELOG.md) |
| Inventario por versión | [`releases/`](../../releases/) |

La primera capacidad candidata es **ARP-DICT-001: elementos escalares de diccionario reutilizables**, con especificación,
esquema y fixtures compartidos revisados conjuntamente. Cada capacidad debe distinguir el **diseño objetivo** del
**MVP comprometido en la versión actual**; los objetivos sin publicar no son normativos.

## Principios fundamentales

- Los contratos ARP especifican lo que las implementaciones deben aceptar, devolver, validar y rechazar; no imponen una
  base de datos, ORM, estructura de directorios ni framework de aplicación.
- ARP proporciona mecanismos generales, nunca reglas de ERP específicas de un dominio. La aplicación define y reutiliza
  su propio modelo de negocio y sus implementaciones de dominio.
- Los contratos compartidos son neutrales respecto a la infraestructura, y el código de dominio puede mantenerse
  independiente tanto de ARP como de sus adaptadores de framework.
- Las capacidades opcionales deben seguir siéndolo, sujetas únicamente a sus dependencias indispensables declaradas.
  Las comprobaciones previas del cliente y la presentación nunca sustituyen las decisiones autorizadas del servidor.
- Una versión del contrato (`arp-contract vX.Y.Z`), una versión de formato de documento (por ejemplo, `dictionary/v1`),
  una versión de implementación (`arp-php vA.B.C`) y una versión de aplicación o módulo son dimensiones diferentes.
- Java, .NET y PHP adoptan de forma independiente una **etiqueta o commit publicado concreto**. Ningún consumidor puede
  afirmar soporte simplemente porque se haya publicado un contrato.
- La etiqueta Git publicada es inmutable. Los cambios requieren una nueva versión y una entrada en el registro de
  cambios; nunca se reescribe una etiqueta histórica.
- La conformidad real exige ejecutar los fixtures publicados en la implementación correspondiente y registrar
  evidencias. El soporte propuesto, parcial o sin probar no constituye conformidad.
- El desarrollo anterior a 1.0 favorece la evolución deliberada. Los cambios incompatibles siguen siendo explícitos y
  versionados, sin ocultarse mediante modificaciones silenciosas de esquemas o comportamiento.

## Decisiones y hoja de ruta del CRUD

El [registro maestro de decisiones](../../docs/ARP-CRUD-decisiones-y-hoja-de-ruta.md) conserva los acuerdos de diseño,
la evidencia y los pendientes del CRUD declarativo. El [manual ARP–AUR](../../docs/ARP-AUR-manual-integracion-CRUD.md)
describe la integración observada y sus ejemplos; el registro identifica qué decisiones posteriores prevalecen.
Estos documentos no sustituyen los contratos ejecutables ni publican una versión.

## Comprobaciones contractuales y recursos candidatos

[ARP-META-001 — Estructura y terminología de metadatos](../../docs/metadata.md) documenta Data Dictionary,
Physical Definition, Logical Definition y Projection, la estructura opcional recomendada para aplicaciones,
las rutas de los recursos activos y las referencias de migración. Cambian las ubicaciones de los archivos;
las identidades y formatos declarados permanecen intactos.

ARP-DICT-001, incluida la consolidación de portabilidad 002, proporciona `schemas/dictionary/v1/`, fixtures portables en
`fixtures/dictionary/v1/` y comprobaciones exclusivas de desarrollo en `tools/` y `tests/`.
Véanse [ejecución y cobertura](../../docs/dictionary-checks.md) y [resultados registrados](../../docs/dictionary-check-results.md).
Estos recursos siguen sin publicar. Los resultados históricos de PHP/Java/.NET cubren el candidato anterior `0172ab6`;
no se ha evaluado la conformidad actualizada de los runtimes. Véanse las
[decisiones de portabilidad y su impacto en las implementaciones](../../docs/dictionary-portability-002.md).

## Módulos y menús candidatos

[ARP-MODULES-001](../../docs/features/arp-modules-001.md) y [ARP-MENUS-001](../../docs/features/arp-menus-001.md) proponen activación de
fuentes, composición manual o modular de menús e invalidación selectiva en una única caché de aplicación.
Sus fixtures compartidos y verificadores sin conexión siguen siendo candidatos pendientes de revisión;
no se añade ningún instalador, backend de caché ni interfaz de usuario.

## Lecturas de registros candidatas

[ARP-CDS-LISTGET-001](../../docs/features/arp-cds-listget-001.md) propone semántica mínima LIST/GET sobre una tabla existente,
con 88 vectores de producto compartidos, proyecciones de catálogo activo e informes, un perfil de resultados SERVICES-002
y un límite de responsabilidad del adaptador. Sigue sujeto a revisión; no implementa SQL, HTTP, permisos ni conformidad
nativa de runtimes. Se conservan los 74 vectores originales; el verificador también cubre la activación modular.

## Contratos de consumidores publicados anteriormente

Las versiones existentes de `previous consumer contract` son entradas históricas, no publicaciones implícitas de ARP.
No se modifica ninguna etiqueta existente. Cuando se reutiliza una definición anterior, la nueva especificación ARP debe
indicar exactamente qué se reutiliza, modifica o sustituye. Durante el desarrollo previo a producción pueden aceptarse
cambios incompatibles conforme a la política de [`docs/versioning.md`](../../docs/versioning.md); no se presupone la obligación
de mantener adaptadores obsoletos.

## Contribuciones

Realizar los cambios en una rama de trabajo, revisar conjuntamente las modificaciones de especificaciones y fixtures,
y seguir [`docs/release-process.md`](../../docs/release-process.md). No asignar una etiqueta de versión únicamente por cambios
en la documentación arquitectónica.

Licencia: véase [`LICENSE`](../../LICENSE).

## Escrituras de registros candidatas

[ARP-CRUD-001A](../../docs/features/arp-crud-001a.md) propone CREATE y DELETE físico sobre las definiciones y el registro
existentes de `demo.items`, reutilizando UPDATE parcial de SERVICES-001/002 y las identidades LIST/GET.
Sus fixtures y el oráculo finito en memoria distinguen valores ausentes, nulos y predeterminados, borrado vinculado a la
lectura, autorización, concurrencia, restricciones de integridad y resultados de commit inciertos. No se introduce ningún
runtime, transporte, nuevo tipo escalar ni motor general de reglas; el candidato requiere revisión.