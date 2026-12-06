# ARP-API-001/002A — Contrato mínimo para un cliente CRUD genérico

Estado: candidato no publicado. Su adopción PHP/Angular mínima se registra en el
[cierre API-001/002B y AUR-001](../ARP-CRUD-decisiones-y-hoja-de-ruta.md#cierre-api-001002b-y-arp-aur-001).
Concreta el MVP de A14–A18, P05,
D06/D07 y E01 del [documento maestro](../ARP-CRUD-decisiones-y-hoja-de-ruta.md).
Los esquemas validan estructura; las condiciones de exposición requieren comprobación semántica y evidencia
confiable del anfitrión. Los fixtures no demuestran capacidades de ningún backend.

## Documentos neutrales

El [catálogo](../../schemas/api/v1/targets.schema.json) usa `apiVersion: arp.targets/v1` y `targets`,
una lista de `{target, label}`. Un catálogo vacío es válido. No hay duplicados ni destinos sin operaciones
ofrecidas. El orden lo determina la aplicación y no implica prioridad. No se enumeran destinos internos,
no registrados, no publicados, no habilitados o no autorizados. No se incluyen motivos de exclusión.

Los [metadatos](../../schemas/api/v1/metadata.schema.json) usan `apiVersion: arp.metadata/v1`.
Todos los miembros del esquema son obligatorios; no hay defaults implícitos ni null para sustituir ausencia.
Se rechazan versiones y miembros desconocidos en este candidato. Una evolución incompatible requiere otra
versión y adopción explícita; un lector antiguo no debe interpretar silenciosamente la nueva descripción.

| Miembro | Significado |
|---|---|
| `target`, `label` | Identificador público cualificado y etiqueta autorizada del destino. |
| `operations` | Conjunto no vacío de LIST/GET/CREATE/UPDATE/DELETE efectivamente ofrecidas. |
| `fields` | Catálogo único de campos autorizados, filtrado sin alterar el orden de la proyección. |
| `identity` | `{kind: "components", fields: [...]}` en orden de clave, o `{kind: "reference"}`. |
| `pagination` | `defaultLimit` y `maxLimit`, enteros de control entre 1 y 100; default ≤ máximo. |

Cada campo tiene `name`, `label`, `type`, `nullable`, `key`, `constraints`, `requiredOnCreate` y `operations`.
Los nombres son únicos. Cada campo exige al menos una operación. Sus operaciones son subconjunto de las
del destino: LIST/GET autorizan lectura en esa operación, CREATE acepta un valor de alta y UPDATE un cambio.
DELETE no es una operación de campo. Escribir no concede lectura. Los campos sin operaciones efectivas se omiten. `key` indica pertenencia
a la identidad pública por componentes, nunca una capacidad de edición; no se permite UPDATE de una clave.

El MVP habilitable de estos ejemplos se limita a INTEGER, STRING y TEXT ya existentes. Otros tipos del
Diccionario siguen existiendo, pero este perfil no promete su ejecución. INTEGER conserva `minimum`,
`maximum` y `multipleOf` como cadenas decimales exactas y utiliza la semántica entera existente. STRING/TEXT
conservan `minimumLength`, `maximumLength` y `pattern`, con longitudes en escalares Unicode y el perfil
portable de patrones del Diccionario. No se añaden tipos ni un lenguaje nuevo de restricciones.
`constraints` contiene únicamente el dominio efectivo y autorizado de entrada, ya resuelto; no publica
restricciones físicas, estados de compatibilidad ni reglas privadas. `{}` significa sin restricciones
adicionales publicadas, no ausencia de validación del servidor. Una incompatibilidad o capacidad desconocida
reduce las operaciones habilitadas; no se representa como una acción desactivada con explicaciones internas.
Los valores históricos leídos pueden incumplir el dominio actual de entrada y no deben reenviarse intactos.

### Presencia y CREATE

`requiredOnCreate` exige presencia explícita en `inputs.values` cuando CREATE está ofrecida. No se calcula
solo a partir de `nullable`. Un campo nullable puede ser obligatorio; un campo no nullable puede omitirse
cuando hay un valor de servidor/default/generación verificado y compatible. El cliente no recibe el motivo
ni el valor privado. Un null explícito se valida como null y nunca solicita aplicar un default.
Si CREATE no se ofrece, `requiredOnCreate` es false y ningún campo ofrece CREATE.

Antes de ofrecer CREATE el servidor debe demostrar que **todos** sus requisitos pueden satisfacerse,
incluidos campos no publicados, reglas de presencia, valores de servidor, identidad y devolución autorizada
del resultado. Todo requisito de entrada debe tener un campo autorizado para CREATE. Un requisito oculto
sin solución verificada, una generación desconocida o un default no demostrado eliminan CREATE, sin revelar
el campo o la causa. Esta decisión no sustituye la validación del candidato concreto al invocar.

El fixture positivo `server-generated-integer-identity` conserva `key: true`,
`requiredOnCreate: false` y solo LIST/GET en la clave INTEGER. El destino ofrece CREATE con evidencia privada
suficiente de generación y devolución autorizada de la identidad; el campo no acepta CREATE ni UPDATE.
Esto verifica la descripción neutral, sin habilitar generación de identidad en un runtime no probado.

### Identidad y permisos

`identity.fields` incluye todos los componentes, sin duplicados, y coincide con los campos `key: true`.
Su orden es el de la identidad resuelta, aunque difiera del orden visual. Los componentes deben poder leerse
en las operaciones de lectura ofrecidas. Cada registro conserva su `key` original completo, con
`components: [{field, type, value}, ...]`; no se reduce una PK compuesta al primer campo ni a la posición de fila.
El [ejemplo compuesto](../../examples/api/v1/composite.json) demuestra la representación, sin afirmar
habilitación de escrituras compuestas en la demo.

La variante `reference` reutiliza las referencias opacas existentes de LIST/GET: no incluye nombres de claves
ocultas y los campos públicos tienen `key: false`. No se reconstruye ni se reutiliza una referencia fuera de
su destino, contexto, propósito, generación o vigencia. Solo se ofrece una operación si el ejecutor demuestra
que admite esa identidad; la variante del esquema no habilita automáticamente la demo HTTP ni CREATE generado.

Los conjuntos efectivos son la intersección de declaración, publicación, habilitación técnica y autorización
actual. La aplicación conserva las políticas; no hay RBAC universal. Los metadatos describen capacidades
iniciales, nunca una concesión irrevocable ni permisos sobre todas las filas. El servidor reevalúa destino,
operación, campos, registro y publicación de resultados/diagnósticos en cada petición. El cliente refresca
metadatos al cambiar destino, sesión o ante rechazo por permisos/generación; no comparte caché entre usuarios.
Una restricción de fila puede rechazar una acción previamente ofrecida sin revelar datos de esa fila.

El perfil CRUD del MVP solo ofrecerá operaciones si puede completar sus requisitos de lectura,
consentimiento y recuperación. Esto incluye obtener los valores base autorizados para UPDATE, leer y
confirmar el estado exigido por DELETE y consultar/reconciliar tras escrituras o resultados inciertos.
Una autorización de escritura aislada no demuestra que ese recorrido sea posible. Las capacidades sin
evidencia técnica suficiente permanecerán deshabilitadas y no se anunciarán como operaciones efectivas.

## Invocaciones, resultados y recuperación

La [envoltura](../../schemas/api/v1/invocation.schema.json) conserva exactamente `target`, `operation`,
`inputs`. Este esquema mínimo no sustituye la validación específica de inputs: se reutilizan
[SERVICES-002](arp-services-002.md), [LIST/GET](arp-cds-listget-001.md) y
[CRUD de escritura](arp-crud-001a.md), sus resultados, diagnósticos y fixtures.
El contexto confiable lo aporta el servidor. El cliente solo elige identificadores del catálogo autorizado.

| Operación | Inputs y resultado existentes |
|---|---|
| LIST | Límite y continuidad del perfil; `records` con `key/values` y `page`. |
| GET | `key`; `found: false` o `found: true` con `record`. |
| CREATE | `values`; `created: true` y `key`, sin upsert. |
| UPDATE | `key`, solo `changes`, `baseline` para los cambios; `changed: true/false`. |
| DELETE neutral | `key` y `precondition` opaca vinculada al estado y propósito; `deleted: true/false`. |

Se conservan `status: success/conflict/rejected/failed`, `diagnostics` con `family/code` y los datos
opcionales de conflicto/confirmación ya definidos. No se inventan códigos ni se convierten en texto de UI.
No se devuelven valores de conflicto no autorizados. Identidades INTEGER y valores INTEGER viajan como
cadenas exactas; booleanos y null conservan sus tipos donde el contrato existente los admita. No usar float,
Number ni texto localizado para persistencia. El lector conserva números de restricciones exactamente y
rechaza claves JSON duplicadas conforme al perfil de fuente existente. Ausencia de un miembro y null no son
intercambiables. Los enteros pequeños de paginación son controles, no valores numéricos de negocio.

UPDATE compara y escribe atómicamente los campos afectados; no envía todo el registro. Conserva cambios
concurrentes independientes, no modifica PK y un conflicto impide toda esa escritura. El perfil demo exige
recarga y nueva decisión; no habilita sobrescritura por la confirmación opcional del núcleo. Tras CREATE o
UPDATE exitoso se hace GET para aceptar el estado persistido, sin declarar guardado un documento inventado.
DELETE exige lectura, consentimiento sobre ese estado y comparación atómica. Tras conflicto se renuevan
lectura y consentimiento, nunca se sustituye silenciosamente el estado confirmado. Comparar valores no
detecta el historial A→B→A. No se amplían las garantías existentes.

Pérdida de respuesta, cancelación, `OUTCOME_UNKNOWN` o fallo posterior al commit pueden significar escritura
realizada. No inferir rollback por HTTP, por `failed` ni por ausencia de output. Bloquear reintento automático;
consultar/reconciliar antes de una nueva decisión explícita. Un GET posterior tampoco demuestra por sí solo
qué petición causó el estado observado. No se añade idempotencia general.

## Perfil HTTP provisional de demostración

Estas tres operaciones son una adaptación candidata de la demo, no una API REST nueva ni el transporte
normativo del núcleo. El nuevo perfil incompatible se identifica como `demoProtocol: arp-demo-php-crud/2`.
La demo histórica conserva `arp-demo-php-crud/1`; las versiones neutrales `arp.targets/v1` y `arp.metadata/v1`
no cambian y se comprueban por separado. Su adopción requiere actualizar productor y consumidor:
la demo histórica fija y su parser Angular actuales no implementan todavía este candidato.

| Transporte | Petición y cuerpo de éxito |
|---|---|
| `GET /demo/crud/targets` | Sin selector de proyección; catálogo `arp.targets/v1` y `demoProtocol`. |
| `GET /demo/crud/metadata?target=<public-target>` | Target público; `arp.metadata/v1` y extensiones demo. |
| `POST /demo/crud/invoke` | Envoltura neutral; las cinco operaciones funcionales siguen viajando por POST. |

No se elige un destino predeterminado al omitir `target`; se rechazan parámetros duplicados, desconocidos,
null, rutas internas y destinos no disponibles. Los rechazos por destino inexistente/inaccesible usan la misma
respuesta genérica sin etiqueta, referencia interna ni diagnóstico de política. El catálogo vacío no es un error.
Los metadatos y catálogo devuelven documentos directos; invoke conserva la envoltura de resultado existente.

Se conservan Bearer en memoria, origen exacto, JSON, límites de cuerpo y loopback de la demo actual. Los GET
CRUD también requieren autorización; CORS no autentica. Respuestas dependientes del contexto no deben entrar
en cachés compartidas (`Cache-Control: no-store`). No se trasladan credenciales a URL, archivos de ejemplo o logs.
Se mantienen los estados HTTP de la demo: un error de transporte/autenticación puede no contener un resultado
neutral; no se deduce certeza de escritura del código HTTP. No se formaliza aquí una tabla REST de códigos.

La respuesta metadata HTTP añade al documento neutral `demoProtocol`,
`update: {baseline: "changed fields", onConflict: "reload"}` y
`delete: {confirmation: "complete displayed values", privateEvidence: false}`;
`pagination` añade `maxPage: 100`. Se validan estas extensiones por separado y después el documento neutral
sin ellas. No se envía `projection`: el identificador público basta y evita revelar referencias internas.
LIST usa `inputs: {limit, page}` (por defecto 10 y 1, límites efectivos de metadata y página 1–100).
`page.next` es un número de página o null; el núcleo conserva su cursor opaco. No hay snapshot entre peticiones.

DELETE HTTP conserva `inputs: {key, confirmedValues}` con **todos los valores mostrados** y consentimiento
explícito. El host compara esos valores con `readForDelete()` y usa su evidencia privada dentro de la misma
instancia, sin devolverla al cliente. Esta adaptación no es la `precondition` neutral. Solo se habilita cuando
la cobertura de estado, visibilidad y efectos está demostrada; con campos ocultos sin esa garantía se elimina
DELETE. No convertir valores públicos en evidencia privada ni añadir tokens fabricados por el cliente.

Los [ejemplos compartidos](../../fixtures/api/v1/http.json) muestran los cuerpos completos de las tres rutas,
las cinco invocaciones y resultados ilustrativos. No son tráfico capturado ni prueba de ejecución PHP.

## Verificación y pendientes

[Manifest](../../fixtures/api/v1/manifest.json), [vectores](../../fixtures/api/v1/metadata-cases.json) y
[pruebas](../../tests/test_api_draft.py) reutilizan el cargador exacto, JSON Schema, restricciones enteras y
patrones existentes. `tools/check_crud_write_draft.py` ejecuta también el oráculo API; CI ya lo invoca.
Los verificadores de escritura, SERVICES y LIST/GET conservan sus vectores sin alteraciones.
Las obligaciones de proveedor del manifest son pendientes de runtime, no pruebas pasadas.

Pendientes: revisión de esta sintaxis candidata, adopción coordinada PHP/cliente y prueba HTTP real de catálogo,
autorización, presencia e identidad; demostración técnica de cada capacidad; evolución/negociación más allá del
MVP y permisos por fila más expresivos. Permanecen abiertos layouts, localización avanzada, tipos adicionales,
identidades generadas en demo, transporte REST, META-004/005 y restantes D04/D06/D07 fuera de este mínimo.

Verificación inicial de `04a6b62` en Docker (Python 3.13 y dependencias de `tools/requirements.txt`): 81 pruebas
focalizadas, 38 vectores API, verificadores CRUD (117), LIST/GET (93), SERVICES-002 (51) y metadatos
(10 históricos, 27 CRUD mínimo y 27 publicaciones). Verificador documental: 401 referencias locales y
25 documentos históricos íntegros. `git diff --check` correcto. No se ejecutó PHP, Angular, SQL ni HTTP real.

Verificación correctiva sobre `04a6b62`: únicamente las 5 pruebas API afectadas, `check_api_draft.py`
(43 vectores) y el verificador documental (401 referencias locales y 25 históricos íntegros), en Docker.
`git diff --check` correcto. Las 81 pruebas y los otros verificadores anteriores no se repitieron.

## Adopción mínima API-001/002B y ARP-AUR-001

PHP `7037199928cac5202041212935fcb31368a769be` produce el perfil HTTP `/2` y el cliente existente
`demo/client/angular` lo consume mediante catálogo y selección explícita de destino, metadatos neutrales e
invocaciones genéricas. La [documentación operativa](../../demo/client/angular/CRUD-PHP.md) describe la
adaptación a la API pública AUR `61c02f85b083c1bd4f13641a48d147957ef71639` y la evidencia real PHP/MariaDB.
Los párrafos anteriores que describen «demo histórica», «pendiente de adopción» o ejecuciones estáticas
conservan el contexto de la revisión A; no invalidan esta adopción posterior ni amplían sus garantías.
El contrato sigue sin publicarse; tipos adicionales, layouts avanzados y demás pendientes fuera del MVP
siguen abiertos. No se repiten aquí las baterías internas del productor ni de AUR.
