import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-meyasu under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKakakuObservation = defineObject({
  apiName: "KakakuObservation",
  displayName: "Kakaku Price Observation",
  pluralDisplayName: "Kakaku Price Observations",
  description: "A single aggregate price observation sourced from the Kakaku dataset, representing a point-in-time listing price for a product category.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    productCategory: str(),
    observedPrice: dbl(),
    observationTimestamp: ts(),
    sourceRegion: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMitooshiForecastBand = defineObject({
  apiName: "MitooshiForecastBand",
  displayName: "Mitooshi Forecast Band",
  pluralDisplayName: "Mitooshi Forecast Bands",
  description: "A directional forecast band from the Mitooshi dataset, expressing uncertainty ranges rather than point predictions.",
  primaryKeyPropertyApiName: "bandId",
  titlePropertyApiName: "bandId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bandId: str(),
    forecastHorizon: str(),
    lowerBound: dbl(),
    upperBound: dbl(),
    confidenceLevel: dbl(),
    bandTimestamp: ts(),
    observationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuyerTransparencyCard = defineObject({
  apiName: "BuyerTransparencyCard",
  displayName: "Buyer Transparency Card",
  pluralDisplayName: "Buyer Transparency Cards",
  description: "A synthesized card fusing Kakaku observations with Mitooshi forecast bands to present price-spread and supply-resilience context to buyers without emitting trade recommendations.",
  primaryKeyPropertyApiName: "cardId",
  titlePropertyApiName: "cardId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cardId: str(),
    spreadRatio: dbl(),
    resilienceScore: dbl(),
    generatedAt: ts(),
    cardVersion: int(),
    isPublished: bool(),
    bandId: str(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSynthesisPipelineRun = defineObject({
  apiName: "SynthesisPipelineRun",
  displayName: "Synthesis Pipeline Run",
  pluralDisplayName: "Synthesis Pipeline Runs",
  description: "A single execution of the Meyasu synthesis pipeline, tracking inputs, outputs, and audit state for a deterministic run.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    seedSnapshotId: str(),
    startedAt: ts(),
    completedAt: ts(),
    status: str(),
    observationCount: int(),
    membershipId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCohortMembership = defineObject({
  apiName: "CohortMembership",
  displayName: "Cohort Membership",
  pluralDisplayName: "Cohort Memberships",
  description: "A membership record linking a buyer cohort to the synthesis pipeline, used in cross-repository integration testing between Kakaku and Mitooshi sources.",
  primaryKeyPropertyApiName: "membershipId",
  titlePropertyApiName: "membershipId",
  implementsInterfaces: interfaceMapping,
  properties: {
    membershipId: str(),
    cohortLabel: str(),
    joinedAt: ts(),
    isActive: bool(),
    memberCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLogEntry = defineObject({
  apiName: "AuditLogEntry",
  displayName: "Audit Log Entry",
  pluralDisplayName: "Audit Log Entrys",
  description: "An immutable audit record capturing a governance-relevant event in the Meyasu synthesis lifecycle.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    occurredAt: ts(),
    actorId: str(),
    payloadHash: str(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkObservationFeedsBand = defineLink({
  apiName: "observationFeedsBand",
  one: {
    object: objKakakuObservation,
    metadata: {
      apiName: "feedingBands",
      displayName: "feedingBands",
      pluralDisplayName: "feedingBands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMitooshiForecastBand,
    metadata: {
      apiName: "sourceObservations",
      displayName: "sourceObservations",
      pluralDisplayName: "sourceObservations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkBandInformsCard = defineLink({
  apiName: "bandInformsCard",
  one: {
    object: objMitooshiForecastBand,
    metadata: {
      apiName: "informedCards",
      displayName: "informedCards",
      pluralDisplayName: "informedCards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuyerTransparencyCard,
    metadata: {
      apiName: "sourceBand",
      displayName: "sourceBand",
      pluralDisplayName: "sourceBand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bandId",
});

export const linkCardProducedByRun = defineLink({
  apiName: "cardProducedByRun",
  one: {
    object: objSynthesisPipelineRun,
    metadata: {
      apiName: "producedCards",
      displayName: "producedCards",
      pluralDisplayName: "producedCards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuyerTransparencyCard,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunAuditedByEntry = defineLink({
  apiName: "runAuditedByEntry",
  one: {
    object: objSynthesisPipelineRun,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLogEntry,
    metadata: {
      apiName: "auditedRun",
      displayName: "auditedRun",
      pluralDisplayName: "auditedRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkCohortScopedToRun = defineLink({
  apiName: "cohortScopedToRun",
  one: {
    object: objCohortMembership,
    metadata: {
      apiName: "scopedRuns",
      displayName: "scopedRuns",
      pluralDisplayName: "scopedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSynthesisPipelineRun,
    metadata: {
      apiName: "memberCohort",
      displayName: "memberCohort",
      pluralDisplayName: "memberCohort",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "membershipId",
});

export const actionFuseObservationIntoCard = defineCreateObjectAction({
  objectType: objBuyerTransparencyCard,
  apiName: "fuse-observation-into-card",
  displayName: "Fuse Observation into Card",
  description: "Synthesizes a new buyer-transparency card by fusing a Kakaku observation with its associated Mitooshi forecast band, computing spread ratio and resilience score.",
  status: "active",
  parameterConfiguration: {
    cardId: reqStr(),
    spreadRatio: reqDbl(),
    resilienceScore: reqDbl(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishTransparencyCard = defineCreateObjectAction({
  objectType: objBuyerTransparencyCard,
  apiName: "publish-transparency-card",
  displayName: "Publish Transparency Card",
  description: "Marks a buyer-transparency card as published, making it available in the wire/viz output artifacts.",
  status: "active",
  parameterConfiguration: {
    cardId: reqStr(),
    spreadRatio: reqDbl(),
    resilienceScore: reqDbl(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateSynthesisRun = defineCreateObjectAction({
  objectType: objSynthesisPipelineRun,
  apiName: "initiate-synthesis-run",
  displayName: "Initiate Synthesis Run",
  description: "Creates a new synthesis pipeline run from a deterministic seed snapshot, setting status to 'pending'.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    seedSnapshotId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteSynthesisRun = defineCreateObjectAction({
  objectType: objSynthesisPipelineRun,
  apiName: "complete-synthesis-run",
  displayName: "Complete Synthesis Run",
  description: "Marks a synthesis pipeline run as completed, recording the completion timestamp and final observation count.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    seedSnapshotId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCohortMembership = defineCreateObjectAction({
  objectType: objCohortMembership,
  apiName: "register-cohort-membership",
  displayName: "Register Cohort Membership",
  description: "Registers a new cohort membership record linking a buyer cohort to the synthesis pipeline for integration testing.",
  status: "active",
  parameterConfiguration: {
    membershipId: reqStr(),
    cohortLabel: reqStr(),
    joinedAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLogEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit log entry capturing a governance-relevant event in the synthesis lifecycle.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    occurredAt: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
