# ARP-META-002A — candidatos de configuración y descubrimiento

Estado: candidato interno sin publicar, pendiente de revisión. Alcance: contratos estáticos del CRUD básico.
Referencia normativa de acuerdos: [registro maestro](../ARP-CRUD-decisiones-y-hoja-de-ruta.md), A04–A09.
No acredita implementación ni conformidad PHP, Java o .NET.

La revisión correctiva sobre `7c81281` considera adecuados los tres contratos candidatos con los ajustes de
opcionalidad, exclusión física y propagación de errores recogidos aquí. No cierra P01/D01 en sus alcances restantes.

## Detalles de P01/D01 y pendientes de revisión

1. **Envolturas versionadas.** Los esquemas candidatos son
   [databases](../../schemas/config/v1/databases.schema.json),
   [physical-bindings](../../schemas/config/v1/physical-bindings.schema.json) y
   [metadata-discovery](../../schemas/config/v1/metadata-discovery.schema.json).
   Se propone `apiVersion` también en configuración, `databases` como mapa de conexiones y `bindings`
   como mapa por referencia física abstracta. `physical-bindings.yaml` es opcional: ausencia equivale a mapa vacío;
   un archivo presente inválido falla. `databases.yaml` es obligatorio. `config/metadata-discovery.yaml` es
   opcional: su ausencia equivale a `roots: [metadata]`; un archivo presente inválido produce error.
   No se cambian las gramáticas lógica ni de proyección: su opcionalidad corresponde a META-003.
2. **Configuración externa.** Cada conexión declara `driver` y puede declarar `settingsRef`, clave opaca de un
   registro confiable del backend que aporta factoría, credenciales y opciones del proveedor. Si se omite
   `settingsRef`, la referencia al registro es el identificador de la conexión; una referencia explícita prevalece.
   ARP no interpola `${...}`, no interpreta
   la clave como ruta/URL ni admite credenciales en este contrato. El registro y su resolución no se implementan
   aquí; una clave o proveedor ausente debe causar error de configuración al integrar el runtime.
   Las claves deben ser referencias sin secretos; el esquema no puede detectar un secreto escrito dentro de una cadena.
   `database` y `schema` son defaults opcionales; su ausencia conserva el default de la conexión del proveedor,
   sin inventar `public`, `dbo` ni otro nombre. Un registro externo no puede contradecir defaults explícitos:
   la integración debe aplicarlos o fallar. No se versiona configuración externa real.
3. **Vinculación parcial.** `connection`, `table`, `database` y `schema` son overrides independientes no vacíos.
   La conexión se selecciona antes de obtener defaults. No hay `null` para borrar un default; ese caso queda fuera
   del CRUD mínimo. Todas las conexiones declaradas en bindings se validan, incluso en entradas sin uso.
   Una vinculación sin consumidor se permite: puede apuntar a un recurso cuya observación aún no se ha generado.
   La referencia física no exige un documento físico de autoría; la observación se obtiene después por el proveedor.
   La resolución produce componentes separados, nunca SQL concatenado: el adaptador debe citar identificadores.
4. **Raíces explícitas.** Se propone `config/metadata-discovery.yaml` con `roots`, rutas relativas al directorio
   de aplicación fijado por el servidor, sin segmentos `..` ni rutas absolutas. Se exploran recursivamente solo
   `.yaml`, `.yml` y `.json` (minúsculas); otros archivos se ignoran. No se infieren raíces de módulos ni de peticiones.
   Raíces ausentes, ilegibles o que no sean directorios fallan. Raíces solapadas cuentan cada archivo una sola vez.
   Cualquier error de acceso al enumerar directorios, consultar entradas o leer fuentes rechaza la carga completa;
   nunca se acepta un catálogo parcial omitiendo subdirectorios inaccesibles. Lo mismo rige al leer la configuración:
   solo la ausencia del archivo opcional activa el valor predeterminado; un error de acceso se propaga.
   Se rechazan todos los enlaces simbólicos en raíces, sus componentes internos y entradas descubiertas,
   incluidos enlaces rotos o a archivos de otra extensión. El directorio base de aplicación es confiable y canónico.
   El oráculo presupone un árbol estable durante la lectura; un runtime debe garantizar esa condición al arrancar.
5. **Catálogo de arranque atómico.** Primero validar con el perfil de entrada existente y los esquemas actuales,
   después indexar por `(apiVersion, id)` y resolver referencias tipadas. El diccionario aporta los IDs de sus
   elementos, sin ID artificial de documento. El mismo ID en tipos diferentes se admite. Duplicados dentro del
   mismo tipo, formatos desconocidos, referencias ausentes y ciclos de proyecciones rechazan todo el candidato.
   Una nueva carga explícita fallida no debe sustituir un catálogo válido previo. Sin catálogo previo no se arranca.
   No hay recarga dinámica en esta tarea. Los módulos agrupan archivos; no cambian identidades, prioridades ni
   visibilidad. Se admiten referencias entre módulos y al diccionario común con las mismas reglas.
   Indexar una proyección no crea ningún registro de publicación. La caché física generada queda fuera de las
   raíces de autoría; no se altera su clave ni se interpreta un fixture como observación vigente.
   `arp.physical/v1` se rechaza dentro del descubrimiento de autoría: las observaciones físicas proceden
   exclusivamente del proveedor y su almacenamiento generado.

## Evidencia y límites

[Configuración mínima](../../examples/demo/config/databases.yaml),
[vinculación explícita](../../examples/demo/config/physical-bindings.yaml) y
[raíces](../../examples/demo/config/metadata-discovery.yaml) acompañan los metadatos de demo existentes.
[Fixtures de resolución](../../fixtures/config/v1/resolution.json) y
[pruebas](../../tests/test_connection_discovery_draft.py) reutilizan JSON Schema, el perfil de entrada y unittest.
El [oráculo estático](../../tools/check_connection_discovery_draft.py) comprueba forma, conexiones y el grafo de
identidades; no sustituye las validaciones de campos, restricciones y reducción de proyecciones del resolutor
existente. Tampoco conecta a bases, resuelve secretos, publica destinos ni genera tablas.

Incompatibilidad deliberada pendiente de revisión: el boceto P01 sin `apiVersion`, con bindings sin envoltura y
credenciales `${...}` no valida con estos candidatos. No se ofrece traducción ni búsqueda alternativa silenciosa.
Los esquemas existentes conservan sus IDs y gramáticas. D01 continúa abierto para evolución posterior;
P01 continúa como propuesta hasta aprobar esta sintaxis y comprobarla en un runtime.