# ARP — Decisiones de arquitectura y hoja de ruta del CRUD declarativo

**Fecha de consolidación:** 5 de diciembre de 2026\
**Estado:** registro de decisiones de diseño y propuestas pendientes; no es una versión publicada del contrato.\
**Ámbito:** ARP, sus runtimes, el consumidor Angular y su integración con AUR.\
**Primer caso de trabajo:** `demo.items` sobre PHP/MariaDB.

## 0. Cómo utilizar este documento

Este documento consolida las conversaciones posteriores al [manual de integración CRUD](ARP-AUR-manual-integracion-CRUD.md). El manual anterior conserva su utilidad para entender el código existente y los ejemplos HTTP reales. Este registro prevalece sobre las recomendaciones de diseño de aquel manual cuando una decisión posterior las modifica. No sustituye silenciosamente los esquemas ni los contratos ejecutables existentes.

El propósito es no volver a discutir decisiones ya tomadas al abrir una tarea o cambiar de agente. Cada acuerdo tiene un identificador estable. Cada cuestión no cerrada se conserva como pendiente, con una propuesta cuando existe. No confundir estos estados:

| Marca | Significado |
|---|---|
| **A** | Acuerdo de diseño aceptado en la conversación. No presupone implementación. |
| **E** | Evidencia de implementación localizada en las revisiones examinadas. |
| **P** | Propuesta concreta aún no aprobada como contrato definitivo. |
| **D** | Decisión pendiente o deliberadamente aplazada. |

**Regla de evolución:** cuando se encargue una tarea, indicar los acuerdos A que debe respetar y los pendientes P/D que debe resolver. Si aparece una incompatibilidad, documentarla y solicitar una decisión antes de alterar un acuerdo. No declarar como completada una capacidad solo porque exista un esquema, un ejemplo o un test sintético. No cambiar una versión pública, ni publicar paquetes, por cerrar un incremento interno.

La primera tarea de esta secuencia es `ARP-META-001`; su estado actualizado se registra a continuación.
El resto de la secuencia es planificación, no autorización para ejecutarla de una sola vez. No se debe cerrar
el contrato de presentación ARP–Angular–AUR completo antes de estabilizar las definiciones de estructura.

## Estado de ARP-META-001 tras revisión correctiva

Documento incorporado desde el original facilitado por el responsable del proyecto. Se conservan A01–A18,
P01–P05 y D01–D08; los acuerdos de diseño no se convierten por esta incorporación en gramática ejecutable.
La solicitud de la sección 12 se conserva como trazabilidad del encargo inicial: esta corrección continúa
sobre `08e467e` en `feature/arp-meta-001` y autoriza únicamente ajustes de referencias en la demo Angular.

**E — Organización:** `08e467e` traslada esquemas y fixtures a `metadata` y los ejemplos a diccionario común
más módulos funcionales. [ARP-META-001](metadata.md) registra las rutas, la estructura opcional de aplicación,
la procedencia anterior de las propuestas URP y las dependencias externas.
Se conservan los identificadores públicos, formatos, IDs de fixtures y documentos históricos.
En esta corrección se incorporan este registro y el manual, se enlazan desde la documentación activa y se
actualizan únicamente las referencias de archivos del cliente común.

**E — Verificación:** el incremento inicial registró 214 pruebas y once verificadores correctos, sin aceptación
nativa de runtimes. La corrección ejecuta el verificador documental y, en Docker, la copia real de doce assets
con comparación byte a byte, doce referencias del catálogo y los assets citados por la prueba de navegador.
No se modifican verificadores ni datos contractuales, por lo que no se repite su batería. No se ejecutan hosts
ni navegador. `git diff --check` forma parte del cierre. Los resultados se limitan a esta reorganización.

**E — Referencias de evidencia:** los enlaces originalmente fijados a
`6e5ca0ee098af701d439ef0ce527df17446101dc`, no disponible en el historial Git local, se actualizan a
`6066ba8b6163d27df660be5fbcee43114056cd19`, integración del cliente con los archivos citados verificados.
Se conserva aquí la referencia original; no se afirma identidad entre revisiones ni una nueva ejecución de pruebas.
Los enlaces fijados a otras revisiones previas mantienen sus rutas originales.

**Estado:** ARP-META-001 implementada localmente y pendiente de revisión; sin push, PR, merge, tag ni publicación.
Las referencias externas se adaptarán cuando sus consumidores abandonen los pins anteriores y adopten este árbol.
ARP-META-002–006, ARP-API-001–002 y ARP-AUR-001 permanecen pendientes; no se implementan descubrimiento,
conexiones, defaults, opcionalidad, cinco estados, presentación ni HTTP en esta reorganización.

## Estado de ARP-META-002A

**E — Contratos candidatos:** [ARP-META-002A](features/arp-meta-002a.md) concreta P01/D01 para el CRUD
básico con tres esquemas de configuración, ejemplos y fixtures estáticos de resolución y descubrimiento.
La revisión correctiva sobre `7c81281` considera adecuados los tres contratos candidatos con estos ajustes:
`settingsRef` opcional con el ID de conexión como referencia predeterminada al registro externo;
`config/metadata-discovery.yaml` opcional con `roots: [metadata]` si falta, error si está presente e inválido;
exclusión de `arp.physical/v1` de la autoría y rechazo completo ante errores de acceso durante el recorrido.
A04–A09 se conservan. P01/D01 mantienen sus pendientes restantes y no se cierran globalmente.
No se modifica la gramática lógica/proyección (META-003), ni se implementan runtimes, recarga o publicación.

**Estado:** implementada localmente en `feature/arp-meta-002a`, pendiente de revisión y sin publicación.
**E — Verificación inicial (`7c81281`):** Docker/Python 3.12: 8 pruebas nuevas, 15 del perfil de entrada
y 2 documentales correctas;
10 fixtures de resolución y 4 entradas del catálogo de demo comprobadas por el oráculo estático.
Verificador documental correcto: 346 referencias locales y 25 documentos históricos íntegros.
`git diff --check` correcto. Sin acceso a bases ni ejecución de runtimes; ninguna conformidad nativa acreditada.
La corrección mantiene las tres estructuras candidatas y la gramática lógica/proyección. Normaliza únicamente
los README en inglés/español, con enlaces recíprocos y sincronización futura exigida en `AGENTS.md`.
**E — Verificación correctiva:** Docker/Python 3.12: 12 pruebas de `test_connection_discovery_draft.py` correctas;
11 fixtures de resolución y 4 entradas del catálogo comprobadas por el oráculo estático. Verificador documental
correcto: 374 referencias locales y 25 documentos históricos íntegros. `git diff --check` correcto.
No se repiten otras pruebas ni se acredita conformidad nativa.
La ejecución PHP que entonces estaba pendiente queda registrada en el cierre siguiente.

## Cierre de ARP-META-002 y estado de ARP-META-003A

**E — META-002:** cerrado el incremento mínimo de conexiones y descubrimiento en
`arp-contract` `4e15c64`, PR #28, y `arp-php` `bd2ffc65d6fc0b987ca9afb1fdafe3881de834f1`, PR #21.
Las evidencias PHP están documentadas en `docs/conformance.md` de dicha revisión.
Esta referencia registra el cierre comunicado; no representa una nueva ejecución desde este repositorio.
No acredita conformidad Java/.NET ni CRUD multibase; P01/D01 conservan los pendientes restantes.

**E — META-003A:** [contratos mínimos](features/arp-meta-003a.md) aplica A07, A09 y A12–A13:
`physical` y especializaciones `fields` lógicos opcionales; operaciones directas predeterminadas,
herencia derivada y reducción monotónica. La lista de campos sigue siendo explícita y ordenada.
Los documentos anteriores siguen siendo válidos. Ninguna declaración concede autorización ni habilitación.
Es un cambio de contrato candidato y oráculos estáticos, sin implementación PHP ni conformidad nativa.
META-003 continúa con la adopción y evidencia del runtime; sin publicación de versión.

**E — Verificación META-003A:** Docker/Python 3.13.5, 81 pruebas focalizadas correctas
(14 de metadatos base, 25 de resolución de lectura, 29 de LIST/GET y 13 de conexiones/descubrimiento).
Verificadores: 10 escenarios anteriores más 27 mínimos CRUD; 80 casos de resolución y 11 de entrada;
93 vectores LIST/GET; 11 fixtures de conexión y 4 entradas de catálogo de demo.
Verificador documental: 380 referencias locales y 25 documentos históricos íntegros.
`git diff --check` correcto. Sin acceso a bases ni ejecución de runtimes; no es conformidad nativa.

## Cierre de ARP-META-003B y estado de ARP-META-006A

**E — META-003B:** cerrado en `arp-php`, revisión
`7e796568c2133c5e6e883136b4bc8ef6b99c23db`,
[PR #22](https://github.com/alxarafe/arp-php/pull/22).
Se registra el cierre comunicado de adopción de contratos mínimos CRUD; no representa una nueva
ejecución PHP desde este repositorio ni acredita conformidad de otros runtimes.

**E — META-006A:** [publicación declarativa mínima](features/arp-meta-006a.md) formalizada como
contrato candidato, ejemplos y fixtures estáticos. Cierra la sintaxis mínima de P02; D04 conserva
registro, interfaz de políticas y capacidades por fila/campo. No cierra META-006 completo.
No cambia HTTP ni implementa PHP, autenticación, RBAC o publicación automática.

## 1. Objetivo y límites del primer CRUD

### A01 — Neutralidad y separación de responsabilidades

ARP proporciona diccionario, resolución de definiciones, validación, operaciones y contratos reutilizables. La aplicación conserva los datos, permisos, reglas de negocio, efectos de las operaciones, elección de infraestructura y composición confiable. La adopción de ARP es optativa: no se impone un ORM, framework, arquitectura de carpetas ni sistema de usuarios.

| Capa | Responsabilidad |
|---|---|
| Configuración de infraestructura | Conexiones y correspondencia con recursos físicos; secretos fuera de metadatos de negocio. |
| Physical Definition | Hechos observados del almacenamiento, dependientes del motor y conexión. |
| Data Dictionary | Tipos y semántica reutilizable, sin nombres SQL, dependencias de lenguaje o componentes de UI. |
| Logical Definition | Modelo funcional neutral; puede referenciar un recurso físico por identidad abstracta. |
| Projection | Campos y operaciones candidatas expuestas por un modelo. |
| Registro de la aplicación | Vinculación confiable de destinos ejecutables, publicación y políticas. |
| Runtime ARP | Resolución efectiva, comprobación de capacidades, autorización, validación y ejecución. |
| Contrato de comunicación | Metadatos, invocaciones, resultados y diagnósticos neutrales. |
| Angular | Transporte, adaptación a AUR, navegación y ciclo de aplicación. |
| AUR | Composición, edición, validación de interfaz, sesión y presentación según tema. |

El código específico de una regla de negocio puede depender del lenguaje; su eventual declaración y contrato funcional no deberían hacerlo. AUR no conoce SQL, conexiones, endpoints ARP ni permisos internos. ARP no devuelve HTML ni instancias de componentes Angular.

### Objetivo fundamental de ARP — evolución posterior al MVP

ARP tiene como objetivo obtener un CRUD desde una única definición lógica, con configuración adicional
opcional y personalización progresiva. Cuando la aplicación lo habilite expresamente, podrá generar
proyecciones predeterminadas. También se persigue generar estructuras físicas portables desde definiciones
lógicas autónomas y garantizar sus restricciones lógicas aunque el motor no las implemente nativamente.

La simplificación no elimina la autorización explícita: generar una proyección no concede publicación,
habilitación ni acceso. La creación física requiere autorización expresa; cargar una definición no ejecuta
DDL. Estas capacidades se conservan como objetivos posteriores al MVP, sin cerrar todavía la gramática del
modelo autónomo, de la generación ni de las garantías entre motores, y sin implementarlas en esta tarea.
Se mantienen A08/D02 y las demás decisiones pendientes aplicables.

### A02 — Incremento funcional mínimo

PHP/MariaDB es el primer runtime. Reutilizar la tabla, los contratos y la demo existentes; no rehacer el CRUD desde cero. El primer perfil es una tabla persistente, una identidad inequívoca y LIST, GET, CREATE, UPDATE, DELETE. El cliente Angular será común para PHP, Java y .NET cuando estos acrediten las capacidades correspondientes. Java y .NET no son condición para desarrollar el primer incremento PHP.

Configuración mínima y personalización progresiva: no declarar lo que se pueda inferir con seguridad. El resultado debe permitir añadir otra entidad sin programar otro controlador, listado ni formulario específicos. Este objetivo requiere demostrarlo con una segunda entidad, no solo con `demo.items`.

Quedan para incrementos posteriores las relaciones complejas, escritura maestro-detalle, joins modificables, acciones empresariales, reglas avanzadas, generación general de tablas y demás funcionalidades no necesarias para el recorrido básico. Deben conservarse las garantías existentes, no eliminar capacidades de AUR ni introducir dependencias entre temas y lógica de negocio.

```text
Conexiones + vinculaciones físicas
             |
Base de datos -> Physical Definition (generada)
                         |
Data Dictionary ---------+-> Logical Definition -> Projection
                                                     |
                         registro + capacidades + autorización
                                                     |
                                                    ARP
                                                     |
                        metadatos / peticiones / resultados
                                                     |
                                                  Angular
                                                     |
                                    API pública de AUR -> temas
```

## 2. Organización de archivos y nomenclatura

### A03 — Terminología propia de ARP

Utilizar los nombres completos **Data Dictionary**, **Physical Definition**, **Logical Definition**, **Projection**, **Service Definition** y **Business Rule Definition**. No utilizar CDS para denominar las capacidades nuevas o la organización activa. No introducir nuevas siglas innecesarias.

En las revisiones anteriores a ARP-META-001 la denominación CDS persistía en rutas y namespaces históricos
(`examples/demo/cds/`, `fixtures/cds/`, `schemas/cds/`, `src/Cds/`) a pesar de que los formatos `arp.physical/v1`,
`arp.logical/v1`, `arp.projection/v1` y `arp.dictionary/v1` ya son independientes de ella.
La retirada de esa nomenclatura debe ser incremental y preservar la historia.

- Se conserva íntegra la documentación histórica y la identidad de las decisiones, tareas y pruebas anteriores.
- No renombrar automáticamente identificadores de esquema, IDs de fixtures, contratos serializados, namespaces públicos o referencias fijadas a commits sin evaluar consumidores y compatibilidad.
- Las nuevas rutas definitivas dentro de `arp-contract` son una decisión de ejecución de `ARP-META-001`, no una equivalencia contractual ya aprobada. Separar esquemas por tipo, emplear `metadata` o `models` son propuestas de nombres, no obligaciones.

### A04 — Estructura de referencia para aplicaciones

```text
application/
├── config/
│   ├── databases.yaml                 # conexiones
│   └── physical-bindings.yaml         # excepciones opcionales a la convención
├── metadata/
│   ├── dictionary/                    # opcional, semántica común
│   │   └── common.yaml
│   └── modules/
│       └── demo/
│           ├── logical/
│           │   └── items.yaml
│           └── projections/
│               └── items.crud.yaml
├── var/
│   └── cache/
│       └── arp/
│           └── physical/             # generado, no fuente de autoría
└── src/                              # código de la aplicación
```

La estructura es una convención de referencia, no un requisito para integrar ARP. No crear carpetas vacías para funcionalidades futuras. Podrán existir diccionarios de módulo además de los comunes. La incorporación de directorios `crud/`, `services/`, `rules/`, `menus/` u otros dependerá de las capacidades correspondientes; `crud/` se conserva como propuesta de personalización futura (P04).

Convenciones: archivos en minúsculas, `.yaml` preferente; admitir `.yml` y `.json`. Identificadores cualificados como `demo.items`, `demo.items.crud` y `common.itemCode`. El nombre del archivo no es la identidad del documento. El prefijo funcional (`demo`, `inventory`, `sales`) no impone un esquema SQL del mismo nombre.

La estructura del repositorio de contratos, esquemas, fixtures y demos **no es** la estructura obligatoria de una aplicación. Un fixture no es una observación vigente de una base real.

### A05 — Descubrimiento y resolución

Explorar las raíces de metadatos configuradas por la aplicación, identificar formatos mediante `apiVersion`, indexar por tipo e identificador declarado y resolver referencias sin depender del orden de lectura. Rechazar definiciones duplicadas dentro del mismo tipo y referencias inválidas. Los elementos del diccionario tienen sus identidades declaradas según el esquema del diccionario; no exigir un `id` de documento que no exista en ese formato.

La búsqueda no debe extenderse arbitrariamente a otros directorios ni a archivos suministrados por el cliente. No se descubre una conexión a partir de una petición del navegador. Descubrir un documento no lo convierte en un destino publicado.

**D01:** concretar carga de raíces, tratamiento de enlaces simbólicos y errores, agrupación por módulo, atomicidad del catálogo, referencias entre módulos y comportamiento al recargar. Mantener el límite de seguridad y las validaciones del resolutor existente. No introducir recarga dinámica compleja si basta un arranque explícito.

## 3. Conexiones y vinculación física

### A06 — `primary` y selección de otras conexiones

Una aplicación puede trabajar simultáneamente con varias bases, incluso de motores distintos. Si no se especifica conexión, se utiliza `primary`. Una conexión explícita prevalece. Si la solicitada no existe, o no existe `primary` cuando se requiere la predeterminada, error de configuración; nunca buscar silenciosamente en otras bases.

La configuración de conexiones y la correspondencia física están separadas de los modelos neutrales. Las credenciales y opciones del motor son información del backend. Los secretos no se versionan ni llegan al frontend.

### A07 — Identidad lógica y física, y valores predeterminados

La definición lógica mínima acordada es:

```yaml
apiVersion: arp.logical/v1
id: demo.items
```

`physical` es opcional: si se omite, toma el valor de `id`. `fields` es opcional: si se omite, no se añade ninguna especialización al modelo inferido a partir de la definición física. El `id` lógico identifica el modelo funcional; `physical` referencia un recurso físico abstracto, no una conexión o tabla SQL. Pueden existir varias entidades lógicas sobre el mismo recurso físico.

Para `demo.items`, sin vinculación explícita:

| Concepto | Resolución por defecto |
|---|---|
| Identificador lógico | `demo.items` |
| Referencia física | `demo.items` |
| Conexión | `primary` |
| Tabla | `items` (último segmento de la referencia física) |
| Base/esquema | Predeterminado de la conexión |

Una vinculación explícita permite cambiar el recurso SQL sin cambiar el modelo lógico. Si un nombre predeterminado es ambiguo o se necesita distinguir recursos homónimos, declarar la vinculación correspondiente; no explorar otras bases en busca de coincidencias.

**P01 — Bocetos de sintaxis de configuración (todavía no esquemas aprobados):**

```yaml
# config/databases.yaml
databases:
  primary:
    driver: mariadb
    host: ${DB_HOST}
    port: 3306
    database: demo
    username: ${DB_USER}
    password: ${DB_PASSWORD}
  historical:
    driver: mysql
    database: legacy
  warehouse:
    driver: postgresql
    database: inventory
```

```yaml
# config/physical-bindings.yaml
demo.items:
  connection: warehouse
  table: products
demo.customers:
  connection: historical
  table: old_customers
```

La intención y las convenciones se han aceptado; nombres exactos de propiedades, validación, resolución de variables, esquema explícito y forma de integrar factorías de conexiones siguen pendientes de formalizar. No asumir que `${...}` ya lo interpreta ARP. Una misma aplicación puede referenciar dos recursos distintos sin colisiones por nombre de tabla. Cualquier selección de tenant o ámbito que se admita debe resolverse y autorizarse en el servidor, no confiar en un selector enviado por el usuario.

**E:** el PHP actual dispone de proveedores y registro explícito; todavía requiere `physical` y `fields` en el esquema lógico. La persistencia física existente utiliza `<hash>.physical.yaml` con una clave que incluye datos de aplicación, conexión, proveedor y recurso. El directorio es configurable y la caché se invalida de manera controlada. No cambiar la clave por nombres legibles que puedan colisionar; una exportación legible es una mejora opcional posterior.

## 4. Definiciones físicas, lógicas y diccionario

### A08 — Physical Definition generada y de solo lectura

La definición física depende de la base de datos. No es un YAML de negocio mantenido manualmente. Se obtiene por introspección, se puede conservar como artefacto generado y debe regenerarse al invalidar la observación tras un cambio de esquema. Nunca se presume que una observación antigua o ilustrativa acredita el esquema actual.

Se contempla generación en ambos sentidos, como ayuda de autoría, no como sincronización automática:

| Recorrido | Resultado |
|---|---|
| Base existente → física | Observación de la realidad, verificable. |
| Física → lógica | Posible borrador editable, no deducción de semántica empresarial. |
| Lógica + diccionario → propuesta física | Estructura prevista, dependiente del adaptador, aún no observada. |
| Propuesta física → DDL autorizado → base → física | Crear expresamente y volver a observar el resultado. |

No sobrescribir metadatos de negocio ni ejecutar cambios SQL por cargar o editar un YAML. Distinguir estructura prevista de estructura observada. El CRUD inicial utiliza la base existente; generación de DDL queda aplazada. La gramática para un modelo lógico autónomo (tipos directos, PK, nulabilidad, identidad, defaults, unicidad y geometría) aún no está cerrada.

Una introspección puede identificar columnas, tipos abstractos demostrados, rangos, nulabilidad, claves, índices y relaciones. No puede inferir de manera fiable significado empresarial, elemento del diccionario, permisos o campos a publicar. Etiquetas generadas son sugerencias. No trasladar automáticamente al modelo lógico restricciones que solo describen la capacidad física actual.

**D02:** especificar herramientas de generación de borradores y creación inicial de tablas cuando hagan falta. No se ha aprobado ninguna gramática nueva de autoridad declarativa; las propuestas históricas `CDS`/`DATABASE` no son funcionalidades activas.

### A09 — Data Dictionary y Logical Definition neutrales

El diccionario puede usarse sin base de datos y no contiene localizadores de almacenamiento. Reutiliza los once tipos abstractos existentes: BOOLEAN, STRING, TEXT, INTEGER, DECIMAL, UUID, DATE, TIME, DATETIME, ENUM y BINARY. INTEGER conserva su representación exacta; no recuperar los tipos enteros antiguos como alias. La lógica puede especializar campos con restricciones y referencias al diccionario. La lógica de dominio no se reduce a la capacidad de un `TINYINT` ni a una clase PHP.

Ejemplo funcional enriquecido, basado en las definiciones reales (con la omisión de `physical` según A07):

```yaml
# metadata/dictionary/common.yaml
apiVersion: arp.dictionary/v1
elements:
  - id: common.code
    type: STRING
    label: Código
    constraints:
      minimumLength: 1
      maximumLength: 12
```

```yaml
# metadata/modules/demo/logical/items.yaml
apiVersion: arp.logical/v1
id: demo.items
fields:
  code:
    dictionary: common.code
  rating:
    label: Valoración
    constraints:
      minimum: '0'
      maximum: '10'
```

El tipo de un campo no especializado puede inferirse de la observación física. Esa inferencia es **dependiente de la observación** aunque el YAML de autoría no contenga SQL; no equivale a declarar el mismo dominio empresarial en todos los motores. Si se exige invariancia del dominio entre motores, declararlo explícitamente mediante diccionario o restricciones neutrales admitidas. La validación no debe inventar un tipo o una conversión cuando no dispone de evidencia suficiente.

**E:** el resolutor actual indexa definiciones físicas y lógicas separadamente, vincula `physical`, infiere campos y aplica overlays. El soporte real de restricciones depende del perfil probado. No confundir todas las propiedades permitidas por un esquema con capacidades efectivas del runtime.

### A09a — Incremental authoring and projection policy (29 December 2026)

Accepted design direction for incremental functional qualification, not an amendment to the executable schemas
or a claim of runtime support. See [the decision record](decisions/ARP-METADATA-AUTHORING-001.md).
The current explicit-list projection contract remains in force until the corresponding functional increment.

## 5. Compatibilidad física y lógica

### A10 — Recuperación de los cinco estados

Se recupera el diseño histórico de cinco estados y se acepta permitir operaciones demostrablemente seguras en caso de desalineación. Esto modifica el criterio restrictivo anterior de exigir que todo el dominio lógico sea representable antes de ofrecer escritura gestionada. No modifica por sí solo el código actual.

| Estado | Interpretación acordada |
|---|---|
| `OPTIMO` | El almacenamiento admite todo el dominio lógico utilizando la representación física más ajustada disponible según el motor. |
| `SINCRONIZADO` | Admite todo el dominio lógico, aunque disponga de capacidad superior a la necesaria. |
| `DESALINEADO` | Admite una parte verificable del dominio lógico; pueden existir operaciones seguras. |
| `INCOMPATIBLE` | Incompatibilidad demostrada que impide garantizar determinadas operaciones. |
| `NO_VERIFICADO` | Falta evidencia para determinar la compatibilidad; no presumir seguridad. |

Evaluar por campo, entidad, proyección y operación. Un diagnóstico estructural no es por sí mismo un permiso, ni una prohibición global para todo el recurso. Incluso en `OPTIMO`, una escritura puede estar prohibida por la aplicación o no ser soportada por el ejecutor.

Ejemplo de dominio lógico `INTEGER 0..1000` sobre MariaDB:

| Capacidad física | Estado de ejemplo |
|---|---|
| `SMALLINT UNSIGNED` (0..65535) | `OPTIMO`, bajo el criterio del tipo entero con signo/capacidad apropiada más ajustado del motor. |
| `INT UNSIGNED` (0..4294967295) | `SINCRONIZADO`. |
| `TINYINT UNSIGNED` (0..255) | `DESALINEADO`. |

En el último caso, CREATE o UPDATE con `100` o `200` pueden permitirse; con `500` deben rechazarse. Una actualización de otro campo, una consulta o una eliminación pueden permitirse si todas sus condiciones se cumplen. No modificar el modelo lógico a 255 para ocultar la desalineación. Mantener el dominio lógico y calcular el efectivo por separado. Si se amplía la tabla de manera autorizada, regenerar la observación y reevaluar.

No se admite redondeo, truncamiento, conversión con pérdida ni ampliación ficticia de la capacidad. Una intersección matemática no basta si no está demostrada su representabilidad real, si hay reglas dependientes, restricciones desconocidas, permisos o garantías transaccionales insuficientes. En ningún caso el diagnóstico de desalineación justifica omitir la validación del backend.

**D03 — Formalización de los estados:** antes de implementar `ARP-META-004`, concretar criterio de optimalidad por adaptador, agregación de estados, dimensiones de compatibilidad y matriz de operaciones. Precisar qué se hace con estructuras sin identidad, campos obligatorios ocultos, restricciones físicas desconocidas y tipos cuya intersección no puede expresarse sin pérdida. No confundir estados estructurales con estados de conexión, autorización o ejecución. Definir los códigos serializados definitivos y sus pruebas. Los cinco nombres de la tabla son los acordados como modelo conceptual; el paso desde los códigos existentes debe ser explícito.

**E:** el borrador `contract-v1-draft.md` conserva estos cinco estados, pero no los activa. El resolutor actual emplea `compatible`, `incompatible` y `not-verified`; puede rechazar por `DOMAIN_NOT_REPRESENTABLE`. No afirmar que ya existe la nueva política de intersección.

### A11 — Datos históricos independientes del esquema

Un dato almacenado puede ser inválido respecto a las restricciones funcionales actuales aunque la estructura sea compatible. Si `rating` tenía rango 0..100 y ahora 0..10, un valor histórico de 50 puede mostrarse y mantenerse al actualizar un campo independiente. No se acepta introducir 50 en un alta o volver a enviar ese campo como cambio. Cambiarlo a 8 sí es admisible. Deben verificarse las reglas dependientes de la modificación; no se garantiza que cualquier campo independiente pueda modificarse bajo cualquier circunstancia.

El cliente no debe reenviar el registro entero para efectuar un cambio parcial. Separar ausencia, nulo, cadena vacía, valor válido y borrador sin interpretar. Mantener por separado la evidencia de auditoría de datos históricos y la compatibilidad del esquema.

## 6. Projection y CRUD elemental

### A12 — Proyección explícita con operaciones por defecto

La proyección determina qué campos y operaciones forman parte del recurso. La lista de campos se mantiene explícita: una columna añadida a la tabla nunca se publica automáticamente. El orden de `fields` sirve como orden inicial de presentación. La proyección directa que omite `operations` contempla las cinco operaciones; una lista vacía contempla ninguna.

Definición mínima acordada para el caso de prueba:

```yaml
# metadata/modules/demo/projections/items.crud.yaml
apiVersion: arp.projection/v1
id: demo.items.crud
source:
  entity: demo.items
fields: [id, code, rating]
```

| Propiedad | Regla |
|---|---|
| `apiVersion` | Obligatoria. |
| `id` | Obligatoria. |
| `source` | Obligatoria; entidad o proyección de origen según el esquema. |
| `fields` | Obligatoria y explícita. |
| `operations` | Opcional; cinco básicas si el origen es una entidad. |

Una proyección de lectura puede declarar `operations: [LIST, GET]`. Una proyección derivada puede restringir campos y operaciones, no ampliar los de su origen. Si omite `operations`, hereda las operaciones de su origen, no las cinco por defecto. Rechazar referencias circulares y referencias a campos inexistentes. La autorización se aplica después, no se hereda de una proyección.

El ejemplo real vigente usa `demo.items.public` y una lista explícita de cinco operaciones. No cambiar ese identificador durante una reorganización editorial. `demo.items.crud` representa la convención acordada para el nuevo ejemplo de autoría; la migración concreta queda para la tarea funcional correspondiente.

### A13 — Identidad, claves y formulario predeterminado

La identidad de la fila procede de la definición física y el registro confiable. No repetir la PK en la proyección. La clave simple o compuesta conserva todos sus componentes y su orden. La clave asignada por el usuario se puede introducir durante CREATE; una clave de registro existente no cambia en UPDATE básico. Una identidad generada por el servidor no se edita. Sin identidad demostrada no se habilita el perfil de escritura gestionada. La referencia opaca para una clave oculta es una capacidad específica, no una garantía de que todos los runtimes la soporten.

Un CRUD básico se obtiene sin YAML adicional de presentación. Angular puede generar un listado y formulario elementales a partir de la proyección efectiva y de los metadatos. El diccionario, los overlays lógicos y la personalización del layout son progresivos. La aplicación sigue teniendo que registrar/publicar el destino y aportar sus políticas.

**E:** META-003A incorpora la opcionalidad acordada en los esquemas candidatos y verificadores estáticos;
la adopción del runtime sigue pendiente. El escritor de la demo MariaDB usa una PK explícita; autogeneración y defaults
generales siguen pendientes.

## 7. Seguridad, registro y publicación

### A14 — Cuatro niveles de control independientes

Para ofrecer y ejecutar una operación deben cumplirse simultáneamente:

| Nivel | Qué decide | Responsable |
|---|---|---|
| Declaración | Está contemplada por la proyección. | Metadatos de aplicación. |
| Publicación | El destino y la operación se exponen a ese canal. | Aplicación anfitriona. |
| Habilitación | Existen capacidades y garantías técnicas suficientes. | ARP y ejecutor registrado. |
| Autorización | Está permitida para el contexto, usuario, registro y campos. | Política de aplicación, aplicada por ARP. |

El conjunto efectivo es la intersección de los cuatro. Descubrir una definición no implica publicarla; publicar no implica acceso anónimo; ocultar un botón no es una política de seguridad. Una proyección interna puede ser utilizada por servicios de aplicación sin estar expuesta al canal HTTP. La aplicación no debe poder saltarse las garantías de un ejecutor gestionado atribuyéndole capacidades no demostradas.

Publicación explícita como comportamiento de referencia. Puede contemplarse un modo automático expresamente seleccionado y limitado a un ámbito confiable; nunca elimina autorización ni habilitación. En ausencia de autorización configurada no se concede acceso, salvo política pública explícita de la aplicación. No imponer RBAC ni un modelo específico de autenticación.

**P02 — Configuración de publicación:** el contrato candidato mínimo queda concretado en
[ARP-META-006A](features/arp-meta-006a.md), mediante `config/publications.yaml` y
`apiVersion: arp.publications/v1`. `publications` es un mapa por identificador público;
`projection` omitida usa ese identificador y `operations` omitidas heredan las de la proyección resuelta.
Una lista explícita solo puede reducirlas; `[]` no publica ninguna operación. Los campos proceden de la
proyección sin repetirse. Archivo ausente significa ningún destino publicado declarativamente.
Se rechazan referencias inexistentes, duplicados, null y ampliaciones indebidas.

No se introduce publicación automática ni cargador de runtime. El registro de ejecutores, habilitación
y autorización siguen siendo controles independientes. No permitir que el frontend elija libremente
proyecciones, rutas de archivo, clases ejecutables, nombres SQL o conexiones.

### A15 — Exposición mínima al frontend

Si un usuario no puede crear, ARP no envía CREATE como capacidad, y Angular/AUR no muestran la acción. Si una petición manipulada llega al backend, ARP la rechaza. Igual criterio para las demás operaciones y campos. La autorización se reevalúa en cada petición, incluido el acceso a valores de diagnóstico y a registros concretos.

La autorización puede restringir operaciones, entidad, fila y campo. Un usuario con permiso UPDATE general puede carecer de permiso sobre una fila concreta o sobre un campo de esa fila. Los metadatos iniciales no garantizan la vigencia de un permiso; se necesita restricción efectiva por registro y comprobación actual en el servidor. No revelar identificadores, etiquetas, referencias de layout, valores de campos ni errores que permitan deducir información no autorizada.

No ofrecer acciones no autorizadas ni siquiera deshabilitadas en el primer perfil. La posibilidad de mostrar acciones desactivadas cuando resulte útil queda expresamente aplazada (D04). Tampoco es necesario definir ahora `visible`, `enabled`, `disabledReason` u otras propiedades de presentación remota. Un bloqueo de edición/guardado local debido a validación o a una petición en curso es una cuestión diferente.

**D04:** concretar publicación, registro, interfaz de políticas y capacidades por fila/campo, con pruebas de peticiones manipuladas. Aplazar la semántica de acciones visibles pero desactivadas. Las reglas de negocio y autorización de filas siguen siendo propiedad de la aplicación. No adelantar un sistema de roles universal.

## 8. Presentación del CRUD: propuestas conservadas, todavía no cerrar gramática

### P03 — Una definición neutral de presentación y catálogo único de campos

La necesidad de pestañas y paneles está identificada. La organización del formulario debe poder personalizarse sin duplicar la definición semántica de los campos, ni convertir la proyección en una descripción de widgets. El CRUD elemental no necesita esa personalización. El listado y formulario pueden usar conjuntos/órdenes diferentes dentro de los campos permitidos. La estructura declarativa no define HTML, CSS, controles Angular ni un tema concreto.

### P04 — `arp.crud/v1` opcional

Propuesta para una tarea posterior, no un nuevo esquema aprobado. Se contempla un documento `metadata/modules/demo/crud/items.yaml` que referencia una proyección y organiza lista y formulario. Ejemplo preservado de la conversación:

```yaml
apiVersion: arp.crud/v1
id: demo.items
projection: demo.items.crud
label: Artículos
list:
  fields: [id, code, rating]
form:
  tabs:
    - id: general
      label: Datos generales
      panels:
        - id: identification
          label: Identificación
          fields: [id, code]
    - id: additional
      label: Datos adicionales
      panels:
        - id: evaluation
          label: Valoración
          fields: [rating]
```

También se propuso admitir `form.fields` directamente y `form.panels` sin pestañas. Si no se define formulario, generar uno básico con los campos permitidos. Los campos referenciados se describen una sola vez; lista, pestañas y paneles referencian sus identidades.

ARP resuelve y sanea la descripción efectiva: elimina referencias no autorizadas y, cuando quedan vacíos, paneles y pestañas que no contienen otro contenido autorizado. Angular adapta esta estructura y AUR la representa según el tema. El layout nunca puede volver a exponer un campo excluido, conceder autorización o cambiar restricciones semánticas.

**D05:** decidir ubicación y formato definitivo de la personalización, normalización de estructuras sencillas, identidad de CRUD frente a destino y proyección, catálogo de acciones, tratamiento de campos omitidos deliberadamente, desconocidos, duplicados, paneles vacíos y orden. Se propuso colocar campos autorizados sin ubicación explícita en un panel adicional por defecto, pero no confundir «omitido del layout» con «expresamente excluido de la vista». Concretar esa distinción antes de fijar el formato. No introducir todavía agrupaciones avanzadas, controles particulares, columnas, filtros, acciones por fila, maestro-detalle ni DSL visual completo.

**E:** AUR ya admite `FormDefinition`, `FormLayout`, `LayoutTab`, `LayoutSection`, `LayoutGroup`, `ContextAction`, `ListGrid`, `DetailGrid` y composición determinista. Showcase demuestra pestañas, secciones y colecciones usando estructuras TypeScript. `panels` en el boceto neutral puede mapearse a `LayoutSection`, con grupos generados cuando se requiera; no es una obligación de que ARP use los nombres internos de AUR. La integración con el CRUD real aún no existe.

## 9. Comunicación ARP–frontend: propuesta y candidato mínimo

### A16 — Separación de responsabilidades de comunicación

La dirección de diseño es mantener metadatos, solicitudes de lectura, solicitudes de escritura, resultados y diagnósticos como conceptos separados. Pueden compartir una envoltura y un mecanismo de invocación; no son necesariamente cinco endpoints, cinco esquemas independientes ni un mandato CQRS. No repetir la definición del CRUD en cada respuesta de datos. El contrato de transporte debe ser reutilizable por consumidores distintos de Angular/AUR.

El JSON normativo completo, su versionado, las reglas de evolución y el transporte se cierran **después** de estabilizar las definiciones. No establecer ahora propiedades nuevas en los parsers ni añadir una API por el mero hecho de haber mostrado un ejemplo.

### P05 — Metadata neutral

**Candidato mínimo API-001/002A:** [especificación](features/arp-api-001-002a.md),
[esquemas](../schemas/api/v1/metadata.schema.json) y fixtures compartidos concretan catálogo autorizado,
`arp.metadata/v1`, operaciones de campo, `requiredOnCreate`, identidad compuesta/opaca y paginación.
El ejemplo de discusión siguiente se conserva como antecedente: `projection`, layouts y miembros omitidos
no describen la respuesta candidata. El formato neutral se distingue del perfil HTTP provisional de tres
operaciones, sin implementar runtimes ni publicar versión. D06/D07 se acotan en la especificación; sus
aspectos avanzados y la adopción PHP/Angular siguen pendientes.

Ejemplo de discusión, no JSON Schema definitivo:

```json
{
  "apiVersion": "arp.metadata/v1",
  "target": "demo.items",
  "projection": "demo.items.crud",
  "label": "Artículos",
  "operations": ["LIST", "GET", "CREATE", "UPDATE", "DELETE"],
  "fields": [
    {
      "name": "id", "label": "Identificador", "type": "INTEGER",
      "nullable": false, "key": true,
      "operations": ["LIST", "GET", "CREATE"]
    },
    {
      "name": "code", "label": "Código", "type": "STRING",
      "nullable": false,
      "constraints": {"minimumLength": 1, "maximumLength": 12},
      "operations": ["LIST", "GET", "CREATE", "UPDATE"]
    },
    {
      "name": "rating", "label": "Valoración", "type": "INTEGER",
      "nullable": false,
      "constraints": {"minimum": "0", "maximum": "10"},
      "operations": ["LIST", "GET", "CREATE", "UPDATE"]
    }
  ],
  "pagination": {"defaultLimit": 10, "maxLimit": 100},
  "list": {"fields": ["id", "code", "rating"]},
  "form": {
    "tabs": [
      {"id": "general", "label": "Datos generales", "panels": [
        {"id": "identification", "label": "Identificación", "fields": ["id", "code"]}
      ]},
      {"id": "additional", "label": "Datos adicionales", "panels": [
        {"id": "evaluation", "label": "Valoración", "fields": ["rating"]}
      ]}
    ]
  }
}
```

`target` identifica el destino de invocación; `projection` su proyección efectiva. El identificador predeterminado del destino debe concretarse. `operations` del recurso informa de lo ofrecido al usuario; las capacidades de campo distinguen lectura, alta y modificación. Este ejemplo no afirma que la sintaxis de capacidades de campo ya esté aprobada. Asegurar que un permiso de escritura no implique lectura, y que un campo obligatorio no se considere nullable o con default por estar oculto. Los permisos por fila pueden restringir los generales.

**D06 — Decisiones específicas pendientes:**

- Identificación y versión del formato, obligatoriedad y valores por defecto de cada propiedad, compatibilidad de lectores.
- Forma de capacidades de campo y fila, lectura frente a edición y presencia en CREATE, PK compuesta, PK oculta y generada, identidad y referencias opacas.
- Representación de restricciones lógicas y efectivas y estados: anteriormente se mostraron tanto `constraints` + `effectiveConstraints` como `constraints` efectiva + `compatibility`. No se ha elegido entre las dos formas. El backend debe conservar ambos dominios y no exponer detalles de infraestructura.
- Paginación y límites, metadatos de localización, ayudas/etiquetas, presentación opcional y política de refresco cuando cambien permisos, proyección o esquema. No confiar en una caché de capacidades compartida entre usuarios.
- Formas de diagnóstico y códigos, datos que pueden exponerse de los conflictos, errores por campo y generales.

No enviar motor de BD, conexión, SQL, nombres físicos internos no necesarios, credenciales, reglas internas ni componentes AUR. Utilizar tipos abstractos, restricciones autorizadas y valores exactos. El frontend debe poder construir una interfaz funcional sin conocer el motor. El backend conserva autoridad de validación.

### E01 — Transporte de demostración que ya existe

API-001/002A añade el candidato `GET /demo/crud/targets` y selección pública explícita en metadata,
conservando POST invoke. El estado observado descrito a continuación es anterior a su adopción; no se
atribuye a PHP ni a Angular implementación de las nuevas rutas o del formato neutral.

El ejemplo PHP ofrece `GET /demo/crud/metadata` y `POST /demo/crud/invoke`, con identificador `arp-demo-php-crud/1`. El `target` registrado es `demo.items` y la proyección real `demo.items.public`. Los campos incluyen `name`, `label`, `type`, `constraints`, `nullable` y `key`. El endpoint de metadatos de la demo usa una composición local fija, no un resolutor general de permisos efectivos de producción.

La invocación neutral real utiliza `target`, `operation` e `inputs`. Las cinco operaciones funcionales se transportan por POST, incluso LIST/GET. Una eventual API REST podría representar LIST/GET por GET, CREATE por POST, UPDATE parcial por PATCH y DELETE por DELETE; PUT no debe confundirse con modificación parcial. No se decide ahora RPC frente a REST. ACTION no se incorpora al enum de Projection: corresponde a un futuro servicio/operación registrada con contrato propio.

Ejemplo de LIST real del perfil demo:

```json
{"target":"demo.items","operation":"LIST","inputs":{"limit":10,"page":1}}
```

Ejemplo ilustrativo de respuesta, con forma de la demo:

```json
{
  "status": "success",
  "output": {
    "records": [
      {
        "key": {"components":[{"field":"id","type":"INTEGER","value":"1"}]},
        "values": {"id":"1","code":"ART-001","rating":"5"}
      }
    ],
    "page": {"limit":10,"hasMore":false,"next":null}
  },
  "diagnostics": []
}
```

Las cadenas preservan valores enteros/decimales exactos; un booleano es booleano y nulo es nulo. No convertir valores de negocio a `Number`/float en Angular ni usar el texto localizado como representación de persistencia. El ejemplo es ilustrativo; no afirma que `ART-001` sea el contenido real de la primera fila seed.

### A17 — Garantías de operaciones que se deben preservar

Los contratos históricos, la demo y el manual previo describen las siguientes garantías. La forma final de las peticiones HTTP es pendiente, pero no se deben perder sus semánticas:

| Operación | Garantía y datos conceptuales |
|---|---|
| LIST | Lectura autorizada, campos expuestos, paginación limitada, identidad por registro. |
| GET | Identidad autorizada; no confundir registro inexistente/inaccesible con permiso para escribir. |
| CREATE | Valores aportados, identidad según capacidad, validación de presencia y dominio, sin upsert implícito. |
| UPDATE | Solo cambios, valores base para los campos afectados, comparación y escritura atómicas; PK no modificable. |
| DELETE | Identidad y evidencia de estado leído, consentimiento y comparación atómica; no borrar a ciegas. |

En UPDATE no reenviar todos los valores por comodidad. Un cambio concurrente de otro campo se conserva cuando no afecta a invariantes dependientes. Un conflicto de cualquier campo solicitado impide toda esa escritura. Comparación de valores actuales no detecta por sí sola el historial A→B→A. No confirmar sobrescrituras ni reintentar escrituras a ciegas.

La demo usa `confirmedValues` completos para DELETE, comprueba los valores actuales y obtiene evidencia privada del mismo host antes de eliminar. El contrato neutral del núcleo contempla una precondición opaca. No convertir el mecanismo local de la demo en un requisito público sin discutirlo. La demo exige recarga ante conflicto UPDATE y usa paginación acotada por número de página; no confundirla con un cursor persistente o instantánea estable entre peticiones.

**D07 — Invocaciones, resultados y recuperación:** cerrar por separado el formato exacto de entrada/salida de LIST/GET/CREATE/UPDATE/DELETE, los estados y códigos de diagnóstico, el transporte, las precondiciones, confirmaciones, paginación, refresco y pérdida de respuesta. Una respuesta de error no siempre demuestra rollback; si se desconoce el resultado del commit no repetir automáticamente la operación. El manual previo contiene los ejemplos reales de las cinco operaciones, los límites del perfil y sus resultados. No añadir endpoints, ACTION, idempotencia general ni sobrescritura forzada en la primera reorganización de metadatos.

## 10. Angular y AUR

### A18 — Adaptación local y separación de UI/negocio

Angular recibe metadatos y datos autorizados y los adapta a la API pública de AUR. AUR no realiza llamadas HTTP ni interpreta YAML ARP. AUR emite intenciones, gestiona edición, sesión y validación de interfaz. Angular decide qué invocación enviar, interpreta su resultado y actualiza la sesión. No es necesario crear ahora un repositorio de contrato AUR independiente ni una nueva biblioteca de adaptación.

| Dato o intención | Destino o uso en AUR |
|---|---|
| Catálogo de campos y acciones | `FormDefinition`, acciones contextuales |
| Listado y registros | `ListGridContext`, `ListGrid`, `rowSelected` |
| Formulario y layout | `FormComposition`, `FormLayout` |
| Tipos abstractos | Artefactos `field.*` y presentaciones admitidas |
| Restricciones efectivas | Plan de validación y contextos |
| Documento aceptado y borrador | `DocumentSession`, `createDocumentState`, `bindDocumentEditor` |
| Ediciones | `fieldEdit`/`fieldChange`, adaptadores de intención |
| Guardar | `session.submit(plan)` y transporte decidido por Angular |
| Resultado | `session.resolve(submission, outcome)` y, si procede, `recover` |

AUR ya distingue ausencia, nulo, valor y raw. Sus identificadores de sesión y revisión local no son tokens de autorización ni versiones del servidor. No serializar objetos internos de AUR como protocolo ARP. En caso de rechazo conservar borrador; un éxito que solo devuelve clave o `changed: true` no acredita el documento aceptado completo. Recuperarlo por lectura autorizada; usar los mecanismos `committed`/`uncertain` cuando corresponda. No dar por confirmadas validaciones de servidor sin evidencia.

Los cinco temas oficiales deben funcionar con exactamente los mismos datos, intenciones y lógica. El tema controla presentación y distribución, nunca política de persistencia. Mantener posibilidad de tema externo y fallback. La demostración no exige terminar todo el rediseño visual antes del CRUD, pero sí que cada tema supere el recorrido funcional cuando llegue la integración.

**D08:** mapeo exacto de metadatos y capacidades por operación/registro a AUR, representación y recuperación de errores, plan de validación de valores históricos, preservación de borrador, sesión y foco al cambiar de tema. Cerrar al disponer del contrato de metadatos y operaciones. No duplicar el motor de formularios existente.

**E:** el cliente Angular real ya ejecuta CRUD PHP, pero su tabla y controles son HTML nativo específicos de la demo. Usa la estructura exterior de temas AUR, no el flujo completo de `ListGrid`/`FormComposition`/`DocumentSession`. Showcase usa la API pública de AUR con datos y guardado simulado; no acredita persistencia en MariaDB. El manual anterior documenta el flujo y las fuentes de ambas aplicaciones.

## 11. Inventario de pendientes y secuencia de tareas

La prioridad de desarrollo del MVP es:

1. `META-003`: contrato mínimo y adopción PHP.
2. `META-006` mínimo: registro, publicación, habilitación y autorización.
3. `API-001/002` mínimo, reutilizando el transporte existente.
4. `AUR-001`.
5. Validación del MVP mediante una segunda entidad sin código específico.

`META-004` y `META-005` se aplazan hasta después del MVP. Se conservan todos sus acuerdos,
pendientes, motivaciones y criterios de activación; el aplazamiento no reduce las garantías actuales.

La prioridad inmediata es completar el modelo mínimo. Los identificadores de tarea siguientes consolidan la secuencia
propuesta en la conversación; no constituyen una orden de implementar todas las fases. Se podrá dividir una tarea en
incrementos más pequeños, especialmente cuando un contrato común deba propagarse a distintos runtimes. Primero se revisa
el contrato y luego la implementación que lo consume.

| Tarea | Alcance acotado y dependencia | Cierre verificable |
|---|---|---|
| `ARP-META-001` | Organización y terminología en `arp-contract` (A01–A05); registrar las demás decisiones, no implementarlas. | Documento maestro versionado, estructura de referencia, rutas y referencias coherentes; contratos existentes intactos o incompatibilidad explícitamente aplazada. Comprobaciones contractuales y documentales pertinentes. |
| `ARP-META-002A` | Contratos mínimos de conexión y descubrimiento, subconjunto de META-002. | Integrado en `4e15c64`, PR #28. Evidencia y límites en la sección de estado de ARP-META-002A. |
| `ARP-META-002` | Conexiones, vinculación y descubrimiento (A04–A09; P01/D01). | Incremento mínimo cerrado en las revisiones registradas arriba; evidencia PHP en `docs/conformance.md`: `primary`, conexión alternativa, referencia explícita, duplicado, recurso inexistente, sin búsqueda alternativa. Una tabla existente, ninguna creación DDL. |
| `ARP-META-003` | Opcionalidad lógica y proyecciones (A07, A09, A12–A13). | Actualizar esquemas y resolución: omitir `physical`/`fields`, cinco operaciones directas, lista vacía, herencia derivada, prohibición de ampliar capacidades y exposición de nuevas columnas. Mantener ejemplos previos compatibles. |
| `ARP-META-004` | Cinco estados y dominios efectivos (A10–A11; D03). | Definir semántica y vectores antes de implementar. Probar 100 aceptable y 500 rechazado en dominio 0..1000 sobre capacidad 0..255, campos independientes, garantías de lectura/escritura, datos históricos y falta de evidencia. |
| `ARP-META-005` | Definición CRUD opcional (P03–P04/D05), solo cuando se apruebe su gramática. | CRUD básico sin archivo visual y personalización elemental de lista/formulario, pestañas y paneles si se requieren. No cerrar aún todo el contrato ARP–AUR. |
| `ARP-META-006` | Registro, publicación, habilitación y autorización (A14–A15; P02/D04). | Catálogo de destinos confiable y permisos efectivos. No publicar por descubrimiento. Impedir CREATE/DELETE prohibidos aun enviando una petición manual; comprobar campos, filas y cambios de permiso. |
| `ARP-API-001` | Contrato neutral de metadatos (A16, P05/D06). | Esquema, ejemplos y pruebas; serialización efectiva PHP sin filtraciones. Orden, catálogo único de campos y layout si se ha cerrado su definición. No depender de AUR. |
| `ARP-API-002` | Invocaciones, resultados y diagnósticos (A16–A17/D07). | Peticiones y respuestas verificadas para las cinco operaciones; conservar garantías de concurrencia, confirmación y recuperación. Elegir transporte conscientemente, reutilizando lo que funciona. |
| `ARP-AUR-001` | Integración Angular/AUR (A18/D08). | Reutilizar APF y API pública; recorrido real de alta, consulta, edición y baja en los cinco temas. Verificar una segunda entidad sin otra plantilla ni controlador específicos. |

**Dependencias y control de alcance:** la seguridad existente se mantiene desde el primer cambio; `META-006` generaliza
registro y autorización, no significa que se puedan ofrecer operaciones inseguras durante las fases anteriores.
`META-005` queda aplazado hasta después del MVP y hasta disponer de una necesidad concreta de presentación. Esta
posibilidad no elimina P03/P04 del registro ni reabre sus principios. `META-004` también queda después del MVP y podrá
subdividirse en decisión contractual y ejecución PHP. No invertir esfuerzo en completar portabilidad Java/.NET,
publicación npm ni reorganización interna de AUR como condición de la primera prueba PHP.

### 11.1. Pendientes explícitamente fuera del incremento básico

| Pendiente | Momento de tratamiento |
|---|---|
| DDL, generación inicial desde lógica, migraciones y generador de borradores | Cuando se cierre el modelo lógico autónomo y exista necesidad real; conservar A08/D02. |
| Defaults, identidad automática, comentarios, CHECK y otros hechos físicos no observados | Incremento con prueba de almacenamiento y contrato de presencia. |
| Acciones empresariales y Service Definition | Tras CRUD básico; despacho registrado y contrato propio, sin añadir ACTION indiscriminadamente a Projection. |
| Business Rule Definition, reglas dependientes avanzadas | Cuando la aplicación requiera integración específica; no imponer DSL ni estructura de código. |
| Filtros, ordenación, choices, relaciones, maestro-detalle | Incrementos funcionales posteriores; aprovechar componentes AUR existentes. |
| Acciones desactivadas visibles | Cuando haya un caso que lo justifique; no anticipar `disabledReason` en el contrato mínimo. |
| Temas y controles avanzados, rediseño completo, traducción de metadatos | No bloquear el primer CRUD; no renunciar a neutralidad, localización o personalización. |
| Portabilidad completa y conformidad de Java/.NET y otros proveedores | Después de estabilizar la referencia PHP; las capacidades deben demostrarse en cada runtime. |

No se debe eliminar un pendiente por haberlo aplazado. Debe conservarse con su motivación, dependencia y criterio de activación. Los principios acordados seguirán vigentes aunque se posponga la implementación.

## 12. Primera solicitud a Codex — ARP-META-001

**Repositorio:** `arp-contract`. **Rama propuesta:** `feature/arp-meta-001`. Trabajar sobre `main` actualizado y limpio. Una sola tarea, sin cambios funcionales.

### Objetivo

Incorporar este registro de decisiones a la documentación versionada, normalizar la estructura activa del repositorio y reducir la denominación histórica CDS sin romper la compatibilidad con los consumidores. Leer `AGENTS.md`, `.editorconfig` y las notas relevantes de Engram antes de editar. El registro versionado será la referencia persistente; Engram ayudará a continuar el trabajo, no sustituye los acuerdos ni los contratos.

### Trabajo concreto

1. Incorporar este documento bajo `docs/` (nombre recomendado: `ARP-CRUD-decisiones-y-hoja-de-ruta.md`). Enlazarlo desde el README/documentación activa como referencia de decisiones. Mantener el manual de integración previo como descripción del estado observado y enlazarlo si se incorpora al repositorio; no convertir su contenido previo en la especificación vigente. Registrar explícitamente el significado de A/E/P/D. No eliminar los documentos históricos.
2. Revisar las rutas activas de esquemas, ejemplos, fixtures, herramientas, tests y workflows que aún usan CDS. Proponer y aplicar nombres descriptivos en la medida en que se trate de una reorganización editorial segura. Distinguir las rutas internas de las consumidas por `arp-php`, `arp-java`, `arp-dotnet` y el cliente común.
3. Actualizar referencias internas, manifiestos de rutas y comprobaciones afectadas. No modificar la gramática, tipos, IDs de fixtures, valores esperados ni semántica de los tests para que pasen debido al cambio de ruta.
4. Preservar el acceso a revisiones ya fijadas y documentar las dependencias externas. Si una ruta o `$id` es un contrato consumido externamente y su cambio requiere una migración coordinada, conservarla provisionalmente y registrar el pendiente y el plan de migración. No introducir alias o copias duplicadas sin acuerdo específico. La eliminación de namespaces CDS en runtimes no pertenece a esta tarea.
5. Documentar la estructura recomendada de aplicación (A04) y el estado de cada decisión. Las convenciones de `primary`, descubrimiento, opcionalidad y cinco estados son acuerdos de diseño, **no** cambios de esquemas en esta tarea.
6. No sustituir documentación histórica por versiones nuevas que falseen el estado de aquella revisión. Asegurar que los enlaces históricos sigan llevando al documento que describen; registrar excepciones justificadas.

### Límites

No implementar conexiones, descubrimiento, nuevos defaults, generación física, cinco estados, publicaciones, `arp.crud/v1`, `arp.metadata/v1`, cambios HTTP ni frontend. No modificar otros repositorios. No cambiar una versión, tag o release. No introducir un sistema nuevo de QA, una nueva librería ni una auditoría global.

### Verificación

Consultar las comprobaciones y CI existentes (`.github/workflows/contract-checks.yml`, herramientas de comprobación y tests afectados). Ejecutar las comprobaciones contractuales/documentales pertinentes en Docker cuando requieran dependencias; no instalar Node/npm/otras dependencias de desarrollo en el host. Usar `git diff --check`. No ejecutar un recorrido completo de navegador ni toda la integración multiruntime por una reorganización documental. Si una comprobación descubre una dependencia no contemplada, explicarla en lugar de ampliar el alcance sin permiso.

### Entrega

Un commit autocontenido. Informar de: commit, documentos y rutas modificados, comprobaciones concretas y resultados, referencias externas pendientes, riesgos y referencias CDS conservadas con motivo. Registrar en Engram los acuerdos y el estado de la tarea, sin secretos ni logs completos. No realizar push, PR, merge, tag ni publicación hasta revisión.

## 13. Política para las siguientes solicitudes

Cada solicitud a Codex debe contener:

- Identificador, repositorio, objetivo y alcance exacto.
- Acuerdos A aplicables y pendientes que se pretende resolver. Referencia a este documento en vez de volver a redactar una arquitectura completa.
- Cambios permitidos y explícitamente excluidos, evidencia de aceptación y pruebas relevantes.
- Resultado esperado: commit, resumen, verificaciones y riesgos. No modificar repositorios adyacentes sin tarea específica.

Preservar pruebas existentes y usar Docker. Pruebas focalizadas por cambio; integración vertical al cerrar un bloque funcional; pruebas exhaustivas de empaquetado, distribución y reproducibilidad solo cuando procedan. Para AUR respetar su política QA vigente y emplear sus runners, sin duplicar la infraestructura. Una ejecución manual desde terminal puede acreditar los resultados sin consumir cuota de agente innecesaria; no atribuir un resultado no ejecutado.

Al cerrar una tarea, actualizar este registro con la evidencia de implementación (repositorio, commit, tests y límites), conservar el identificador de los acuerdos y trasladar las cuestiones descubiertas a pendientes. Las nuevas decisiones requieren revisión explícita. Evitar acumular documentación paralela contradictoria: el registro identifica qué se aprobó, el contrato versionado especifica qué es ejecutable y el manual muestra cómo utilizarlo.

## 14. Evidencia y fuentes de referencia

Las revisiones siguientes se examinaron durante la elaboración del manual previo y las conversaciones posteriores; no se han reejecutado pruebas en esta consolidación. Son referencias a un estado concreto, no afirmaciones sobre futuros cambios en `main`.

| Repositorio y revisión | Evidencia relevante |
|---|---|
| [arp-contract `e3c2c08`](https://github.com/alxarafe/arp-contract/tree/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c) | Pin de los YAML de demo PHP. [Ejemplos](https://github.com/alxarafe/arp-contract/tree/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c/examples/demo), [esquemas candidatos](https://github.com/alxarafe/arp-contract/tree/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c/schemas), [observación ilustrativa](https://github.com/alxarafe/arp-contract/blob/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c/fixtures/cds/v1/observations/mariadb.yaml), [contrato CRUD](https://github.com/alxarafe/arp-contract/blob/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c/docs/features/arp-crud-001a.md). |
| [arp-contract `6066ba8`](https://github.com/alxarafe/arp-contract/tree/6066ba8b6163d27df660be5fbcee43114056cd19) | [Hoja de ruta 21/11](https://github.com/alxarafe/arp-contract/blob/6066ba8b6163d27df660be5fbcee43114056cd19/docs/ARP-hoja-de-ruta-primer-CRUD-2026-11-21.md), [borrador 1.0](https://github.com/alxarafe/arp-contract/blob/6066ba8b6163d27df660be5fbcee43114056cd19/docs/contract-v1-draft.md), [revisión de compatibilidad](https://github.com/alxarafe/arp-contract/blob/6066ba8b6163d27df660be5fbcee43114056cd19/docs/review-contract-v1.md), [cliente CRUD](https://github.com/alxarafe/arp-contract/blob/6066ba8b6163d27df660be5fbcee43114056cd19/demo/client/angular/src/remote/crud-protocol.ts). |
| [arp-php `3ea389c`](https://github.com/alxarafe/arp-php/tree/3ea389cf1b9e3de723172be336151186ac78d66f) | [ReadResolver](https://github.com/alxarafe/arp-php/blob/3ea389cf1b9e3de723172be336151186ac78d66f/src/Cds/ReadResolver.php), [FilePhysicalStore](https://github.com/alxarafe/arp-php/blob/3ea389cf1b9e3de723172be336151186ac78d66f/src/Cds/Physical/FilePhysicalStore.php), [demo HTTP](https://github.com/alxarafe/arp-php/blob/3ea389cf1b9e3de723172be336151186ac78d66f/demo/crud.php), [pruebas documentadas](https://github.com/alxarafe/arp-php/blob/3ea389cf1b9e3de723172be336151186ac78d66f/docs/test-002.md). |
| [angular-ui-runtime `61c02f8`](https://github.com/alxarafe/angular-ui-runtime/tree/61c02f85b083c1bd4f13641a48d147957ef71639) | [API pública](https://github.com/alxarafe/angular-ui-runtime/blob/61c02f85b083c1bd4f13641a48d147957ef71639/docs/api-overview.md), [FormDefinition y FormLayout](https://github.com/alxarafe/angular-ui-runtime/blob/61c02f85b083c1bd4f13641a48d147957ef71639/projects/ui-runtime/src/form/form-definition.ts), [Editor bindings](https://github.com/alxarafe/angular-ui-runtime/blob/61c02f85b083c1bd4f13641a48d147957ef71639/docs/contracts/editor-bindings.md). |
| [aur-showcase `e4ec479`](https://github.com/alxarafe/aur-showcase/tree/e4ec479d254b9e5259125d9eb1d9086a004f0ba0) | [Layout de clientes](https://github.com/alxarafe/aur-showcase/blob/e4ec479d254b9e5259125d9eb1d9086a004f0ba0/src/clientes/layout.ts), [guardado simulado](https://github.com/alxarafe/aur-showcase/blob/e4ec479d254b9e5259125d9eb1d9086a004f0ba0/src/clientes/adapter.ts), [inventario APF](https://github.com/alxarafe/aur-showcase/blob/e4ec479d254b9e5259125d9eb1d9086a004f0ba0/package-inventory.json). |

**Límites de esta consolidación:** las etiquetas A identifican principios y acuerdos del diseño básico; no aprueban automáticamente detalles de sintaxis mostrados como P, ni convierten recomendaciones de implementación en requisitos publicados. En particular, los borradores física→lógica, la generación lógica→física, los formatos de configuración de conexiones/publicaciones y la presentación opcional necesitan su especificación concreta antes de programarse. El orden de tareas es una propuesta de gestión derivada de la conversación y puede ajustarse sin alterar los acuerdos. No se han modificado repositorios, ejecutado CI ni comprobado de nuevo la cobertura de cada runtime.

**Estado actualizado del registro:** A01–A18 consolidados; P01–P05 y D01–D08 abiertos en el alcance indicado;
ARP-META-001 implementada localmente y pendiente de revisión, con los límites de la evidencia anterior.
META-002 mínimo cerrado en las revisiones contract/PHP registradas arriba; P01/D01 conservan su alcance abierto.
META-003A incorpora gramática mínima compatible y evidencia estática; adopción PHP pendiente.
La prioridad del MVP y el aplazamiento de META-004/005 se registran en la sección 11.

### Cierre META-006B y candidato API-001/002A

META-006B cerrado en `arp-php` según la referencia de cierre facilitada para esta tarea:
[`d4c48db`](https://github.com/alxarafe/arp-php/commit/d4c48dbf5a6f5a408208528b91174adb59801296),
[PR #23](https://github.com/alxarafe/arp-php/pull/23). No se reejecuta su evidencia PHP desde este repositorio.

ARP-API-001/002A incorpora el [contrato candidato mínimo](features/arp-api-001-002a.md), tres esquemas,
ejemplos neutrales y HTTP, y fixtures positivos/negativos sobre exposición, presencia e identidad.
Conserva invocaciones, resultados, diagnósticos y garantías existentes. Se integra en el verificador CRUD
sin dependencias nuevas. La habilitación/autorización real, adopción del productor/consumidor, negociación
posterior al MVP y capacidades avanzadas siguen pendientes. No cierra META-004/005 ni implementa UI/RBAC.
La verificación local Docker pasa 81 pruebas focalizadas y los verificadores API (38 vectores), CRUD (117),
LIST/GET (93), SERVICES-002 (51), metadatos y documentación (401 referencias, 25 históricos íntegros).
`git diff --check` correcto. Esta evidencia es estática; no acredita serialización ni autorización PHP.

### Correcciones finales API-001/002A sobre `04a6b62`

La revisión arquitectónica considera correcto el contrato y solicita correcciones acotadas: el nuevo perfil
HTTP incompatible se identifica como `arp-demo-php-crud/2`, conservando las versiones neutrales y las
referencias históricas a `/1`. Las operaciones de campo excluyen DELETE y no pueden estar vacías.
Un fixture positivo representa identidad INTEGER generada con `key: true`, `requiredOnCreate: false` y
sin CREATE/UPDATE en el campo, pero CREATE en el destino con evidencia privada de generación y devolución.
El perfil CRUD MVP exige poder completar lectura, consentimiento y recuperación antes de ofrecer una
operación; las capacidades no demostradas permanecen deshabilitadas. No se implementan runtimes ni los
objetivos posteriores al MVP registrados arriba.
Verificación correctiva en Docker: 5 pruebas API, 43 vectores de `check_api_draft.py` y verificador documental
(401 referencias locales y 25 históricos íntegros), todos correctos; `git diff --check` correcto.
La evidencia anterior de 81 pruebas se conserva como histórica y no se ha repetido en esta corrección.

### Cierre API-001/002B y ARP-AUR-001

API-001/002B queda cerrado para el perfil HTTP mínimo de demostración en PHP
`7037199928cac5202041212935fcb31368a769be` y su consumidor `demo/client/angular`.
La adopción conserva `arp.targets/v1`, `arp.metadata/v1`, invocaciones y garantías anteriores:
catálogo autorizado, selección pública explícita y perfil incompatible `arp-demo-php-crud/2`.
El contrato continúa siendo candidato no publicado. Esta integración no repite las baterías internas PHP.

ARP-AUR-001 integra AUR `61c02f85b083c1bd4f13641a48d147957ef71639` por API pública APF,
incluida la fachada `@alxarafe/aur`: `ListGrid`, `FormComposition`, layout elemental generado,
`DocumentSession` y sus mecanismos de enlace, edición y validación. El adaptador genérico no contiene
nombres de entidades ni campos de negocio. Respeta capacidades del recurso/campo, presencia en CREATE,
nulabilidad, identidad y restricciones; conserva valores exactos y UPDATE parcial con baseline de cambios.
Los valores históricos intactos no se reenvían ni validan como entradas nuevas.

CREATE/UPDATE pasan a `committed` y recuperan el documento autorizado por GET antes de aceptarlo.
Si la recuperación falla, conservan borrador y bloqueo; una lectura explícita puede reconciliar una identidad
conocida. Las escrituras inciertas usan `uncertain` y no se reintentan automáticamente.
DELETE conserva lectura, snapshot completo mostrado, consentimiento explícito y comparación del host.
Un conflicto exige lectura y nueva decisión, sin sobrescritura forzada ni evidencia privada fabricada.

Evidencia Docker de esta integración: 20 pruebas unitarias del consumidor y 108 pruebas Chromium,
escritorio/móvil. Incluyen ES/EN, CRUD real completo en los cinco temas, conflictos UPDATE/DELETE,
CREATE realmente confirmado por PHP con pérdida de respuesta al navegador, recuperación GET obligatoria,
validación local, permisos, presencia y respuestas tardías. Se comparan las 30 filas semilla completas
antes/después, sin cambios. Se conservan las pruebas existentes de exploración y diccionario.
El empaquetado oficial verifica los siete APF sin modificar lockfile ni dependencias previas del consumidor.
No se ejecuta la batería general interna AUR ni se modifican PHP, AUR o Showcase.

Límites de evidencia: la demo PHP publica un único recurso real. El segundo conjunto de metadatos con
otros nombres/campos y las variantes de presencia/identidad se prueban en frontera y con el adaptador,
sin atribuirles persistencia SQL. No se identifica una carencia AUR que impida esta integración.
D08 queda resuelto para este mapeo mínimo; tipos distintos de INTEGER/STRING/TEXT, layouts avanzados,
META-004/005, multibase, DDL, permisos avanzados y demás decisiones fuera del MVP permanecen abiertos.
No se amplía la comparación de estado para detectar historial A→B→A ni se introduce idempotencia general.

Procedimiento, revisiones y límites: [manual operativo del consumidor](../demo/client/angular/CRUD-PHP.md).
Los informes reproducibles quedan en `demo/client/angular/artifacts/crud-integration.json`,
`artifacts/browser/results.json` y `artifacts/packages.json` (salidas locales ignoradas por Git).
Los estados anteriores del registro conservan su contexto histórico y quedan actualizados por este cierre.

### ARP-MVP-001B — Cierre funcional del MVP condicionado a CI

Base de esta validación: `fefb4bcd55c0d1b007283366041079c66cd2f143` (PR #34, que recupera las
correcciones de PR #33). PHP se fija en `f740954e173d1e313f7baa03abb05649906df194` tanto en el lanzador
como en GitHub Actions y en el inventario del consumidor. AUR conserva
`61c02f85b083c1bd4f13641a48d147957ef71639`; no se repiten ni modifican las correcciones anteriores.

El mismo cliente Angular genera mediante `ListGrid`, `FormComposition` y `DocumentSession` los CRUD
reales de `demo.items` y `demo.customers`, a partir del catálogo autorizado y los metadatos de cada destino.
No se modifica el adaptador genérico ni se añade código de entidad al cliente de producción.
Las pruebas contienen únicamente los valores y nombres necesarios para verificar la aceptación.
La evidencia de un único recurso del cierre ARP-AUR-001 queda ampliada por esta validación de dos recursos SQL.

Se demuestran selección de ambos destinos y las cinco operaciones LIST, GET, CREATE, UPDATE y DELETE
sobre customers con PHP/MariaDB real. La restricción `maximumLength: 100` acepta 100 caracteres Unicode;
101 se rechazan localmente por AUR sin petición de escritura, y también por PHP en CREATE y UPDATE.
Cambiar de destino descarta el borrador sin escribir, elimina las filas y metadatos anteriores antes de
recibir la nueva respuesta, reinicia paginación y genera el formulario correspondiente. Se verifica el cambio
en ambos sentidos, incluida la identidad `id=1` compartida por registros de recursos distintos.
El lanzador compara claves y valores completos antes/después de los 30 items y 3 customers originales,
además de eliminar exclusivamente los registros temporales de sus pruebas.

Evidencia local Docker: compilación Angular estricta y siete APF oficiales, 20 unitarias del consumidor,
112 pruebas Chromium en escritorio/móvil (24 CRUD reales), 235 pruebas contractuales y todos los
verificadores de `contract-checks` correctos. Las semillas completas permanecen intactas.
`git diff --check` correcto. Resultados y distinción entre pruebas reales y estáticas:
[registro de validación](../demo/client/angular/VALIDATION.md).

El cierre funcional del MVP queda condicionado a CI satisfactorio de esta revisión: `contract-checks` y
`angular-http-mariadb`. El CI satisfactorio de la base no sustituye al de este cambio. No se publica el
contrato candidato ni se atribuye conformidad normativa general o a otros runtimes a esta evidencia.

Límites pendientes: tipos distintos de INTEGER/STRING/TEXT, layouts avanzados, META-004/005, multibase,
DDL y permisos avanzados continúan fuera del MVP. La paginación no ofrece snapshot; comparar valores
no detecta historial A→B→A y no añade idempotencia general. Las variantes adicionales de presencia,
identidad y permisos mantienen su evidencia de frontera/adaptador, sin ampliar su demostración SQL.
Procedimiento, pins y salidas reproducibles: [manual del consumidor](../demo/client/angular/CRUD-PHP.md).