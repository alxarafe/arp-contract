# ARP-META-006A — Publicación declarativa mínima

Estado: contrato candidato no publicado. Referencia: A14/A15, P02/D04 del
[documento maestro](../ARP-CRUD-decisiones-y-hoja-de-ruta.md).

El archivo de aplicación `config/publications.yaml` usa `apiVersion: arp.publications/v1`.
El [esquema](../../schemas/config/v1/publications.schema.json) exige `publications`, un mapa
indexado por identificador público del destino, con la misma gramática cualificada de las proyecciones.
No se permiten propiedades adicionales. `{}` en una entrada es válido; null no lo es.

- `projection` es opcional: por defecto usa el identificador público del destino. La referencia debe existir.
- `operations` es opcional: por defecto hereda las operaciones declaradas por la proyección ya resuelta,
  incluidos los valores predeterminados y la herencia de META-003A.
- Una lista explícita solo puede ser subconjunto de las operaciones declaradas, sin duplicados.
  `[]` significa ninguna operación; no se interpreta como ausencia.
- Los campos y su orden proceden de la proyección. No se repiten ni amplían en publicaciones.
- Archivo ausente significa ningún destino publicado declarativamente. Un archivo vacío o null es inválido.
  Un mapa `publications: {}` es válido y no publica destinos.
- Se rechazan identificadores o referencias inválidos, referencias inexistentes, claves duplicadas
  (antes de construir el mapa), propiedades u operaciones desconocidas, null y ampliaciones.
  Varios destinos distintos pueden referirse a una misma proyección.

El [ejemplo mínimo](../../examples/minimal-crud/config/publications.yaml) muestra identidad por defecto,
un alias de lectura y un destino sin operaciones. Usa las proyecciones de `examples/minimal-crud`.
El esquema comprueba la estructura; las referencias y el subconjunto requieren comprobación semántica.

Descubrir no implica publicar. Publicar no implica habilitar ni autorizar. El conjunto efectivo sigue siendo
la intersección de declaración, publicación, habilitación técnica y autorización actual de aplicación.
Se mantiene denegación por defecto y aplicación de las políticas existentes en cada petición y sobre
filas, campos y diagnósticos. La publicación no concede permisos ni sustituye un ejecutor confiable.
El frontend no selecciona referencias internas arbitrariamente. Estos fixtures no prueban autorización nativa.

Se reutiliza `tools/check_metadata_draft.py`, su cargador YAML estricto y la resolución existente de
proyecciones. Los [fixtures](../../fixtures/metadata/v1/publications.json) incluyen aceptación, rechazo
estructural, referencias, reducción de operaciones y fuentes YAML con claves duplicadas.
El oráculo solo materializa declaraciones; no crea servicios, políticas ni capacidades de runtime.

Quedan fuera publicación automática, RBAC, autenticación, usuarios, DSL de permisos, capacidades avanzadas
por fila, cambios HTTP e implementación PHP. D04 permanece pendiente salvo esta sintaxis mínima de publicación.

Verificación en Docker/Python 3.13.5: 15 pruebas focalizadas de metadatos; verificador con 10 escenarios
anteriores, 27 de CRUD mínimo y 27 de publicación. Verificador documental: 386 referencias locales y
25 documentos históricos íntegros. `git diff --check` correcto. Sin ejecución de runtimes ni acceso a bases.