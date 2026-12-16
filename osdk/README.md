<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kotoba-pages-poc — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kotoba-pages-poc-v1`
- **Display Name**: Kotoba Pages Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobaPagesPocToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobaPagesPocToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 0 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KotobaPage` (PK: `entityId`) — A published Kotoba S-form HTML page artifact tracked through the publication lifecycle.
- `KotobaTemplate` (PK: `entityId`) — An S-form template definition used to generate Kotoba pages within a wave.
- `KotobaWave` (PK: `entityId`) — A release wave grouping Kotoba templates and pages for coordinated publication.
- `IpfsArtifact` (PK: `entityId`) — An immutable content-addressed artifact pinned to the IPFS network.
- `KotobaPublication` (PK: `entityId`) — A record of a single publication attempt linking a Kotoba page to an IPFS artifact.
- `KotobaRepository` (PK: `entityId`) — The top-level repository entity governing all Kotoba pages, templates, and waves.
