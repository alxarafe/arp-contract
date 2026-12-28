# Primeros pasos con los contratos ARP

[English](../../en/getting-started/getting-started.md) · [Documentación pública (English)](../../README.md)

Los contratos ARP describen el comportamiento observable con independencia del lenguaje de implementación.
Este repositorio contiene especificaciones, esquemas, ejemplos y fixtures finitos de verificación. No instala
un motor ni un ERP.

## Requisitos e instalación

Instala Git y Docker Engine. La primera ejecución requiere conexión para descargar la imagen y las dependencias Python.
El verificador API local no necesita base de datos ni instalaciones de PHP, Java, .NET o Angular.

```bash
git clone https://github.com/alxarafe/arp-contract.git
cd arp-contract
docker run --rm -v "$PWD:/repo:ro" -w /repo python:3.12-slim \
    sh -ec 'pip install -r tools/requirements.txt && PYTHONDONTWRITEBYTECODE=1 python tools/check_api_draft.py'
```

La copia se monta en modo de solo lectura. El verificador informa de `PASS` y del número de vectores de metadatos API
si finaliza correctamente. Comprueba documentos finitos del candidato, no un servicio HTTP en ejecución.
Para el verificador histórico independiente descrito en las [normas del repositorio](../../../../AGENTS.md),
utiliza la imagen completa de Python con Git.

## Leer un ejemplo mínimo

El [catálogo de destinos](../../../../examples/api/v1/targets.json) existente contiene:

```json
{"apiVersion":"arp.targets/v1","targets":[{"target":"demo.items","label":"Artículos"}]}
```

El identificador de formato selecciona la generación del documento. El destino identifica un recurso público y la
etiqueta es su texto de presentación. Este ejemplo no concede permiso para invocar el recurso. La aplicación decide
su exposición.

Compara el catálogo con su [esquema](../../../../schemas/api/v1/targets.schema.json) y el
[ejemplo de metadatos](../../../../examples/api/v1/metadata.json) asociado. Este último describe las operaciones
ofrecidas, los campos, la identidad y la paginación. La [especificación candidata de API](../../../features/arp-api-001-002a.md)
explica las condiciones semánticas que un esquema por sí solo no puede establecer.

## Siguientes pasos

Consulta la [guía de referencia contractual (English)](../../en/reference/contracts.md) antes de implementar
un consumidor o motor. Para un ejemplo en ejecución, utiliza la
[demostración Angular](../../../../demo/client/angular/README_es.md) y sus dependencias fijadas.
La demostración aporta evidencia de su propio alcance, no de todas las implementaciones.
Consulta el [inventario de versiones (English)](../../../../releases/README.md) y las etiquetas anotadas antes de
seleccionar una versión publicada.