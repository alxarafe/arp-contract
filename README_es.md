[English version](README.md)

# Alxarafe Resource Platform — Contratos

[![Contract checks](https://github.com/alxarafe/arp-contract/actions/workflows/contract-checks.yml/badge.svg?branch=main)](https://github.com/alxarafe/arp-contract/actions/workflows/contract-checks.yml)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

**arp-contract** define el comportamiento observable de Alxarafe Resource Platform (ARP), independiente del lenguaje.
Contiene especificaciones, esquemas, ejemplos, fixtures de conformidad y verificadores locales, no un ERP ni un motor.
Las implementaciones independientes PHP, Java y .NET adoptan los contratos por separado. Las aplicaciones conservan
la responsabilidad sobre las reglas de negocio, autorización y decisiones de persistencia.

## Qué puedes explorar

- Diccionarios escalares portables y semántica exacta de enteros.
- Metadatos físicos y lógicos, proyecciones, lectura y escritura de recursos.
- Perfiles candidatos de módulos, menús, servicios y API CRUD genérica.
- Una demostración Angular independiente que consume metadatos mediante AUR.

Son áreas del repositorio, no una afirmación de publicación o soporte uniforme de los motores. Consulta el
[índice documental (English)](docs/README.md) para conocer estados y precedencias, y el
[inventario de versiones (English)](releases/README.md). El inventario preparado de v0.1.0 no acredita su publicación;
consulta las etiquetas Git anotadas.

## Inicio rápido

Requiere Git y Docker Engine para este ejemplo aislado de verificación local (la primera ejecución descarga la
imagen y las dependencias Python). Esta comprobación no necesita base de datos ni motor ARP.

```bash
git clone https://github.com/alxarafe/arp-contract.git
cd arp-contract
docker run --rm -v "$PWD:/repo:ro" -w /repo python:3.12-slim \
     sh -c 'pip install -r tools/requirements.txt && PYTHONDONTWRITEBYTECODE=1 python tools/check_api_draft.py'
```

El verificador API comprueba fixtures finitos del candidato, no un backend real. Un ejemplo mínimo es el
[catálogo de destinos](examples/api/v1/targets.json), que describe un destino público:

```json
{"apiVersion":"arp.targets/v1","targets":[{"target":"demo.items","label":"Artículos"}]}
```

Consulta el [esquema del catálogo](schemas/api/v1/targets.schema.json) y la
[especificación candidata de API](docs/features/arp-api-001-002a.md).
Para la demostración real, sigue su [configuración Docker (English)](demo/client/angular/README.md), incluidos los
repositorios hermanos fijados a revisiones concretas.

## Documentación y contribución

- [Guía de inicio](docs/public/es/getting-started/getting-started.md)
- [Documentación pública (English)](docs/public/README.md)
- [Documentación técnica y contractual (English)](docs/README.md)
- [Versionado](docs/versioning.md), [publicación](docs/release-process.md) y [changelog (English)](CHANGELOG.md)
- [Guía de contribución (English)](CONTRIBUTING.md)
- [Normas del repositorio](AGENTS.md) y [entrada para IA (English)](llms.txt)

Revisa conjuntamente los cambios de especificación, esquemas y fixtures. No confundas propuestas o evidencias históricas
con conformidad actual de los motores. Consulta la [licencia (English)](LICENSE).