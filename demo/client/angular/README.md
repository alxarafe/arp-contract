[Español](README_es.md)

# Shared Angular demonstration client

Private local client in `arp-contract/demo/client/angular/`. The [inventory](INVENTORY.md) identifies inspected
revisions. This demonstration does not certify runtime conformance or define a normative ARP transport.
Historical regression evidence: [CAP-BASE-001A](CAP-BASE-001A.md).

## Available features

- .NET, Java and PHP selectors retain independent instance URLs for the current session.
- Spanish and English, initially Spanish, with immediate switching. Only the language preference is stored.
- Five packaged AUR themes: default, alternative, cyberpunk, vintage and high-contrast. `provideAur`, `ThemeService`
  and `ThemeShellOutlet` reuse AUR's existing theme system.
- Browsing and downloading original dictionary, entity, projection, CRUD and service fixtures. Build assets preserve
  original bytes and exact numeric data; fixture expectations remain separate from observed runtime results.
- One dictionary component negotiates `dictionary.list`, `dictionary.describe` and `dictionary.validate` with all
  three recognized runtimes. Configuring a URL never connects automatically or grants missing capabilities.
- Generic PHP/MariaDB CRUD uses authorized target selection, `ListGrid`, `FormComposition` and `DocumentSession`.
  The `/2` profile, startup, persistence guarantees and limits are described in [CRUD-PHP.md](CRUD-PHP.md).

## Languages

The header selects Spanish (`es`) or English (`en`). A valid `arp-demo.language` preference in `localStorage`
overrides the Spanish default. Blocked storage still permits session-local selection. URLs and working data
are not persisted. Switching retains runtime, URLs, theme, fixture content and input drafts, and updates
`html.lang`, the document title and AUR's language/locale services.

`src/i18n/en.ts` is the complete typed reference catalogue; add English keys first, then Spanish translations in
`src/i18n/es.ts`. Missing Spanish text falls back to English; missing reference text displays `[i18n:key]`, with
one development warning per key. English never falls back to Spanish. Business identifiers, server labels,
diagnostic codes and original fixture bytes remain unchanged. No translation dependency is added.

## Docker setup

Requires Bash, Git and Docker Engine. No host Node.js, npm, Angular CLI, PHP or MariaDB installation is needed.
The first build downloads digest-pinned images and lockfile dependencies.

Use a clean AUR checkout at `61c02f85b083c1bd4f13641a48d147957ef71639`, normally the sibling
`angular-ui-runtime` directory. Set `ARP_UI_RUNTIME_PATH` to an alternative absolute path.
For CRUD use clean PHP `f740954e173d1e313f7baa03abb05649906df194`, selected through `ARP_PHP_PATH`.

The same client generates AUR lists and forms for `demo.items` and `demo.customers` from metadata.
The Docker integration checks all five customer operations, the 100-character limit, target isolation
and preservation of all 30 original items and 3 original customers.

From this directory:

```sh
./bin/run build
./bin/run start
```

Open `http://127.0.0.1:4173`; Ctrl+C stops the temporary server. Only loopback is published.
The build uses the current contract working tree and labels its revision accordingly.
Core, five themes and the public `@alxarafe/aur` facade are built as seven private APF archives in Docker.
Only those archives are installed into a temporary consumer; existing dependency versions, origins, integrities
and lockfile must remain unchanged. There are no aliases to AUR source files or builds in reference repositories.
Sources are read-only mounts; generated packages, site and evidence go to Git-ignored `artifacts/`.
No releases, tags or packages are published.

## Instance configuration

URLs initially remain empty. Edit `config/instances.json`, preserving `dotnet`, `java` and `php`, then rebuild,
or enter URLs during the session. Only absolute HTTP(S) URLs without credentials are allowed. Never put secrets
in configuration. Repository existence and library tests do not establish that a service is running.

Dictionary hosts use their own `./demo/run build`, `start` and `stop`: default loopback ports are .NET 5100,
Java 5200 and PHP 5300. Configure `ARP_CONTRACT_PATH` and the exact Angular `ARP_DEMO_ORIGIN`; optionally use
`ARP_DEMO_PORT` and `ARP_DEMO_CONTAINER`. See [MULTIRUNTIME-HOSTS.md](MULTIRUNTIME-HOSTS.md) and each runtime's
`demo/README.md`. CRUD uses the separate PHP launcher documented in [CRUD-PHP.md](CRUD-PHP.md).

## Verification

```sh
./bin/run check
python3 ./bin/integration-crud
```

`check` builds APF packages and the strict Angular application, runs consumer unit tests and Chromium tests at
1440×1000 and 390×844 without a live backend. The CRUD integration adds disposable PHP/MariaDB, actual writes,
conflicts and response-loss tests, GET readback, both languages and all five themes,
preserving all 30 items and 3 customers.
Reports and theme/language screenshots are under `artifacts/`; screenshots do not replace accessibility review.
Packaging checks belong to AUR and do not certify ARP.

The independent `./bin/integration-multiruntime` uses temporary clean copies of all three dictionary hosts.
`./bin/integration-dotnet` remains its compatibility alias. Partial-negotiation mock cases are boundary evidence,
not proof of backend capabilities. Root contract checks remain independent of this frontend.

## Limits

The server retains validation and business authority. The client never automatically retries uncertain mutations
or forces conflict overwrites. CRUD supports the current INTEGER/STRING/TEXT profile and a minimal generated layout;
other types, advanced layouts, DDL, multibase, workflows and roles remain outside this integration.
Other capability cards preserve their existing pending status. General transport evolution and further runtime
adoption remain separate work; see the [master decisions](../../../docs/ARP-CRUD-decisiones-y-hoja-de-ruta.md).