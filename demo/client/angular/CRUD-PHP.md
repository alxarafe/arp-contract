# ARP-MVP-001B — CRUD genéricos Angular, AUR y PHP/MariaDB

El cliente existente consume `arp-demo-php-crud/2`, `arp.targets/v1` y `arp.metadata/v1`.
Utiliza exclusivamente la API pública APF de AUR. No cambia contratos, runtimes ni Showcase y no publica paquetes.

## Revisiones y arranque

- PHP: `f740954e173d1e313f7baa03abb05649906df194`, checkout limpio indicado por `ARP_PHP_PATH`.
- AUR: `61c02f85b083c1bd4f13641a48d147957ef71639`, checkout limpio indicado por `ARP_UI_RUNTIME_PATH`.
- Ambos se buscan por defecto como hermanos de `arp-contract`.
- Node, Angular, PHP, MariaDB y Chromium se ejecutan en Docker. Los lanzadores Git/Python/Bash orquestan Docker.

```sh
export ARP_UI_RUNTIME_PATH=/ruta/angular-ui-runtime
export ARP_PHP_PATH=/ruta/arp-php
python3 demo/client/angular/bin/integration-crud
```

Para uso interactivo, arrancar `demo/crud-run start` del PHP fijado con su contrato `write-contract.ref`,
configurando `ARP_DEMO_CLIENT_ORIGIN=http://127.0.0.1:4173`, y ejecutar en este repositorio:

```sh
demo/client/angular/bin/run build
demo/client/angular/bin/run start
```

Abrir `http://127.0.0.1:4173`, seleccionar PHP, configurar su URL loopback y abrir la tarjeta CRUD.
Introducir el **token** del archivo privado indicado por el arrancador PHP, nunca la contraseña de MariaDB.
Conectar consulta `/demo/info` sin credenciales y exige `crud.targets`, `crud.metadata` y `crud.invoke`.
Después obtiene el catálogo autorizado con Bearer. Elegir explícitamente un recurso solicita
`/demo/crud/metadata?target=<identificador-público>` y carga LIST cuando está ofrecida.
Un catálogo vacío permite desconectar; no se inventa un destino predeterminado.

La selección de una fila AUR hace GET. Desde la consulta se ofrecen Modificar y Eliminar según capacidades.
Eliminar vuelve a leer y muestra el estado completo que se someterá a consentimiento. Cancelar no escribe.
Parar el host con `demo/crud-run stop`; detener el servidor estático con Ctrl+C.

## Adaptación a AUR

`src/remote/crud-aur.ts` convierte el catálogo de campos efectivo en `FormDefinition`, `FormLayout`,
`ObjectValidationPlan`, documento y `ListGridContext`, sin nombres de entidades ni campos de negocio.
El layout elemental tiene una pestaña, sección y grupo; conserva orden y etiquetas autorizadas.
No se interpretan layouts avanzados ni se añade un motor de formularios.

- `ListGrid` presenta solo columnas LIST, conserva la identidad completa de cada registro y emite selección.
- `FormComposition` representa campos CREATE o GET/UPDATE y emite `fieldEdit`/`fieldChange` y `fieldTouched`.
- `DocumentSession`, `createDocumentState`, `applyDocumentFieldIntent`, `bindDocumentEditor`,
  `presentDocumentEditor` y `updateFormInteraction` conservan borradores, validación e interacción.
- Los permisos de campo se aplican también en el documento y en la serialización. Las claves no aceptan UPDATE.
- CREATE empieza con propiedades ausentes. `requiredOnCreate` exige presencia independientemente de nulabilidad.
  Las acciones de presencia de AUR permiten omitir, poner null o texto vacío; no se fabrican defaults.
- INTEGER sigue siendo texto exacto. STRING/TEXT conservan longitudes Unicode y patrones portables mediante AUR.
  No se convierten valores de negocio a `Number` ni se serializan estructuras internas de AUR como protocolo ARP.
- UPDATE envía exclusivamente `changes` y `baseline` para esos campos. Omitir un campo excluye ese cambio.
  Los valores históricos intactos se conservan sin aplicarles nuevamente el dominio de entrada actual.

Se instalan siete archivos APF construidos en Docker: core, cinco temas y fachada `@alxarafe/aur`.
El consumidor usa `provideAur` y sus reexportaciones públicas; los temas adicionales mantienen su paquete.
El instalador verifica que no cambian lockfile ni dependencias previas y registra SHA-256 en `artifacts/packages.json`.
No hay alias a fuentes de AUR ni dependencias nuevas de registro.

## Escritura y recuperación

Guardar usa `session.submit(plan)` y bloquea la edición durante la petición. La validación local inválida
conserva incluso el texto raw y no invoca el servidor. Un rechazo conocido conserva el borrador para corregirlo.
Los diagnósticos del servidor se muestran como JSON original; el servidor sigue siendo autoridad.

Tras CREATE/UPDATE exitoso, la sesión pasa a `committed`; el cliente hace GET con la identidad devuelta/original,
comprueba identidad y campos GET autorizados y solo entonces llama a `recover` con el documento persistido.
Si la lectura falla o no encuentra el registro, el borrador permanece bloqueado. Recargar permite repetir
explícitamente esa lectura cuando se conoce la identidad, sin repetir la escritura.

Pérdida de respuesta, respuesta malformada, `failed`, HTTP 5xx o `OUTCOME_UNKNOWN` bloquean el reintento.
Se usa el estado `uncertain` de AUR; no se deduce rollback de un error HTTP ni se añade idempotencia.
Un conflicto exige recarga y una nueva decisión. Un GET tras un resultado incierto no demuestra qué petición
causó el estado observado. Para CREATE sin respuesta no se inventa una identidad: consultar el listado antes
de decidir de nuevo. Cancelar abandona el borrador mediante una acción explícita.

DELETE envía únicamente la clave y todos los valores mostrados, después de consentimiento explícito.
La confirmación no sustituye silenciosamente su snapshot por una lectura nueva. Un conflicto bloquea la baja;
recargar vuelve a consulta y exige abrir Eliminar y consentir otra vez. No se fabrican evidencias privadas.

El token permanece en memoria y se borra al desconectar o cambiar URL/runtime/panel. Un 403 invalida credenciales
y acciones; si había edición, conserva el borrador bloqueado. Los rechazos por permisos/generación refrescan
catálogo y metadatos. Las respuestas tardías no restauran una sesión reemplazada.
Peticiones con `credentials: omit`, `cache: no-store`, origen exacto y redirecciones rechazadas.

ES/EN se sincronizan con `AurI18n`; las etiquetas y diagnósticos de negocio no se traducen arbitrariamente.
Los cinco temas usan los mismos datos, intenciones y sesión. Se mantienen explorador, fixtures, diccionario
y adaptadores Java/.NET existentes.

## Verificación y límites

`bin/integration-crud` exporta el PHP fijado, usa su pin de contrato y arranca MariaDB efímero propio con las
30 items y 3 customers originales. Construye el consumidor, ejecuta unitarias y Playwright en escritorio y móvil.
Comprueba validación, capacidades, idiomas, temas, conflictos, pérdida real de respuesta después de un commit y
GET obligatorio tras escrituras. Al terminar compara todos los registros con el snapshot inicial.
Solo elimina recursos propios; no usa bases existentes. El backend escucha en `127.0.0.1:5398` y el cliente
en `127.0.0.1:4175`, configurables con `ARP_DEMO_PORT` y `ARP_DEMO_CLIENT_PORT`.

Los informes y capturas quedan en `artifacts/browser/` y `artifacts/crud-integration.json`, ignorados por Git.
Las pruebas reales desactivan trazas, vídeo y capturas automáticas para no registrar el token.
`bin/run check` conserva la verificación sin backend. No se ejecutan las baterías internas generales de AUR;
se reutiliza su empaquetado oficial con las comprobaciones necesarias de paquetes.

El perfil habilita INTEGER, STRING y TEXT. No añade tipos, DDL, multibase ni layouts avanzados.
La demo PHP publica `demo.items` y `demo.customers`. El mismo cliente genera sus listados y formularios
mediante AUR, sin código específico de entidad. Las cinco operaciones de customers se comprueban contra SQL
real; `maximumLength: 100` acepta CREATE con 100 caracteres Unicode; CREATE y UPDATE rechazan 101
tanto en AUR como en PHP. Cambiar de destino borra filas, borrador y metadatos anteriores antes de recibir los nuevos,
reinicia paginación y no escribe los borradores descartados. La comparación final incluye los valores
y claves completos de los 30 items y los 3 customers, no solo sus cantidades. Las variantes adicionales
de presencia, permisos y claves siguen cubiertas por fixtures y pruebas del adaptador.
La paginación no es un snapshot; comparar valores no detecta A→B→A. No se ha identificado una carencia de AUR
que requiera sustituir sus componentes.