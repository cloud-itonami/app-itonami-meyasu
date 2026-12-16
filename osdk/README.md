<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-meyasu — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-meyasu-v1`
- **Display Name**: Meyasu Price-Spread & Supply-Resilience Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `meyasuPriceSpreadSynthesisToRepositoryAnchor` -> `gov.RepositoryAnchor`, `meyasuPriceSpreadSynthesisToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KakakuObservation` (PK: `observationId`) — A single aggregate price observation sourced from the Kakaku.com feed, representing observed market pricing for a product category.
- `MitooshiForecastBand` (PK: `bandId`) — A supply-resilience forecast band from the Mitooshi system, providing directional uncertainty ranges rather than point predictions.
- `BuyerTransparencyCard` (PK: `cardId`) — A published synthesis artifact that presents fused price-spread and supply-resilience information to buyers without emitting trade recommendations.
- `SynthesisPipelineRun` (PK: `runId`) — A tracked execution of the synthesis pipeline that fuses Kakaku observations with Mitooshi forecast bands into transparency cards.
- `CohortMembership` (PK: `membershipId`) — A registration record linking a participant to a synthesis cohort for cross-repository data sharing between Kakaku and Mitooshi sources.
- `AuditLogEntry` (PK: `entryId`) — An immutable audit record capturing governance actions, data lineage, and provenance for transparency and compliance.
