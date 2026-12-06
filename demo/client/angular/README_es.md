[English](README.md)

# Cliente Angular común de demostración

Cliente local y privado en `arp-contract/demo/client/angular/`. El [inventario](INVENTORY.md) identifica las
revisiones inspeccionadas. Esta demo no certifica conformidad de runtime ni define un transporte normativo ARP.
Evidencia histórica de regresión: [CAP-BASE-001A](CAP-BASE-001A.md).

## Funcionalidades disponibles

- Los selectores .NET, Java y PHP conservan URLs independientes durante la sesión.
- Español e inglés, con español inicial y cambio inmediato. Solo se almacena la preferencia de idioma.
- Cinco temas AUR empaquetados: default, alternative, cyberpunk, vintage y high-contrast. `provideAur`, `ThemeService`
  y `ThemeShellOutlet` reutilizan el sistema existente de temas AUR.
- Exploración y descarga de fixtures originales de diccionario, entidades, proyecciones, CRUD y servicios.
  Los assets conservan bytes y números exactos; las expectativas se separan de los resultados observados del runtime.
- Un componente de diccionario negocia `dictionary.list`, `dictionary.describe` y `dictionary.validate` con los
  tres runtimes reconocidos. Configurar una URL nunca conecta automáticamente ni concede capacidades ausentes.
- El CRUD genérico PHP/MariaDB utiliza selección autorizada de destino, `ListGrid`, `FormComposition` y
  `DocumentSession`. El perfil `/2`, arranque, garantías y límites se documentan en [CRUD-PHP.md](CRUD-PHP.md).

## Idiomas

La cabecera selecciona español (`es`) o inglés (`en`). Una preferencia válida `arp-demo.language` en `localStorage`
sustituye el español inicial. Si se bloquea el almacenamiento, se puede cambiar durante la sesión. No se persisten
URLs ni datos de trabajo. El cambio conserva runtime, URLs, tema, contenido de fixtures y borradores, y actualiza
`html.lang`, título del documento y los servicios de idioma/localización de AUR.

`src/i18n/en.ts` es el catálogo completo de referencia tipada; añadir primero las claves inglesas y después sus
traducciones en `src/i18n/es.ts`. Si falta español se usa inglés; sin texto de referencia aparece `[i18n:clave]`,
con un aviso de desarrollo por clave. Inglés nunca usa español como respaldo. No cambian identificadores de negocio,
etiquetas del servidor, códigos de diagnóstico ni bytes originales de fixtures. No se añade dependencia de traducción.

## Arranque Docker

Requiere Bash, Git y Docker Engine. No necesita Node.js, npm, Angular CLI, PHP ni MariaDB instalados en el host.
El primer build descarga imágenes fijadas por digest y dependencias de lockfile.

Usar un checkout limpio AUR en `61c02f85b083c1bd4f13641a48d147957ef71639`, normalmente el directorio hermano
`angular-ui-runtime`. Para otra ruta absoluta, configurar `ARP_UI_RUNTIME_PATH`.
Para CRUD usar PHP limpio `f740954e173d1e313f7baa03abb05649906df194`, seleccionado mediante `ARP_PHP_PATH`.

El mismo cliente genera listados y formularios AUR para `demo.items` y `demo.customers` desde metadatos.
La integración Docker comprueba las cinco operaciones de customers, el límite de 100 caracteres, el aislamiento
entre destinos y la conservación de los 30 items y los 3 customers originales.

Desde este directorio:

```sh
./bin/run build
./bin/run start
```

Abrir `http://127.0.0.1:4173`; Ctrl+C detiene el servidor temporal. Solo se publica loopback.
El build utiliza el árbol de trabajo actual del contrato y etiqueta su revisión como tal.
Core, cinco temas y fachada pública `@alxarafe/aur` se construyen como siete archivos APF privados en Docker.
Solo se instalan esos archivos en un consumidor temporal; no deben cambiar versiones, orígenes, integridades ni
lockfile de dependencias previas. No hay alias a fuentes AUR ni builds dentro de los repositorios de referencia.
Las fuentes se montan en solo lectura; paquetes, sitio y evidencia generados quedan en `artifacts/`, ignorado por Git.
No se publican releases, etiquetas ni paquetes.

## Configuración de instancias

Las URLs empiezan vacías. Editar `config/instances.json`, conservar `dotnet`, `java` y `php` y reconstruir, o introducir
las URLs durante la sesión. Solo se admiten URLs absolutas HTTP(S) sin credenciales. No introducir secretos en la
configuración. La existencia de un repositorio o sus pruebas de biblioteca no demuestra un servicio en ejecución.

Los hosts de diccionario usan sus propios `./demo/run build`, `start` y `stop`: puertos loopback por defecto
.NET 5100, Java 5200 y PHP 5300. Configurar `ARP_CONTRACT_PATH` y el `ARP_DEMO_ORIGIN` exacto de Angular; opcionalmente
`ARP_DEMO_PORT` y `ARP_DEMO_CONTAINER`. Véanse [MULTIRUNTIME-HOSTS.md](MULTIRUNTIME-HOSTS.md) y el `demo/README.md`
de cada runtime. CRUD utiliza el lanzador PHP separado descrito en [CRUD-PHP.md](CRUD-PHP.md).

## Verificación

```sh
./bin/run check
python3 ./bin/integration-crud
```

`check` construye paquetes APF y Angular estricto, ejecuta unitarias del consumidor y pruebas Chromium a
1440×1000 y 390×844 sin backend real. La integración CRUD añade PHP/MariaDB efímeros, escrituras reales,
conflictos y pérdida de respuesta, recuperación GET, ambos idiomas y cinco temas,
preservando los 30 items y los 3 customers originales.
Informes y capturas por tema/idioma quedan en `artifacts/`; las capturas no sustituyen revisión de accesibilidad.
Las comprobaciones de empaquetado pertenecen a AUR y no certifican ARP.

El procedimiento independiente `./bin/integration-multiruntime` utiliza copias temporales limpias de los tres hosts
de diccionario. `./bin/integration-dotnet` conserva su alias de compatibilidad. Los mocks de negociación parcial
son evidencia de frontera, no de capacidades del backend. Los checks contractuales de raíz siguen independientes.

## Límites

El servidor conserva la autoridad de validación y negocio. El cliente no reintenta automáticamente mutaciones
inciertas ni fuerza sobrescrituras ante conflictos. CRUD admite el perfil INTEGER/STRING/TEXT actual y un layout
generado elemental; otros tipos, layouts avanzados, DDL, multibase, workflows y roles quedan fuera de la integración.
Las demás tarjetas conservan sus pendientes. La evolución general del transporte y adopción por otros runtimes
son trabajos separados; véase el [registro maestro](../../../docs/ARP-CRUD-decisiones-y-hoja-de-ruta.md).