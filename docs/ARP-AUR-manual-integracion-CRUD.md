# ARP y AUR: manual de integración de un CRUD

**Documento de trabajo para revisión — 5 de diciembre de 2026**\
**Caso práctico:** `demo.items`, PHP + MariaDB + Angular + AUR.\
**Propósito:** comprender qué define cada capa, qué información entrega a la siguiente y qué falta para convertir el ejemplo existente en un CRUD declarativo, reutilizable y representado por AUR en los cinco temas oficiales.

Este documento no aprueba un nuevo contrato, no modifica los repositorios y no declara publicada una versión de ARP o AUR. Distingue:

- **Existente:** localizado en código o esquemas de las revisiones examinadas.
- **Demostrado anteriormente:** respaldado por pruebas o informes versionados; no reejecutados en esta revisión.
- **Propuesta:** criterio recomendado para avanzar, todavía sujeto a decisión.
- **Pendiente:** capacidad no localizada, no generalizada o no acreditada en el alcance examinado.

Los ejemplos de autoría YAML se basan en los archivos reales del contrato. Los ejemplos de transporte corresponden a la demo HTTP PHP actual; los ejemplos de integración TypeScript son fragmentos explicativos, no una aplicación compilada.

## Actualización documental ARP-META-001

Incorporado al repositorio desde el documento facilitado por el responsable del proyecto.
Se conservan los acuerdos, identificadores y estados del análisis original.
El [registro maestro de decisiones](ARP-CRUD-decisiones-y-hoja-de-ruta.md) conserva los acuerdos posteriores
que prevalecen sobre las recomendaciones de este manual. La reorganización `08e467e`
traslada los archivos activos a `metadata`; los enlaces de la sección 12, fijados a revisiones concretas,
conservan sus rutas históricas. Véase [estructura y migración de metadatos](metadata.md).

La referencia suministrada `6e5ca0ee098af701d439ef0ce527df17446101dc` no está disponible en el historial
Git local. Los enlaces de evidencia del cliente se actualizan a `6066ba8b6163d27df660be5fbcee43114056cd19`,
commit de integración donde se ha comprobado la existencia de todos los archivos citados.
Esto no atribuye nuevas ejecuciones ni presupone identidad entre ambas revisiones.

La revisión correctiva adapta la copia de assets y los enlaces del catálogo de la demo Angular al árbol
actualizado. Comprueba esa copia byte a byte, sus rutas y los enlaces documentales; no vuelve a ejecutar
la aceptación de PHP, Java, .NET, AUR o Chromium. Las evidencias de implementación citadas a continuación
siguen limitadas a las revisiones y ejecuciones identificadas; no acreditan adopción de ARP-META-001
por los runtimes ni finalización del futuro adaptador ARP–AUR.

## Actualización ARP-AUR-001 (2026-12-06)

La integración del cliente existente adopta el perfil `/2` de PHP
`7037199928cac5202041212935fcb31368a769be` y la API pública de AUR
`61c02f85b083c1bd4f13641a48d147957ef71639`. Sustituye el listado y formulario propios por `ListGrid`
y `FormComposition`, con `DocumentSession`, validación y recuperación GET tras CREATE/UPDATE.
El [manual operativo actualizado](../demo/client/angular/CRUD-PHP.md) describe capacidades, pruebas y límites.
Las secciones siguientes conservan el análisis histórico: sus estados «pendiente» no sustituyen este cierre
ni acreditan capacidades adicionales del runtime. El registro maestro recoge la evidencia actual.

## 1. Resumen: qué tenemos y cuál es el objetivo

El recorrido propuesto es correcto, con tres precisiones:

1. La **Physical Definition** (`arp.physical/v1`) describe el almacenamiento real. Actualmente puede obtenerse por introspección, pero no existe en el flujo examinado un generador general de tablas desde ese YAML. Para una tabla nueva primero usamos SQL y luego observamos la tabla; para una tabla existente basta observarla. La creación de tablas desde definiciones sigue siendo una decisión separada.
2. Entre la definición física y el CRUD intervienen el **Data Dictionary**, la **Logical Definition** y la **Projection**. La proyección ya declara las cinco operaciones, pero no es por sí sola un servicio ejecutable ni una definición visual.
3. ARP envía metadatos y datos a **la aplicación Angular**, no directamente a AUR. Angular los traduce a los contratos públicos de AUR. AUR devuelve intenciones de usuario y resultados de su sesión de edición; Angular decide qué invocación transmitir al backend.

### 1.1. Recorrido de extremo a extremo

```text
                  AUTORÍA Y ALMACENAMIENTO

Tabla MariaDB ── introspección ──► Physical Definition
                                            │
Data Dictionary ────────────────────────────┤
                                            ▼
                                    Logical Definition
                                            │
                                            ▼
                                        Projection
                                            │
                           Registro confiable de aplicación
                           + políticas + ejecutor CRUD
                                            │
                                            ▼
                                         ARP-PHP
                                            │
                     metadatos, datos       │      invocaciones, resultados
                                            ⇅
                                  Adaptador HTTP/JSON
                                            ⇅
                                 Aplicación Angular
                             adaptación de datos e intenciones
                                            ⇅
                                       API de AUR
                                            │
               ┌───────────┬────────────┬────────────┬───────────┐
            Default    Alternative    Cyberpunk    Vintage   High Contrast
```

La aplicación Angular es propietaria de la comunicación, el contexto del CRUD y la navegación. ARP resuelve semántica y operaciones en el servidor; AUR resuelve edición, presentación y temas en el cliente. Ninguna capa debe duplicar las responsabilidades de la anterior.

### 1.2. Qué intercambia cada eslabón

| Emisor | Receptor | Entrega | Estado |
|---|---|---|---|
| MariaDB | Proveedor físico ARP | Catálogo de columnas, tipos, PK, nulabilidad, índices, FK | Existente |
| Proveedor físico | Resolutor ARP | Descriptor `arp.physical/v1` | Existente |
| Diccionario + modelo lógico | Resolutor ARP | Semántica, etiquetas y restricciones | Existente |
| Proyección | Registro y ejecutor | Campos y operaciones candidatas | Existente, registro PHP explícito |
| ARP | Angular | Metadatos de CRUD, registros y resultados JSON | Demo HTTP existente; transporte normativo pendiente |
| Angular | ARP | `target`, `operation`, `inputs` | Demo HTTP existente |
| Angular | AUR | Definiciones, contextos, valores, plan de validación, acciones | API pública existente; adaptación ARP pendiente |
| AUR | Angular | Selección, edición, acciones, estado y submission | API pública existente |
| Runtime AUR | Tema | Contextos de presentación y observaciones controladas | Existente con límites por componente |

## 2. Paso 1 — Definición física de la tabla

### 2.1. Crear la tabla de pruebas

No es necesario inventar una nueva entidad. El contrato contiene `examples/demo/sql/mariadb.sql` con una tabla suficientemente simple para demostrar las comunicaciones:

```sql
CREATE TABLE items (
    id INT NOT NULL PRIMARY KEY,
    code VARCHAR(12) NOT NULL,
    rating TINYINT SIGNED NOT NULL
);
```

La demo PHP ya prepara esta estructura en una base efímera y carga 30 registros desde `demo/seed/demo.items.csv`. No utiliza una base de producción. En esta primera entidad la PK es explícita: la introduce el usuario en CREATE; no hay `AUTO_INCREMENT`, defaults ni columnas calculadas. `code` no es UNIQUE en el SQL existente; no atribuirle esa restricción.

### 2.2. Obtener o escribir el descriptor físico

El siguiente YAML es el ejemplo ilustrativo **existente** de `fixtures/metadata/v1/observations/mariadb.yaml`:

```yaml
# Illustrative fixture only. Real adapters must introspect the database.
apiVersion: arp.physical/v1
id: demo.items
kind: table
source:
  provider: primary
  dialect: mariadb
  schema: demo
  name: items
columns:
- name: id
  nativeType: int
  scalarType: INTEGER
  nullable: false
  integerRange:
    minimum: '-2147483648'
    maximum: '2147483647'
- name: code
  nativeType: varchar(12)
  scalarType: STRING
  nullable: false
  characterLength:
    value: 12
    unit: CHARACTERS
- name: rating
  nativeType: tinyint signed
  scalarType: INTEGER
  nullable: false
  integerRange:
    minimum: '-128'
    maximum: '127'
primaryKey:
- id
```

`schema: demo` es el nombre del fixture, no el nombre de la base efímera real que crea el arrancador (`arp_seed_http`). En ejecución el proveedor observa el esquema real configurado por la aplicación. No se debe usar este YAML como una prueba ficticia de que una base existente tiene ese esquema.

| Elemento | Significado |
|---|---|
| `apiVersion` | Identifica el formato candidato de la definición. |
| `id` | Identidad lógica del descriptor físico; no tiene por qué coincidir con el nombre SQL. |
| `kind` | Tabla o vista en el esquema; el proveedor gestionado tiene un perfil de tablas más restringido. |
| `source.provider` | Identificador de proveedor registrado y confiable. No contiene credenciales. |
| `source.dialect`, `schema`, `name` | Localización y dialecto observados. |
| `nativeType` | Tipo real del motor, conservado independientemente del tipo ARP. |
| `scalarType` | Tipo portable cuando la observación acredita el mapeo. |
| `nullable` | Nulabilidad comprobada. No equivale por sí sola a una política visual o de negocio. |
| `integerRange`, `characterLength`, `decimalGeometry` | Capacidad física; no confundir con restricciones funcionales. |
| `primaryKey` | Identidad física y orden de sus componentes. |

El esquema también admite `ordinal`, `identity`, `generated`, `indexes`, `foreignKeys` y datos adicionales de origen como `engineVersion`. La ausencia de una propiedad opcional puede significar falta de evidencia, no ausencia física de una restricción.

### 2.3. Qué hace ARP-PHP

`MariaDbObservationProvider` reutiliza `MySqlObservationProviderBase`. Recibe la factoría PDO y los identificadores registrados en el servidor. Consulta `INFORMATION_SCHEMA`, comprueba autoridad sobre la tabla y obtiene la observación bajo protección de metadatos. `PhysicalCatalog` reúne las observaciones y las definiciones semánticas; publica una generación coherente o rechaza el conjunto. Existe persistencia opcional mediante `PhysicalYaml`, `FilePhysicalStore` y `PersistedPhysicalProvider`, con invalidación explícita.

El núcleo no tiene que ejecutar DDL al cargar un YAML ni inspeccionar cada tabla de una base sin autorización. Tampoco hace falta que el programador mantenga manualmente una copia de todas las columnas físicas. Debe haber un modo de regenerar la observación cuando cambia el esquema.

**Matiz importante:** `PhysicalCatalog` reutiliza su generación dentro de la vida de una instancia. La demo HTTP reconstruye su composición en las peticiones; no se ha establecido aquí una caché persistente común entre procesos PHP. La persistencia opcional del descriptor existe, pero no implica que la demo la utilice.

### 2.4. Hecho y pendiente

- Hecho: introspección, descriptor físico, persistencia opcional e invalidación. Lectura comprobada históricamente en MariaDB, MySQL, PostgreSQL y SQL Server; escritor gestionado localizado únicamente para MariaDB.
- Pendiente: comando sencillo de usuario que reciba una conexión registrada y una tabla y exporte el YAML físico para uso cotidiano. Los mecanismos internos de serialización existen, pero no se ha localizado ese flujo general de autoría.
- Pendiente: definir si ARP admitirá una autoridad declarativa que cree inicialmente tablas. El borrador `contract-v1-draft.md` plantea `CDS` y `DATABASE`, pero no los activa. No introducirlos en `arp.physical/v1` como si ya fueran propiedades aprobadas.
- Pendiente según necesidad: defaults y comentarios de columnas, interpretación de CHECK, generación de identidades. La consulta de columnas examinada no incluye `COLUMN_DEFAULT` ni `COLUMN_COMMENT`. Un `TINYINT(1)` no prueba semántica BOOLEAN; no inferirla sin evidencia y definición lógica admitida.

**Decisión recomendada para empezar:** MariaDB, tabla ya existente, observación física automática y ninguna nueva capacidad DDL.

## 3. Paso 2 — Data Dictionary y Logical Definition

### 3.1. Diccionario: semántica reutilizable

El diccionario describe elementos semánticos independientemente de las tablas, de HTTP y de AUR. La aplicación puede usarlo sin una base de datos. No debe convertirse en un catálogo de controles HTML.

Archivo real `examples/demo/metadata/dictionary/demo.yaml`:

```yaml
apiVersion: arp.dictionary/v1
elements:
  - id: demo.itemCode
    type: STRING
    label: Item code
    constraints:
      minimumLength: 1
      maximumLength: 12
```

`demo.itemCode` puede reutilizarse en otras entidades mediante su ID. La restricción de longitud mínima expresa una regla que no se deduce automáticamente del `VARCHAR(12)` físico; una columna NOT NULL aún puede admitir texto vacío. El diccionario valida y normaliza según las reglas portables de ARP.

Tipos actuales del candidato: `BOOLEAN`, `STRING`, `TEXT`, `INTEGER`, `DECIMAL`, `UUID`, `DATE`, `TIME`, `DATETIME`, `ENUM`, `BINARY`. No recuperar los antiguos alias de INTEGER. Las capacidades de entero y los valores exactos deben respetar el contrato vigente.

### 3.2. Modelo lógico: especialización de la entidad

Archivo real `examples/demo/metadata/modules/demo/logical/items.yaml`:

```yaml
apiVersion: arp.logical/v1
id: demo.items
physical: demo.items
fields:
  code:
    dictionary: demo.itemCode
    label: Code
  rating:
    constraints:
      minimum: '0'
      maximum: '10'
    label: Rating
```

El resolutor parte de la observación física, incorpora los elementos del diccionario cuando existe una referencia y aplica las especializaciones admitidas por el esquema lógico. Un campo sin overlay, como `id`, no necesita duplicar su declaración si su tipo y sus propiedades pueden resolverse físicamente.

| Campo | Almacenamiento | Definición efectiva buscada |
|---|---|---|
| `id` | INT con signo, PK, NOT NULL | INTEGER con capacidad de 32 bits con signo; clave explícita |
| `code` | VARCHAR(12) NOT NULL | STRING, longitud 1 a 12, etiqueta Code |
| `rating` | TINYINT SIGNED NOT NULL | INTEGER, rango funcional 0 a 10, etiqueta Rating |

El almacenamiento puede admitir `rating = 11`, pero el CRUD no debe admitirlo como nuevo valor. No se debe recortar silenciosamente una definición incompatible con el almacenamiento y pretender que es válida. La regla actual rechaza un dominio lógico que excede la capacidad física acreditada para escritura gestionada.

El modelo lógico actual permite referencias `dictionary`, `constraints`, `label`, `description` y `hint` en los overlays. No admite añadir arbitrariamente propiedades de layout, permisos, `type` directo, defaults o botones en su esquema cerrado. La definición de tipos directos es una propuesta aún pendiente, aunque ya existen tipos derivados del descriptor físico y referencias al diccionario.

### 3.3. Formato y transporte exacto

| Elemento | Representación |
|---|---|
| INTEGER y DECIMAL como datos | Cadenas: `"90001"`, `"12.3400"` |
| BOOLEAN | `true` o `false` JSON |
| Null explícito | `null`, si el contexto lo permite |
| Campo omitido | Propiedad ausente; no sustituir por `null` |
| Límites numéricos de diccionario/modelo | Cadenas, p. ej. `minimum: '0'` |
| Geometría y longitudes de metadatos | Números JSON/YAML según esquema; conservar precisión del token cuando proceda |

No convertir valores exactos a `float` en PHP ni a `Number` en Angular. El transporte y el adaptador han de distinguir valor, nulidad, omisión y borrador inválido.

### 3.4. Hecho y pendiente

El diccionario, parser YAML/JSON, catálogo inmutable, validadores, resolución lógica y pruebas contractuales ya existen. No se necesita desarrollar una segunda biblioteca semántica.

Queda por decidir si se ofrecerá un asistente que genere automáticamente el modelo lógico mínimo al observar una tabla. Podría generar `fields: {}` cuando la resolución física sea suficiente y solicitar solo las especializaciones necesarias. No debería sobrescribir las modificaciones de autoría ni publicar una tabla por el hecho de descubrirla.

## 4. Paso 3 — Definir el CRUD

### 4.1. La proyección ya define el conjunto de datos y operaciones candidatas

Archivo real `examples/demo/metadata/modules/demo/projections/items-public.yaml`:

```yaml
apiVersion: arp.projection/v1
id: demo.items.public
source:
  entity: demo.items
fields: [id, code, rating]
operations: [LIST, GET, CREATE, UPDATE, DELETE]
```

La proyección selecciona qué campos se exponen y qué operaciones pueden ofrecerse. Es una declaración explícita: una columna añadida a la tabla no se incorpora automáticamente al CRUD existente.

También existe una segunda proyección de lectura en
`examples/demo/metadata/modules/demo/projections/items-summary.yaml`:

```yaml
apiVersion: arp.projection/v1
id: demo.items.summary
source:
  projection: demo.items.public
fields: [id, code]
operations: [LIST, GET]
```

La misma entidad lógica puede utilizarse de varias maneras. Una proyección derivada no debe ampliar campos u operaciones que no admite su origen.

### 4.2. Qué falta para que la proyección sea ejecutable

El código de `demo/crud.php` registra expresamente el destino y el ejecutor. Este es el fragmento real de su registro:

```php
$target = ['projection' => 'demo.items.public', 'fields' => ['id','code','rating'],
    'operations' => ['LIST','GET','CREATE','UPDATE','DELETE'], 'defaultLimit' => 10, 'maxLimit' => 100];
```

Después crea `CrudHost` con `PhysicalCatalog`, `MariaDbRecordReader`, `MariaDbRecordWriter`, el registro `['demo.items' => $target]` y una función de autorización. El anfitrión define una política de identidad local, campos legibles/escribibles e igualdades de ámbito. La composición fija el destino en el servidor.

En consecuencia, el ejemplo contiene una duplicación localizada de la lista de campos y operaciones entre la proyección y el registro PHP. Existe una razón: proyección, habilitación efectiva, política de acceso y capacidad del ejecutor son conceptos distintos. Lo que interesa eliminar es la necesidad de codificar un registro nuevo idéntico para cada mantenimiento convencional, no los controles efectivos.

Una operación gestionada requiere, como mínimo:

```text
operación declarada en Projection
    ∩ operación habilitada por el registro
    ∩ autorización actual de aplicación
    ∩ capacidad acreditada del ejecutor
```

El núcleo ya implementa LIST/GET y escrituras gestionadas sobre una tabla MariaDB compatible. Los casos con reglas particulares pueden necesitar un servicio delegado. No hay que deducir ejecución automática de cualquier tabla o vista, ni activar un delegado al fallar la seguridad del CRUD gestionado.

### 4.3. ¿Necesitamos otro YAML para el CRUD?

**Decisión pendiente.** SERVICES-001/002 y CRUD-001A contemplan una proyección, un registro confiable y la posibilidad de servicios gestionados o delegados. No obligan a un archivo CRUD independiente. El origen declarativo general sigue abierto.

Mi propuesta para discutir:

- **Caso normal:** la proyección explícita es suficiente para definir la oferta funcional de un CRUD simple. Una composición genérica del servidor registra las proyecciones expresamente seleccionadas, intersecta capacidades y aplica sus políticas. No registrar automáticamente toda proyección o tabla encontrada.
- **Caso especial:** permitir una definición de servicio o configuración adicional, opcional, para identificar otro destino, limitar operaciones, fijar paginación, enlazar acciones delegadas o declarar condiciones particulares. La autorización continúa en la aplicación.
- **Presentación:** un CRUD debe poder generar un listado y formulario elementales sin otro YAML obligatorio. Un descriptor visual opcional podrá enriquecerlos después.

No propongo todavía inventar `arp.crud/v1`, `arp.service/v1` o `arp.ui/v1`, ni introducir sintaxis falsa en los archivos actuales. Antes hay que decidir qué información nueva resulta necesaria y dónde reside.

Una ilustración conceptual (NO es un YAML válido del contrato actual):

```yaml
# Boceto de registro de aplicación, no especificación implementada.
target: demo.items
projection: demo.items.public
executor: managed
pagination:
  defaultLimit: 10
  maxLimit: 100
```

Los campos/operaciones vendrían de la proyección y se restringirían por la política del servidor; las conexiones, los usuarios y los manejadores ejecutables nunca provendrían de la petición Angular.

### 4.4. La vista del CRUD no es la proyección

La proyección dice qué datos se ofrecen. La vista dice cómo se usan: orden visual, pestañas, grupos, columnas, acciones, editores, etiquetas traducidas, ayudas, distribución o navegación. AUR proporciona un layout sencillo por defecto y composición opcional.

Para el primer CRUD no necesitamos formalizar un YAML visual. Basta definir una transformación determinista desde los metadatos efectivos: columnas según el orden de campos, formulario sencillo, etiqueta y editor según tipo, acciones según capacidades. La futura extensión visual debe ser independiente del tema; un tema no debe modificar la estructura de datos que se graba.

## 5. Paso 4 — Cómo ARP envía el CRUD a Angular

### 5.1. Protocolo HTTP realmente existente

La demo `arp-demo-php-crud/1` utiliza tres rutas en `http://127.0.0.1:5300` por defecto:

| Petición | Respuesta / función |
|---|---|
| `GET /demo/info` | Identidad PHP, protocolo y capacidades `crud.metadata`, `crud.invoke` cuando está configurado el token |
| `GET /demo/crud/metadata` | Destino, proyección, campos, etiquetas, tipos, restricciones, nulabilidad, condición de clave, operaciones y paginación |
| `POST /demo/crud/invoke` | Invocación neutral a `target`, `operation`, `inputs` y respuesta estructurada |

La definición del CRUD llega como JSON derivado del catálogo resuelto, **no** como los YAML originales, SQL o archivos de conexión. El servidor no publica el descriptor físico por esta ruta. Angular tampoco necesita acceder al código PHP.

La demo está preparada únicamente para loopback: token Bearer, origen exacto, JSON y tamaño de cuerpo limitado. `GET /demo/info` se consulta sin token para negociar la identidad. El token se usa en las rutas CRUD; los POST requieren además el `Origin` configurado. No copiar nunca la contraseña de MariaDB al navegador. No es autenticación/gestión de usuarios para producción.

### 5.2. Forma de los metadatos

La rama GET de `demo/crud.php` obtiene la proyección y el modelo resueltos mediante `PhysicalCatalog`, construye `fields` y emite el siguiente conjunto de miembros:

| Miembro | Uso del consumidor |
|---|---|
| `demoProtocol` | Validar la versión específica del transporte demo |
| `target` | Identificar el destino de las invocaciones |
| `projection` | Identificar el conjunto de datos ofrecido |
| `operations` | Construir las acciones funcionales disponibles |
| `fields[]` | Construir columnas, descriptores y contextos; cada campo contiene `name`, `type`, `constraints`, `label`, `nullable`, `key` |
| `pagination` | Límites y número de página máximo de esta adaptación |
| `delete` | Política de confirmación de los valores mostrados |
| `update` | Baseline por campo cambiado y recarga ante conflicto |

Fragmento ilustrativo de la respuesta, **abreviado** (se muestran dos de los tres campos; no es una respuesta completa para una prueba de protocolo):

```json
{
  "demoProtocol": "arp-demo-php-crud/1",
  "target": "demo.items",
  "projection": "demo.items.public",
  "operations": ["LIST", "GET", "CREATE", "UPDATE", "DELETE"],
  "fields": [
    {
      "name": "code",
      "type": "STRING",
      "constraints": {"minimumLength": 1, "maximumLength": 12},
      "label": "Code",
      "nullable": false,
      "key": false
    },
    {
      "name": "rating",
      "type": "INTEGER",
      "constraints": {"minimum": "0", "maximum": "10"},
      "label": "Rating",
      "nullable": false,
      "key": false
    }
  ],
  "pagination": {"defaultLimit": 10, "maxLimit": 100, "maxPage": 100},
  "delete": {"confirmation": "complete displayed values", "privateEvidence": false},
  "update": {"baseline": "changed fields", "onConflict": "reload"}
}
```

El campo `id` también se emite realmente, con su tipo/capacidad efectiva y `key: true`. La forma exacta de las restricciones resueltas se obtiene de la ejecución: no se debe codificar el fragmento anterior como respuesta fija ni asumir que enumera todos sus atributos.

La demo tiene autorización y exposición fijas para los tres campos. No dispone de un formato general publicado de metadatos efectivos por usuario, operación y campo. Es una diferencia importante de cara a aplicaciones con permisos reales.

### 5.3. Qué recibe Angular y qué debe conservar

Angular conserva tres categorías diferentes de información:

1. **Metadatos:** identidad de destino, proyección y capacidades, campos, restricciones y etiquetas.
2. **Datos aceptados:** registros y claves devueltos por el servidor, con valores exactos y estado base para concurrencia.
3. **Estado de interacción:** selección, modo de consulta/alta/edición, borrador y estado de guardado. AUR puede gestionar el documento de edición, pero la aplicación conserva el contexto HTTP y el control de navegación.

Los campos no autorizados no deben enviarse al cliente para luego esconderlos con CSS. El servidor debe comprobar de nuevo todas las operaciones, incluso si el cliente las presenta como permitidas.

## 6. Paso 5 — Qué envía Angular por cada acción

### 6.1. Operaciones funcionales frente a verbos HTTP

No confundir `GET` (operación funcional de consulta individual) con `GET` (verbo HTTP). Actualmente las cinco operaciones funcionales se invocan por `POST /demo/crud/invoke`.

| Acción en Angular | Operación neutral | HTTP actual | Posible HTTP REST futuro (solo propuesta) |
|---|---|---|---|
| Abrir listado / siguiente página | LIST | POST invoke | GET colección |
| Consultar registro | GET | POST invoke | GET recurso |
| Crear y guardar | CREATE | POST invoke | POST colección |
| Modificar y guardar | UPDATE | POST invoke | PATCH recurso |
| Confirmar eliminación | DELETE | POST invoke | DELETE recurso, con precondición definida |
| Ejecutar acción de negocio | Operación registrada distinta | No expuesta por esta demo CRUD | POST a servicio/acción registrada |

`PUT` suele asociarse a sustitución de una representación completa. Aquí UPDATE es parcial y lleva valores base por campo; `PATCH` sería un encaje natural si se adopta REST. No cambiar su semántica para acomodarla a un verbo. Un futuro DELETE HTTP requiere acordar la transmisión de su precondición; no basta con pasar la PK. Mantener el despacho neutral actual es una alternativa válida y más sencilla para el MVP.

### 6.2. Encabezados y envoltura

```http
POST /demo/crud/invoke HTTP/1.1
Authorization: Bearer <TOKEN_DE_DEMO>
Origin: http://127.0.0.1:4173
Content-Type: application/json
```

Toda invocación del ejemplo tiene tres miembros: `target`, `operation`, `inputs`. El contexto confiable (identidad, política, registro, conexiones) lo añade el servidor, no el JSON. No se incluyen clases PHP, rutas de archivos, SQL ni permisos aportados por el navegador.

### 6.3. LIST — cargar el listado

Petición real admitida:

```json
{
  "target": "demo.items",
  "operation": "LIST",
  "inputs": {"limit": 10, "page": 1}
}
```

Resultado ilustrativo con una sola fila (para explicar el formato; la primera página real del seed contiene diez):

```json
{
  "status": "success",
  "diagnostics": [],
  "output": {
    "records": [
      {
        "key": {"components": [{"field": "id", "type": "INTEGER", "value": "3"}]},
        "values": {"id": "3", "code": "CÓDIGO-03", "rating": "5"}
      }
    ],
    "page": {"limit": 10, "hasMore": true, "next": 2}
  }
}
```

La clave es tipada y ordenada; la fila y los valores del fragmento son ilustrativos. Angular retiene las claves originales y genera las claves estables que requiere `ListGrid`. No identifica filas mediante su posición en la tabla. El núcleo utiliza cursores; la demo los encapsula dentro de una petición y traduce a páginas numeradas, con máximo 100. No promete una instantánea entre peticiones. Filtros y ordenación arbitrarios no están expuestos por el endpoint actual.

### 6.4. GET — abrir el registro

```json
{
  "target": "demo.items",
  "operation": "GET",
  "inputs": {
    "key": {"components": [{"field": "id", "type": "INTEGER", "value": "90001"}]}
  }
}
```

Para un registro existente, `output` contiene `found: true` y `record` con `key` y `values`. Si no se encuentra en el ámbito accesible, el resultado exitoso de lectura puede contener `output: {"found": false}`. El servidor no convierte una clave conocida en permiso de lectura.

Al abrir el registro, Angular crea el documento aceptado inicial y la sesión AUR. Los valores aceptados sirven de base para comparar cambios posteriores. La clave es de solo lectura durante UPDATE.

### 6.5. CREATE — alta

Pulsar «Nuevo» inicializa un formulario local. No realiza todavía una escritura. En el ejemplo los tres valores son obligatorios y el ID lo aporta el usuario. Al pulsar «Guardar» y superar las comprobaciones locales, se invoca:

```json
{
  "target": "demo.items",
  "operation": "CREATE",
  "inputs": {
    "values": {"id": "90001", "code": "WEB", "rating": "5"}
  }
}
```

Respuesta de éxito del núcleo, conforme a `CrudHost`:

```json
{
  "status": "success",
  "diagnostics": [],
  "output": {
    "created": true,
    "key": {"components": [{"field": "id", "type": "INTEGER", "value": "90001"}]}
  }
}
```

CREATE no devuelve un documento completo. Angular debe hacer GET por la identidad devuelta antes de declarar como aceptado el documento AUR; también puede volver al listado cuando ya se haya resuelto correctamente el estado de guardado. Si la clave está duplicada o el valor es inválido, se muestra el rechazo y no se sustituye el borrador por una base limpia.

### 6.6. UPDATE — modificación parcial

Partimos del registro creado anteriormente. El usuario cambia únicamente `rating` de `5` a `6`:

```json
{
  "target": "demo.items",
  "operation": "UPDATE",
  "inputs": {
    "key": {"components": [{"field": "id", "type": "INTEGER", "value": "90001"}]},
    "changes": {"rating": "6"},
    "baseline": {"rating": "5"}
  }
}
```

Respuesta de éxito:

```json
{"status":"success","diagnostics":[],"output":{"changed":true}}
```

`changed: false` también puede ser un éxito: no hubo diferencias efectivas, aunque se realizaron los controles. No enviar el registro completo como sustitución. `code` no aparece en `changes` ni en `baseline`, por lo que un cambio concurrente de `code` se conserva. Si el mismo `rating` ha cambiado concurrentemente, el servidor devuelve conflicto, sin persistir un subconjunto de cambios. El diagnóstico puede incluir información por campo en `conflicts` cuando está autorizada.

La demo exige recargar y decidir nuevamente ante conflicto; no admite la capacidad opcional de `confirmation` del núcleo en esta ruta. Nunca confirmar una sobrescritura de forma automática.

Después de un éxito, GET devuelve el estado persistido, incluidos posibles valores modificados por otro cliente en campos no enviados. Esta lectura es esencial para mantener la base documental de AUR correctamente reconciliada.

### 6.7. DELETE — eliminación confirmada

Antes de borrar, Angular hace GET, presenta todos los valores del registro de esta demo y obtiene confirmación expresa. Si el registro sigue mostrando `rating = 6`:

```json
{
  "target": "demo.items",
  "operation": "DELETE",
  "inputs": {
    "key": {"components": [{"field": "id", "type": "INTEGER", "value": "90001"}]},
    "confirmedValues": {"id": "90001", "code": "WEB", "rating": "6"}
  }
}
```

Respuesta de éxito:

```json
{"status":"success","diagnostics":[],"output":{"deleted":true}}
```

`confirmedValues` pertenece a la adaptación HTTP actual, no es la evidencia privada del núcleo. El servidor ejecuta `readForDelete`, compara los valores exactos consentidos y emplea la evidencia de esa lectura dentro de la misma instancia de `CrudHost`. La transacción comprueba de nuevo el estado antes de eliminar. Si cambió, devuelve conflicto; Angular debe solicitar nueva lectura y confirmación.

No realizar otro GET silencioso inmediatamente antes de enviar el consentimiento para sustituir los valores que el usuario vio. Eliminar no es simplemente «enviar el ID». Este perfil borra físicamente una fila, no es borrado lógico ni masivo; la demo expone todos sus campos. Si hay campos ocultos o efectos auxiliares, revisar las garantías de consentimiento y ejecución.

### 6.8. ACTION — ejecutar lógica de negocio

Una acción como confirmar un pedido es distinta de un CRUD gestionado. SERVICES-002 ya contempla operaciones registradas distintas de las cinco básicas mediante el mismo concepto neutral de invocación. No existe en esta demo una ruta de negocio general ni se admite `ACTION` en `operations` de `arp.projection/v1`.

Ejemplo conceptual, **no ejecutable en la demo actual**:

```json
{
  "target": "sales.orders",
  "operation": "CONFIRM",
  "inputs": {
    "key": {"components": [{"field": "id", "type": "INTEGER", "value": "123"}]}
  }
}
```

`CONFIRM` sería un identificador de operación registrado en el backend. La aplicación implementaría la lógica, validación, autorización, límites transaccionales y resultado. No ejecutar nombres de funciones o SQL enviados por Angular. La estructura precisa de la Service Definition, la referencia de la acción desde metadatos y los contratos de entrada/salida están pendientes de discusión.

AUR ya permite que una acción visual emita un ID (`actionSelected`); eso no significa que la acción sea un servicio implementado. Angular traduce ese ID autorizado a una operación registrada y maneja su resultado.

### 6.9. Resultados, rechazos e incertidumbre

La demo traduce el estado del núcleo a HTTP 200 para `success`, 409 para `conflict`, 500 para `failed` y 422 para otros resultados rechazados. El transporte puede responder antes del núcleo con 400, 403, 405, 413 o 415, entre otros errores de ruta. El cliente debe interpretar tanto el cuerpo como el estado HTTP.

| Resultado | Conducta del cliente |
|---|---|
| Éxito con datos completos | Mostrar o aceptar los datos comprobados. |
| Éxito de escritura sin documento | Reconciliar mediante GET, no inventar la representación aceptada. |
| Rechazo de campo o restricción | Conservar borrador, mostrar diagnóstico; permitir corrección. |
| Conflicto | Conservar borrador, informar y obtener nuevo estado/decisión; no sobrescribir. |
| Prohibido o sesión caducada | Deshabilitar operaciones y retirar credenciales inválidas. |
| Escritura de resultado desconocido | Bloquear reintento automático y comprobar el estado de la base. |

La mera pérdida de conexión o el cierre de una petición no demuestran rollback. Un servidor puede haber escrito antes de que Angular perdiera la respuesta. El cliente actual ya contiene una prueba de CREATE confirmado en la base con respuesta perdida; no se debe perder esa garantía al migrar a AUR.

## 7. Paso 6 — Cómo Angular comunica el CRUD a AUR

### 7.1. Qué existe realmente y qué falta

El cliente `arp-contract/demo/client/angular/src/remote/crud.ts` ya negocia la API, lee metadatos, prepara cambios, mantiene sesiones y consume un CRUD real. Su plantilla `crud.html` renderiza una tabla y editores HTML propios. Aunque utiliza el shell y los temas AUR en el entorno de la aplicación, esos campos y ese listado no son todavía `FormComposition` ni `ListGrid` de AUR.

`aur-showcase`, en cambio, ya utiliza `DocumentSession`, `bindDocumentEditor`, `FormComposition` y `FeedbackSummary`, pero sus datos y guardados son simulados. Las dos experiencias son complementarias:

- Reutilizar del cliente ARP su negociación HTTP, lectura exacta, concurrencia, gestión de resultados y pruebas integradas.
- Reutilizar del showcase el patrón de consumo de los contratos públicos de AUR, sin copiar el motor de edición ni su simulación de negocio.
- Construir un adaptador ARP–AUR pequeño y genérico. Puede empezar como código del consumidor; no decidir aún que necesite un repositorio o paquete npm propio.

### 7.2. Tabla de transformación

| ARP / respuesta | Destino AUR | Regla de integración |
|---|---|---|
| `fields[].name` | `FormFieldDefinition.id`, `ValuePath`, columnas | Identificador estable; path por propiedad, no por posición ni etiqueta. |
| `fields[].type` | `artifact: 'field.INTEGER'`, etc. | Mapeo explícito de los once tipos compatibles; rechazar desconocidos. |
| `label` | Etiquetas del campo/columna | No traducir identificadores ni valores. |
| `constraints`, `nullable` | Plan de validación local y contextos | Transformar solo propiedades semánticamente compatibles; backend sigue siendo autoridad. |
| `key` | Política de edición y asociación de registro | En la demo, clave editable en CREATE y protegida en UPDATE. |
| `operations` | Acciones de aplicación/contextuales | Exponer únicamente capacidades efectivas; ninguna acción visual concede permiso. |
| `record.values` | Árbol `DocumentObject` y `DocumentSession` | Conservar escalares exactos, nulos y ausencia. |
| `records` y `record.key` | `ListGridContext.rows` | Generar claves UI estables vinculadas a la identidad recibida. |
| `diagnostics` / `conflicts` | Feedback y `DocumentSaveOutcome` | Mapear campos autorizados a rutas tipadas; si no hay campo fiable, feedback global. |
| `output.page` | Estado y controles de paginación | Angular solicita la página siguiente; AUR no realiza HTTP. |

ARP y AUR comparten la intención de los tipos, pero no debe presumirse equivalencia automática entre todos sus contratos de validación. Verificar límites inclusivos/exclusivos, `multipleOf`, rangos exactos, formatos de fecha, normalización, patrones y obligatoriedad. Para el MVP bastan INTEGER y STRING del ejemplo. El resto se añade cuando haya una entidad que lo necesite.

### 7.3. Ejemplo mínimo de catálogo AUR

La API pública ofrece `FormDefinition`, `FormComposition` y un `FormLayout` opcional. Para explicar el destino de la transformación se muestra un fragmento TypeScript equivalente al catálogo básico deseado. En la aplicación real el adaptador lo generará a partir del JSON, no a partir de nombres de campos codificados manualmente:

```ts
import { type FormDefinition } from '@alxarafe/ui-runtime';

const definition: FormDefinition = {
  id: 'demo-items-editor',
  label: 'Items',
  fields: [
    { id: 'id', path: [{ kind: 'property', name: 'id' }], artifact: 'field.INTEGER' },
    { id: 'code', path: [{ kind: 'property', name: 'code' }], artifact: 'field.STRING' },
    { id: 'rating', path: [{ kind: 'property', name: 'rating' }], artifact: 'field.INTEGER' }
  ],
  actions: [{ id: 'save', label: 'Guardar', enabled: true }]
};
```

Sin layout explícito, AUR coloca los campos elegibles en orden de catálogo y las acciones en la raíz. Las condiciones `readOnly`, `disabled`, los valores, ayudas y feedback proceden de los contextos efectivos de aplicación. La plantilla no necesita repetirse por entidad.

Para el listado se utiliza `ListGrid` (`aur-list-grid`), con columnas y filas adaptadas a `ListGridContext`. Su evento `rowSelected` devuelve una clave UI estable; el consumidor recupera de su mapa la clave ARP original para GET. No inventar una navegación HTTP dentro del grid.

```html
<aur-list-grid [context]="listContext" (rowSelected)="openRow($event)" />
```

Para edición se deriva un contexto con `bindDocumentEditor(session, options)`; sus opciones contienen las definiciones, plan de validación y las opciones de presentación necesarias. La integración usa el canal lossless `fieldEdit` cuando activa `documentInput`. Fragmento de enlace conceptual (las propiedades de la clase Angular se construirán con los contratos públicos reales):

```html
<aur-form [definition]="definition" [contexts]="editor.contexts"
          (fieldEdit)="edit($event)"
          (actionSelected)="action($event)" />
```

Si algún campo utiliza el canal escalar compatible en lugar del lossless, se enlaza también `fieldChange` y se admite mediante su adaptador correspondiente. Una sola interacción no debe convertirse en dos cambios de documento. Los componentes, imports y providers se integran siguiendo la API de la revisión AUR seleccionada, no imports privados.

### 7.4. Ciclo de edición y guardado

```text
GET/CREATE local → crear estado documental y DocumentSession
  → bindDocumentEditor → FormComposition
  → fieldEdit → applyDocumentFieldIntent → session.change
  → recalcular contextos / validación / feedback
  → actionSelected('save') → session.submit(plan)
  → si ready: adaptar submission a CREATE o UPDATE
  → HTTP → resultado estructurado
  → reconciliar con GET cuando corresponda
  → session.resolve / session.recover según resultado
```

El árbol documental distingue:

```ts
{ kind: 'absent' }                    // sin valor aportado
{ kind: 'value', value: null }        // nulo explícito
{ kind: 'value', value: '' }          // texto vacío
{ kind: 'value', value: '5' }         // valor exacto
{ kind: 'raw', text: '1e-' }          // borrador sin normalizar
```

Un borrador raw inválido no se sustituye por cero ni se envía como si fuera el valor definitivo. `DocumentSession.submit(plan)` obtiene un documento validado con valores interpretados y bloquea duplicados de envío. La aplicación convierte ese documento en `values` (CREATE) o en `changes` y `baseline` (UPDATE), según la operación y la base aceptada. No serializa toda la `DocumentSession`, sus paths, sus objetos de identidad ni su revisión local como protocolo ARP. Esa revisión no es una versión del servidor.

Para UPDATE se usan solo cambios efectivos, preservando la identidad y los valores originales de cada campo. En el MVP todos los campos son presentes, obligatorios y de tipos simples; la semántica general de ausencia en UPDATE requerirá acuerdo si se desea una operación de «unset» distinta de no modificar.

### 7.5. Adaptar respuestas a DocumentSaveOutcome

AUR dispone de los siguientes resultados públicos: `accepted` con un `DocumentObject` completo y eventual `checksConfirmed`, `rejected` con motivo `validation`, `transport` o `conflict` y errores opcionales, `committed`, y `uncertain`.

| Respuesta ARP | Correspondencia recomendada |
|---|---|
| Rechazo de validación conocido sin escritura | `rejected` / `validation` con feedback tipado |
| Conflicto comprobado | `rejected` / `conflict`; conservar borrador, permitir recarga explícita |
| Fallo de transporte con certeza de no escritura | `rejected` / `transport` |
| CREATE/UPDATE confirmado pero falta documento | `committed`, y recuperar estado autorizado mediante GET |
| Resultado de escritura no comprobable | `uncertain`, recuperación bloqueada hasta comprobar el estado |
| Documento aceptado completo y validación de servidor confirmada | `accepted` con documento mapeado correctamente |

El adaptador debe seguir las condiciones de `DocumentSession.resolve()` y `recover()` de la versión elegida, incluida identidad de intento, forma del árbol, claves UI estables y checks diferidos. No marcar `checksConfirmed: true` sin evidencia de la comprobación correspondiente. No resolver un guardado con la copia enviada si el servidor solo devolvió un ID o `changed: true`.

El guardado simulado de showcase sí puede devolver una copia aceptada porque controla la simulación; no es prueba de que una escritura real pueda hacerlo.

### 7.6. Temas: requisito transversal

Angular entrega exactamente las mismas definiciones, datos, acciones e intenciones independientemente del tema. El tema no decide endpoints, permisos, validación de negocio, concurrencia, esquema ni escritura.

AUR ya proporciona registro de temas, fallback a Default, CSS/tokens, editores sustituibles y puertos de presentación. La fachada `@alxarafe/aur` permite registrar Default automáticamente mediante `provideAur` y añadir temas opcionales. No mezclar esa fachada con otro registro `provideThemeRuntime` en el mismo ámbito.

Alcance de aceptación del primer CRUD:

| Comprobación | Default | Alternative | Cyberpunk | Vintage | High Contrast |
|---|:---:|:---:|:---:|:---:|:---:|
| Listado legible, selección y paginación | □ | □ | □ | □ | □ |
| Consulta y formulario con editores AUR | □ | □ | □ | □ | □ |
| Alta, modificación y eliminación reales | □ | □ | □ | □ | □ |
| Validación y diagnóstico visibles | □ | □ | □ | □ | □ |
| Cambio de tema conserva borrador y sesión | □ | □ | □ | □ | □ |
| Teclado, foco y legibilidad en escritorio/móvil | □ | □ | □ | □ | □ |

Casillas pendientes: criterios de prueba, no resultados. Todos los temas deben ser funcionales y visualmente correctos desde el primer caso. La diferenciación profunda de menús, presencia, formularios, grids y feedback sigue siendo un objetivo, no una condición de haber terminado todas las extensiones antes de comenzar el CRUD. No reducir las capacidades de personalización ya acordadas ni sustituirlas por CSS específico de `demo.items`.

## 8. Inventario de contratos y formatos

| Pieza | Contrato/archivo actual | Situación |
|---|---|---|
| Physical Definition | `arp.physical/v1` | Esquema candidato e introspección implementada |
| Data Dictionary | `arp.dictionary/v1` | Esquema candidato, parser y validadores existentes |
| Logical Definition | `arp.logical/v1` | Esquema candidato y resolución existente |
| Projection | `arp.projection/v1` | Esquema candidato y resolución existente |
| Registro de CRUD | Composición PHP de aplicación | Registro explícito y ejecutor; generalización pendiente |
| Service Definition | SERVICES-001/002 y documentación relacionada | Semántica candidata; sintaxis y origen declarativo de servicios pendientes |
| Business Rule Definition | Responsabilidad de dominio de aplicación | No diseñar un nuevo DSL de reglas en este MVP |
| Invocación neutral | `target`, `operation`, `inputs` | Utilizada por demo y núcleo |
| Transporte HTTP | `arp-demo-php-crud/1` | Funciona como demo; no normativo |
| Metadatos de pantalla | `/demo/crud/metadata` | Forma demo; falta generalizar capacidades y presentación |
| Vista declarativa serializable | No localizada como contrato normativo independiente | No necesaria para el CRUD elemental |
| API de AUR | Tipos y componentes públicos TypeScript | Implementada; adaptación ARP–AUR pendiente |
| Temas | Contratos AUR y paquetes APF | Implementados; evolución visual y conformidad pendientes |

No existe razón para hacer que AUR interprete archivos SQL, YAML físico o contratos de PHP directamente. Tampoco para que ARP produzca componentes Angular compilados. La frontera reutilizable es el JSON neutral de metadatos/datos/operaciones y el adaptador local del consumidor.

## 9. Decisiones a cerrar, por prioridad

| Prioridad | Cuestión | Recomendación para discutir |
|---|---|---|
| P0 | Fuente física | MariaDB observada; SQL inicial de ejemplo. Aplazar creación automática de DDL. |
| P0 | Origen del CRUD | Proyección explícita más composición confiable. No YAML CRUD adicional obligatorio. |
| P0 | Transporte inicial | Reutilizar la demo neutral; no duplicarla con REST antes de probar AUR. |
| P0 | Representación cliente | ListGrid, FormComposition y DocumentSession, adaptados desde metadatos sin hardcode de entidad. |
| P0 | Escrituras | Preservar cambios parciales, baseline, consentimiento de borrado y recuperación tras pérdida de respuesta. |
| P0 | Temas | Cinco temas funcionales, sin código de negocio por tema. |
| P1 | Descubrimiento de CRUD | Decidir un registro declarativo confiable de varios destinos y cómo obtener sus metadatos. |
| P1 | Estructura de metadatos efectiva | Estabilizar editabilidad por operación, permisos efectivos, diagnósticos de campo, ayudas y restricciones publicadas. |
| P1 | Listado y formulario por defecto | Definir un mapeo determinista desde Projection/metadata; layout explícito opcional. |
| P1 | Protocolo HTTP definitivo | Elegir RPC neutral o REST, versionado, paginación/cursor, estados y precondiciones, sin cambiar la semántica CRUD. |
| P1 | Segunda entidad | Comprobar reutilización real; introducir BOOLEAN, nulabilidad u otros tipos conforme se necesiten. |
| P2 | Servicios y ACTION | Concretar registro, contrato de entradas/salidas, permisos, confirmaciones y límites transaccionales. |
| P2 | Identidades/defaults | AUTOINCREMENT, valores omitidos, defaults comprobados, creación desde definición, comentarios y CHECK. |
| P2 | UI compleja | Relaciones/choices, pestañas, detalle 1-N, acciones, filtros y ordenación; ampliar puertos AUR cuando aparezca necesidad real. |
| P2 | Portabilidad ampliada | Replicar el contrato en Java y .NET, otros escritores SQL y conformidad completa, cuando el caso PHP esté asentado. |

P0 es lo mínimo para un CRUD funcional con AUR; P1 puede abordarse inmediatamente después; P2 no desaparece, pero no bloquea la primera demostración. Las recomendaciones de esta tabla no son decisiones ya aprobadas por el usuario.

## 10. Cómo proceder sin volver a sobredimensionar el proyecto

### 10.1. Cerrar la línea actual de AUR y sincronizar el showcase

AUR `main` examinado ya contiene la integración C2B2 documentada y la política posterior de QA. Showcase está aún fijado a `78155e8`. Sincronizarlo una vez con un conjunto coherente de paquetes APF que incluya la fachada y los cinco temas. Verificar demostraciones existentes, editores e i18n y un tema externo. No convertir la sincronización en otro rediseño completo de todos los componentes.

### 10.2. Ejecutar el CRUD existente sin cambios

La integración ya está automatizada. Desde el checkout de `arp-contract`, con `arp-php` y `angular-ui-runtime` en directorios hermanos (adaptar rutas si es necesario):

```bash
export ARP_UI_RUNTIME_PATH="$(realpath ../angular-ui-runtime)"
export ARP_PHP_PATH="$(realpath ../arp-php)"
python3 demo/client/angular/bin/integration-crud
```

Este procedimiento exige checkouts limpios según sus guardas y acceso a la revisión histórica de AUR fijada por el cliente (`ee60123d03f095a14c4004632c214dbd822332c2`). Usa un checkout separado del contrato fijado por `write-contract.ref`, recursos efímeros y los datos CSV. No instalar npm o PHP en el anfitrión. Si falla por una referencia antigua, resolver esa preparación antes de interpretar el fallo como defecto de CRUD.

Para trabajar manualmente con la API puede usarse `python3 demo/crud-run start` y `stop` desde `arp-php`, configurando `ARP_WRITE_CONTRACT_PATH` con un checkout limpio en el pin correspondiente. El arrancador imprime la ruta de estado privada que contiene el token. Bruno es una opción práctica para guardar las peticiones de los apartados 5 y 6; no se ha localizado una colección Bruno ya preparada en las rutas examinadas. Las pruebas Python existentes son suficientes para la línea de base, por lo que Bruno no es requisito para empezar.

### 10.3. Integrar un solo CRUD usando AUR

Actualizar la referencia APF del consumidor Angular y construir el adaptador para los tres campos de `demo.items`. Usar una única fuente de valores: `DocumentSession` para el borrador activo, no una segunda copia mutable mantenida por el formulario HTML. Mantener la lógica de HTTP y las garantías de concurrencia del cliente existente. Usar `ListGrid` y `FormComposition` con el layout básico. Añadir un pequeño conjunto de pruebas de integración vertical que cubra las cinco operaciones y los cinco temas.

No es imprescindible rediseñar el protocolo PHP ni introducir un archivo nuevo de autoría antes de completar este paso. No reemplazar partes del backend que ya funcionan.

### 10.4. Añadir una segunda entidad

Crear una tabla de categorías de artículos u otra entidad sencilla; observar su definición física, añadir los overlays semánticos que necesite y declarar su proyección. Registrar un segundo destino de modo confiable. El objetivo no es que el segundo CRUD funcione por haber escrito otra clase PHP y otra plantilla Angular, sino demostrar que el consumidor puede interpretar metadatos diferentes con el mismo código.

Solo entonces se generalizará la configuración necesaria y se decidirá si conviene un YAML de registro o Service Definition independiente. La primera iteración podrá limitarse a `demo.items`; la segunda es la que demuestra la reutilización efectiva.

### 10.5. Criterio de aceptación y control de coste

- Conservar las pruebas existentes. No reimplementar una infraestructura de QA para esta integración.
- Ejecutar comprobaciones focalizadas cuando cambie el adaptador y una batería integrada cuando el bloque sea estable. Usar Docker y runners existentes, sin solapar ejecuciones sobre los mismos recursos.
- Comprobar persistencia real (GET después de CREATE/UPDATE, ausencia tras DELETE), validación, rechazo, conflictos, pérdidas de respuesta y ausencia de escrituras duplicadas.
- Verificar los cinco temas con recorrido funcional y capturas revisadas por una persona; la conformidad visual/accesibilidad completa y de distribución se reserva a hitos definidos.
- Ejecutar las pruebas desde la terminal cuando no requieran intervención del agente. Una ejecución repetida de pruebas idénticas no debe convertirse en una nueva auditoría del modelo.
- No publicar paquetes ni modificar versiones como condición para este prototipo. No atribuir cobertura de otros motores a MariaDB ni convertir las pruebas simuladas en evidencia de persistencia.

## 11. Estado de la evidencia y límites

La implementación PHP contiene el núcleo CRUD, adaptadores físicos, escritor MariaDB, API demo y pruebas HTTP reales. Los informes `docs/test-002.md` e `integer-conformance.json` conservan resultados por nivel. `ARP-TEST-002` registra 96/117 vectores CRUD y 49/93 LIST/GET en núcleo, y 53/117 CRUD y 29/93 LIST/GET en integración MariaDB; los no ejecutados no son automáticamente fallos ni casos aprobados. No declarar conformidad total.

El cliente Angular tiene pruebas contra MariaDB real, recorridos de los cinco temas, conflicto y respuesta perdida. Las pruebas históricas de cambio de tema no acreditan todavía el recorrido completo utilizando los editores y grids de AUR actual. Showcase sí consume AUR mediante paquetes compilados, pero su guardado no es persistente.

Esta revisión es estática. Se han contrastado los archivos y revisiones indicados, pero no se han compilado ni ejecutado Docker, PHP, Angular o Chromium, ni se ha probado la compatibilidad del futuro adaptador. Las decisiones propuestas (reutilización de la proyección para el CRUD elemental, uso temporal del transporte demo, adaptación dentro del consumidor y orden de implementación) se presentan para discusión, no como decisiones cerradas. No se ha modificado ningún repositorio.

## 12. Fuentes versionadas

Se indican revisiones exactas para que las referencias no dependan del estado futuro de `main`.

| Repositorio y revisión examinada | Referencias principales |
|---|---|
| [arp-contract — pin PHP `e3c2c08`](https://github.com/alxarafe/arp-contract/tree/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c) | [Ejemplos CDS](https://github.com/alxarafe/arp-contract/tree/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c/examples/demo/cds), [SQL MariaDB](https://github.com/alxarafe/arp-contract/blob/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c/examples/demo/sql/mariadb.sql), [observación física](https://github.com/alxarafe/arp-contract/blob/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c/fixtures/cds/v1/observations/mariadb.yaml), [esquemas CDS](https://github.com/alxarafe/arp-contract/tree/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c/schemas/cds/v1), [borrador 1.0 no activado](https://github.com/alxarafe/arp-contract/blob/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c/docs/contract-v1-draft.md), [CRUD-001A](https://github.com/alxarafe/arp-contract/blob/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c/docs/features/arp-crud-001a.md), [SERVICES-001 archivado](https://github.com/alxarafe/arp-contract/blob/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c/docs/history/2026-11-20-pre-v1/docs/features/arp-services-001.md), [SERVICES-002 archivado](https://github.com/alxarafe/arp-contract/blob/e3c2c08c93add63faebbe011a7e8e1ec3eccff2c/docs/history/2026-11-20-pre-v1/docs/features/arp-services-002.md) |
| [arp-php `3ea389c`](https://github.com/alxarafe/arp-php/tree/3ea389cf1b9e3de723172be336151186ac78d66f) | [CRUD HTTP](https://github.com/alxarafe/arp-php/blob/3ea389cf1b9e3de723172be336151186ac78d66f/demo/CRUD.md), [composición y rutas](https://github.com/alxarafe/arp-php/blob/3ea389cf1b9e3de723172be336151186ac78d66f/demo/crud.php), [CrudHost](https://github.com/alxarafe/arp-php/blob/3ea389cf1b9e3de723172be336151186ac78d66f/src/Cds/CrudHost.php), [ListGetHost](https://github.com/alxarafe/arp-php/blob/3ea389cf1b9e3de723172be336151186ac78d66f/src/Cds/ListGetHost.php), [proveedor físico](https://github.com/alxarafe/arp-php/blob/3ea389cf1b9e3de723172be336151186ac78d66f/providers/mysql/src/MySqlObservationProviderBase.php), [catálogo físico](https://github.com/alxarafe/arp-php/tree/3ea389cf1b9e3de723172be336151186ac78d66f/src/Cds/Physical), [SQL-PHP-002](https://github.com/alxarafe/arp-php/blob/3ea389cf1b9e3de723172be336151186ac78d66f/docs/sql-php-002.md), [TEST-002](https://github.com/alxarafe/arp-php/blob/3ea389cf1b9e3de723172be336151186ac78d66f/docs/test-002.md), [pruebas HTTP](https://github.com/alxarafe/arp-php/blob/3ea389cf1b9e3de723172be336151186ac78d66f/demo/check-crud-http.py) |
| [arp-contract, cliente `6066ba8`](https://github.com/alxarafe/arp-contract/tree/6066ba8b6163d27df660be5fbcee43114056cd19/demo/client/angular) | [Manual CRUD-PHP](https://github.com/alxarafe/arp-contract/blob/6066ba8b6163d27df660be5fbcee43114056cd19/demo/client/angular/CRUD-PHP.md), [componente](https://github.com/alxarafe/arp-contract/blob/6066ba8b6163d27df660be5fbcee43114056cd19/demo/client/angular/src/remote/crud.ts), [plantilla HTML](https://github.com/alxarafe/arp-contract/blob/6066ba8b6163d27df660be5fbcee43114056cd19/demo/client/angular/src/remote/crud.html), [runner integrado](https://github.com/alxarafe/arp-contract/blob/6066ba8b6163d27df660be5fbcee43114056cd19/demo/client/angular/bin/integration-crud), [pruebas de navegador](https://github.com/alxarafe/arp-contract/blob/6066ba8b6163d27df660be5fbcee43114056cd19/demo/client/angular/tests/browser/crud.spec.mjs) |
| [angular-ui-runtime `61c02f8`](https://github.com/alxarafe/angular-ui-runtime/tree/61c02f85b083c1bd4f13641a48d147957ef71639) | [API pública](https://github.com/alxarafe/angular-ui-runtime/blob/61c02f85b083c1bd4f13641a48d147957ef71639/docs/api-overview.md), [FormComposition](https://github.com/alxarafe/angular-ui-runtime/blob/61c02f85b083c1bd4f13641a48d147957ef71639/docs/contracts/form-composition.md), [Grids](https://github.com/alxarafe/angular-ui-runtime/blob/61c02f85b083c1bd4f13641a48d147957ef71639/docs/contracts/grid-composition.md), [Editor bindings](https://github.com/alxarafe/angular-ui-runtime/blob/61c02f85b083c1bd4f13641a48d147957ef71639/docs/contracts/editor-bindings.md), [Document state](https://github.com/alxarafe/angular-ui-runtime/blob/61c02f85b083c1bd4f13641a48d147957ef71639/docs/contracts/document-state.md), [DocumentSession](https://github.com/alxarafe/angular-ui-runtime/blob/61c02f85b083c1bd4f13641a48d147957ef71639/projects/ui-runtime/src/state/document-session.ts) |
| [aur-showcase `e4ec479`](https://github.com/alxarafe/aur-showcase/tree/e4ec479d254b9e5259125d9eb1d9086a004f0ba0) | [README español](https://github.com/alxarafe/aur-showcase/blob/e4ec479d254b9e5259125d9eb1d9086a004f0ba0/README_es.md), [aplicación](https://github.com/alxarafe/aur-showcase/blob/e4ec479d254b9e5259125d9eb1d9086a004f0ba0/src/app.ts), [guardado simulado](https://github.com/alxarafe/aur-showcase/blob/e4ec479d254b9e5259125d9eb1d9086a004f0ba0/src/clientes/adapter.ts), [inventario APF](https://github.com/alxarafe/aur-showcase/blob/e4ec479d254b9e5259125d9eb1d9086a004f0ba0/package-inventory.json) |

## Conclusión

La secuencia más sencilla no exige construir de nuevo un CRUD en PHP. La tabla, introspección, diccionario, modelo lógico, proyección, ejecución y API ya existen. El salto pendiente es adaptar el cliente actual a los componentes funcionales de AUR, mantener sus garantías de persistencia y demostrarlo en los cinco temas.

**El resultado buscado es que una segunda entidad pueda convertirse en un nuevo CRUD cambiando definiciones y registro confiable, sin escribir otra implementación específica de listado, formulario o transporte.** La primera entidad demostrará la integración; la segunda demostrará la reutilización y determinará qué capacidades conviene añadir después.