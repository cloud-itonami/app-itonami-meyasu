export const REPO_FULL_NAME = "cloud-itonami/app-itonami-meyasu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-meyasu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.meyasupricespreadsynthesis" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMeyasu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Meyasu Price-Spread & Supply-Resilience Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for synthesizing aggregate Kakaku price observations with Mitooshi forecast bands into buyer-transparency cards, enforcing that no trade recommendation or point forecast is ever emitte" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "fuse-observation-into-card": {
    "objectType": "BuyerTransparencyCard",
    "primaryKey": "cardId"
  },
  "publish-transparency-card": {
    "objectType": "BuyerTransparencyCard",
    "primaryKey": "cardId"
  },
  "initiate-synthesis-run": {
    "objectType": "SynthesisPipelineRun",
    "primaryKey": "runId"
  },
  "complete-synthesis-run": {
    "objectType": "SynthesisPipelineRun",
    "primaryKey": "runId"
  },
  "register-cohort-membership": {
    "objectType": "CohortMembership",
    "primaryKey": "membershipId"
  },
  "record-audit-entry": {
    "objectType": "AuditLogEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
