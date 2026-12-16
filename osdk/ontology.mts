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

export const objKotobaPage = defineObject({
  apiName: "KotobaPage",
  displayName: "Kotoba Page",
  pluralDisplayName: "Kotoba Pages",
  description: "A published Kotoba S-form HTML page artifact tracked through the publication lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageSlug: str(),
    title: str(),
    contentHash: str(),
    isPublished: bool(),
    lastPublishedAt: ts(),
    retryCount: int(),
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

export const objKotobaTemplate = defineObject({
  apiName: "KotobaTemplate",
  displayName: "Kotoba Template",
  pluralDisplayName: "Kotoba Templates",
  description: "An S-form template definition used to generate Kotoba pages within a wave.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    templateName: str(),
    formSchemaVersion: str(),
    isDeprecated: bool(),
    deprecatedAt: ts(),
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

export const objKotobaWave = defineObject({
  apiName: "KotobaWave",
  displayName: "Kotoba Wave",
  pluralDisplayName: "Kotoba Waves",
  description: "A release wave grouping Kotoba templates and pages for coordinated publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waveNumber: int(),
    waveStatus: str(),
    openedAt: ts(),
    closedAt: ts(),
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

export const objIpfsArtifact = defineObject({
  apiName: "IpfsArtifact",
  displayName: "IPFS Artifact",
  pluralDisplayName: "IPFS Artifacts",
  description: "An immutable content-addressed artifact pinned to the IPFS network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cid: str(),
    sizeBytes: int(),
    pinnedAt: ts(),
    isPinned: bool(),
    pinServiceUrl: str(),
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

export const objKotobaPublication = defineObject({
  apiName: "KotobaPublication",
  displayName: "Kotoba Publication",
  pluralDisplayName: "Kotoba Publications",
  description: "A record of a single publication attempt linking a Kotoba page to an IPFS artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationStatus: str(),
    attemptNumber: int(),
    startedAt: ts(),
    completedAt: ts(),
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

export const objKotobaRepository = defineObject({
  apiName: "KotobaRepository",
  displayName: "Kotoba Repository",
  pluralDisplayName: "Kotoba Repositorys",
  description: "The top-level repository entity governing all Kotoba pages, templates, and waves.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repoSlug: str(),
    category: str(),
    primaryLanguage: str(),
    totalPages: int(),
    lastSyncedAt: ts(),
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

export const linkContainsKotobaPage = defineLink({
  apiName: "containsKotobaPage",
  one: {
    object: objKotobaRepository,
    metadata: {
      apiName: "pages",
      displayName: "pages",
      pluralDisplayName: "pages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaPage,
    metadata: {
      apiName: "repository",
      displayName: "repository",
      pluralDisplayName: "repository",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBelongsToWave = defineLink({
  apiName: "belongsToWave",
  one: {
    object: objKotobaPage,
    metadata: {
      apiName: "waves",
      displayName: "waves",
      pluralDisplayName: "waves",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaWave,
    metadata: {
      apiName: "pages",
      displayName: "pages",
      pluralDisplayName: "pages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGeneratedFromTemplate = defineLink({
  apiName: "generatedFromTemplate",
  one: {
    object: objKotobaPage,
    metadata: {
      apiName: "templates",
      displayName: "templates",
      pluralDisplayName: "templates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaTemplate,
    metadata: {
      apiName: "pages",
      displayName: "pages",
      pluralDisplayName: "pages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesIpfsArtifact = defineLink({
  apiName: "producesIpfsArtifact",
  one: {
    object: objKotobaPublication,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpfsArtifact,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordsPublication = defineLink({
  apiName: "recordsPublication",
  one: {
    object: objKotobaPage,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaPublication,
    metadata: {
      apiName: "page",
      displayName: "page",
      pluralDisplayName: "page",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobaPagesPocToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobaPagesPocGovernedRecords",
      displayName: "kotobaPagesPocGovernedRecords",
      pluralDisplayName: "kotobaPagesPocGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaPage,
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
  apiName: "kotobaPagesPocToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobaPagesPocDomainItems",
      displayName: "kotobaPagesPocDomainItems",
      pluralDisplayName: "kotobaPagesPocDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaPage,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishKotobaPage = defineCreateObjectAction({
  objectType: objKotobaPage,
  apiName: "publish-kotoba-page",
  displayName: "Publish Kotoba Page",
  description: "Initiates publication of a Kotoba page to IPFS, creating a KotobaPublication record and pinning the resulting artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pageSlug: reqStr(),
    title: reqStr(),
    contentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetryKotobaPublication = defineCreateObjectAction({
  objectType: objKotobaPublication,
  apiName: "retry-kotoba-publication",
  displayName: "Retry Kotoba Publication",
  description: "Retries a failed Kotoba publication attempt, incrementing the attempt number and resetting status to RETRYING.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationStatus: reqStr(),
    attemptNumber: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinIpfsArtifact = defineCreateObjectAction({
  objectType: objIpfsArtifact,
  apiName: "pin-ipfs-artifact",
  displayName: "Pin IPFS Artifact",
  description: "Pins an IPFS artifact to the configured pinning service and records the pin timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cid: reqStr(),
    sizeBytes: reqInt(),
    pinnedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenKotobaWave = defineCreateObjectAction({
  objectType: objKotobaWave,
  apiName: "open-kotoba-wave",
  displayName: "Open Kotoba Wave",
  description: "Opens a new Kotoba wave for publication, setting status to OPEN and recording the openedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waveNumber: reqInt(),
    waveStatus: reqStr(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateKotobaTemplate = defineCreateObjectAction({
  objectType: objKotobaTemplate,
  apiName: "deprecate-kotoba-template",
  displayName: "Deprecate Kotoba Template",
  description: "Marks a Kotoba template as deprecated, preventing further page generation from it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    templateName: reqStr(),
    formSchemaVersion: reqStr(),
    isDeprecated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
