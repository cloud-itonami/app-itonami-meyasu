export const REPO_FULL_NAME = "cloud-itonami/app-itonami-meyasu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-meyasu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.meyasupricespreadsynthesis" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMeyasu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Meyasu Price-Spread & Supply-Resilience Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for fusing aggregate Kakaku price observations with Mitooshi forecast bands into buyer-transparency cards, with cohort membership tracking and full audit provenance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "meyasuPriceSpreadSynthesisToRepositoryAnchor",
    "fromObject": "KakakuObservation",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "meyasuPriceSpreadSynthesisToCanonicalParent",
    "fromObject": "KakakuObservation",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/meyasu-price-spread-synthesis-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KakakuObservation": "observationId",
  "MitooshiForecastBand": "bandId",
  "BuyerTransparencyCard": "cardId",
  "SynthesisPipelineRun": "runId",
  "CohortMembership": "membershipId",
  "AuditLogEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-synthesis-run": {
    "objectType": "SynthesisPipelineRun",
    "primaryKey": "runId"
  },
  "complete-synthesis-run": {
    "objectType": "SynthesisPipelineRun",
    "primaryKey": "runId"
  },
  "fuse-observation-into-card": {
    "objectType": "BuyerTransparencyCard",
    "primaryKey": "cardId"
  },
  "publish-transparency-card": {
    "objectType": "BuyerTransparencyCard",
    "primaryKey": "cardId"
  },
  "record-audit-entry": {
    "objectType": "AuditLogEntry",
    "primaryKey": "entryId"
  },
  "register-cohort-membership": {
    "objectType": "CohortMembership",
    "primaryKey": "membershipId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
