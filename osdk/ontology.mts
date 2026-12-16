import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKakakuObservation = defineObject({
  apiName: "KakakuObservation",
  displayName: "Kakaku Price Observation",
  pluralDisplayName: "Kakaku Price Observations",
  description: "A single aggregate price observation sourced from the Kakaku.com feed, representing observed market pricing for a product category.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    productCategory: str(),
    observedPrice: dbl(),
    observationTimestamp: ts(),
    sourceRegion: str(),
    isAnomalous: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMitooshiForecastBand = defineObject({
  apiName: "MitooshiForecastBand",
  displayName: "Mitooshi Forecast Band",
  pluralDisplayName: "Mitooshi Forecast Bands",
  description: "A supply-resilience forecast band from the Mitooshi system, providing directional uncertainty ranges rather than point predictions.",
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
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuyerTransparencyCard = defineObject({
  apiName: "BuyerTransparencyCard",
  displayName: "Buyer Transparency Card",
  pluralDisplayName: "Buyer Transparency Cards",
  description: "A published synthesis artifact that presents fused price-spread and supply-resilience information to buyers without emitting trade recommendations.",
  primaryKeyPropertyApiName: "cardId",
  titlePropertyApiName: "cardId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cardId: str(),
    title: str(),
    spreadSummary: str(),
    resilienceAssessment: str(),
    isPublished: bool(),
    publishedAt: ts(),
    runId: str(),
    entryId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSynthesisPipelineRun = defineObject({
  apiName: "SynthesisPipelineRun",
  displayName: "Synthesis Pipeline Run",
  pluralDisplayName: "Synthesis Pipeline Runs",
  description: "A tracked execution of the synthesis pipeline that fuses Kakaku observations with Mitooshi forecast bands into transparency cards.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    observationCount: int(),
    bandCount: int(),
    observationId: str(),
    bandId: str(),
    membershipId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCohortMembership = defineObject({
  apiName: "CohortMembership",
  displayName: "Cohort Membership",
  pluralDisplayName: "Cohort Memberships",
  description: "A registration record linking a participant to a synthesis cohort for cross-repository data sharing between Kakaku and Mitooshi sources.",
  primaryKeyPropertyApiName: "membershipId",
  titlePropertyApiName: "membershipId",
  implementsInterfaces: interfaceMapping,
  properties: {
    membershipId: str(),
    cohortId: str(),
    participantId: str(),
    joinedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLogEntry = defineObject({
  apiName: "AuditLogEntry",
  displayName: "Audit Log Entry",
  pluralDisplayName: "Audit Log Entrys",
  description: "An immutable audit record capturing governance actions, data lineage, and provenance for transparency and compliance.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadDigest: str(),
    isImmutable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkObservationFeedsRun = defineLink({
  apiName: "observationFeedsRun",
  one: {
    object: objKakakuObservation,
    metadata: {
      apiName: "sourceObservations",
      displayName: "sourceObservations",
      pluralDisplayName: "sourceObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSynthesisPipelineRun,
    metadata: {
      apiName: "consumingRuns",
      displayName: "consumingRuns",
      pluralDisplayName: "consumingRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkForecastBandFeedsRun = defineLink({
  apiName: "forecastBandFeedsRun",
  one: {
    object: objMitooshiForecastBand,
    metadata: {
      apiName: "sourceBands",
      displayName: "sourceBands",
      pluralDisplayName: "sourceBands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSynthesisPipelineRun,
    metadata: {
      apiName: "consumingRunsRef2",
      displayName: "consumingRunsRef2",
      pluralDisplayName: "consumingRunsRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bandId",
});

export const linkRunProducesCard = defineLink({
  apiName: "runProducesCard",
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

export const linkMembershipAuthorizesRun = defineLink({
  apiName: "membershipAuthorizesRun",
  one: {
    object: objCohortMembership,
    metadata: {
      apiName: "authorizedRuns",
      displayName: "authorizedRuns",
      pluralDisplayName: "authorizedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSynthesisPipelineRun,
    metadata: {
      apiName: "authorizingMembership",
      displayName: "authorizingMembership",
      pluralDisplayName: "authorizingMembership",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "membershipId",
});

export const linkAuditRecordsAction = defineLink({
  apiName: "auditRecordsAction",
  one: {
    object: objAuditLogEntry,
    metadata: {
      apiName: "auditedArtifacts",
      displayName: "auditedArtifacts",
      pluralDisplayName: "auditedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuyerTransparencyCard,
    metadata: {
      apiName: "auditTrail",
      displayName: "auditTrail",
      pluralDisplayName: "auditTrail",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "meyasuPriceSpreadSynthesisToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "meyasuPriceSpreadSynthesisGovernedRecords",
      displayName: "meyasuPriceSpreadSynthesisGovernedRecords",
      pluralDisplayName: "meyasuPriceSpreadSynthesisGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKakakuObservation,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "meyasuPriceSpreadSynthesisToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "meyasuPriceSpreadSynthesisDomainItems",
      displayName: "meyasuPriceSpreadSynthesisDomainItems",
      pluralDisplayName: "meyasuPriceSpreadSynthesisDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKakakuObservation,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateSynthesisRun = defineCreateObjectAction({
  objectType: objSynthesisPipelineRun,
  apiName: "initiate-synthesis-run",
  displayName: "Initiate Synthesis Run",
  description: "Creates a new synthesis pipeline run in 'initiated' status, specifying observation and band selection criteria.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    status: reqStr(),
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
  description: "Marks a synthesis pipeline run as completed, recording the final observation and band counts.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFuseObservationIntoCard = defineCreateObjectAction({
  objectType: objBuyerTransparencyCard,
  apiName: "fuse-observation-into-card",
  displayName: "Fuse Observation Into Card",
  description: "Fuses a Kakaku price observation with associated Mitooshi forecast bands into a buyer transparency card draft.",
  status: "active",
  parameterConfiguration: {
    cardId: reqStr(),
    title: reqStr(),
    spreadSummary: reqStr(),
    resilienceAssessment: reqStr(),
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
  description: "Publishes a buyer transparency card to the public feed, setting the published flag and recording the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    cardId: reqStr(),
    title: reqStr(),
    spreadSummary: reqStr(),
    resilienceAssessment: reqStr(),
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
  description: "Appends an immutable audit log entry capturing the actor, action type, and payload digest for governance provenance.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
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
  description: "Registers a new participant to a synthesis cohort, establishing egress permissions and activation status.",
  status: "active",
  parameterConfiguration: {
    membershipId: reqStr(),
    cohortId: reqStr(),
    participantId: reqStr(),
    joinedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
