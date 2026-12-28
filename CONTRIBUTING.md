# Contributing to arp-contract

Read [AGENTS.md](AGENTS.md) and the [documentation index](docs/README.md) before making changes.
This repository specifies language-neutral behavior; runtime implementations are maintained separately.

## Proposing changes

- Identify the affected specification, its status and the observable behavior being changed.
- Review related schemas, examples, fixtures and verifier expectations together.
- Distinguish editorial corrections from normative changes and document compatibility implications.
- Preserve historical documents and their recorded hashes. Do not treat proposals as approved contracts.
- Follow the [versioning policy](docs/versioning.md) and [release process](docs/release-process.md).
- Keep the English and Spanish introductory documentation synchronized as required by AGENTS.md.

## Verification

Use a full Git checkout (not a source archive or shallow clone) for historical verification.
The following isolated command requires Docker and network access to install the pinned verifier dependencies.
It mounts the checkout read-only and runs the regression suite and all standalone verifiers.

```bash
docker run --rm -v "$PWD:/repo:ro" -w /repo python:3.12 \
    sh -ec '
        pip install -r tools/requirements.txt
        export PYTHONDONTWRITEBYTECODE=1
        git config --global --add safe.directory /repo
        python -m unittest discover -s tests
        for verifier in tools/check_*.py; do
            python "$verifier"
        done
    '
```

The Git trust setting is confined to the disposable container. Run the command from the repository root.
See the [quality index](docs/qa/README.md) and [contract CI workflow](.github/workflows/contract-checks.yml).
Passing offline checks does not establish conformance of an independent runtime.

## Review and publication

Keep changes focused, review the diff and run `git diff --check`. Describe the scope, evidence, limitations and
compatibility implications in the pull request. Do not publish a tag or release as part of an editorial change.