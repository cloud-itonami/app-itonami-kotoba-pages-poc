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
  description: "Common governed interface for cloud-itonami/app-itonami-kotoba-pages-poc under ADR-2608130100 and ADR-0093.",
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

export const objKotobaPage = defineObject({
  apiName: "KotobaPage",
  displayName: "Kotoba Page",
  pluralDisplayName: "Kotoba Pages",
  description: "A Kotoba S-form page artifact within the Itonami product ecosystem, representing a published or draft HTML page.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageSlug: str(),
    title: str(),
    contentHash: str(),
    isPublished: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIpfsArtifact = defineObject({
  apiName: "IpfsArtifact",
  displayName: "IPFS Artifact",
  pluralDisplayName: "IPFS Artifacts",
  description: "An immutable content-addressed artifact stored on IPFS, referenced by Kotoba pages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cid: str(),
    sizeBytes: int(),
    mimeType: str(),
    pinnedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaWave = defineObject({
  apiName: "KotobaWave",
  displayName: "Kotoba Wave",
  pluralDisplayName: "Kotoba Waves",
  description: "A release wave grouping multiple Kotoba pages and artifacts for coordinated deployment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waveNumber: int(),
    category: str(),
    isActive: bool(),
    openedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaTemplate = defineObject({
  apiName: "KotobaTemplate",
  displayName: "Kotoba Template",
  pluralDisplayName: "Kotoba Templates",
  description: "An HTML template definition used to scaffold Kotoba pages within the Itonami product.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    templateName: str(),
    language: str(),
    version: str(),
    isDeprecated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaPublication = defineObject({
  apiName: "KotobaPublication",
  displayName: "Kotoba Publication",
  pluralDisplayName: "Kotoba Publications",
  description: "A publication event record tracking the deployment of Kotoba pages to IPFS and production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationId: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRepository = defineObject({
  apiName: "KotobaRepository",
  displayName: "Kotoba Repository",
  pluralDisplayName: "Kotoba Repositorys",
  description: "A Git repository hosting Kotoba page source files and IPFS artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repoSlug: str(),
    defaultBranch: str(),
    fileCount: int(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPageContainsArtifact = defineLink({
  apiName: "pageContainsArtifact",
  one: {
    object: objKotobaPage,
    metadata: {
      apiName: "sourcePages",
      displayName: "sourcePages",
      pluralDisplayName: "sourcePages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpfsArtifact,
    metadata: {
      apiName: "referencedArtifacts",
      displayName: "referencedArtifacts",
      pluralDisplayName: "referencedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWaveIncludesPage = defineLink({
  apiName: "waveIncludesPage",
  one: {
    object: objKotobaWave,
    metadata: {
      apiName: "includedPages",
      displayName: "includedPages",
      pluralDisplayName: "includedPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaPage,
    metadata: {
      apiName: "parentWave",
      displayName: "parentWave",
      pluralDisplayName: "parentWave",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTemplateGeneratesPage = defineLink({
  apiName: "templateGeneratesPage",
  one: {
    object: objKotobaTemplate,
    metadata: {
      apiName: "generatedPages",
      displayName: "generatedPages",
      pluralDisplayName: "generatedPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaPage,
    metadata: {
      apiName: "sourceTemplate",
      displayName: "sourceTemplate",
      pluralDisplayName: "sourceTemplate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicationTargetsPage = defineLink({
  apiName: "publicationTargetsPage",
  one: {
    object: objKotobaPublication,
    metadata: {
      apiName: "targetPages",
      displayName: "targetPages",
      pluralDisplayName: "targetPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaPage,
    metadata: {
      apiName: "sourcePublication",
      displayName: "sourcePublication",
      pluralDisplayName: "sourcePublication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepositoryHostsWave = defineLink({
  apiName: "repositoryHostsWave",
  one: {
    object: objKotobaRepository,
    metadata: {
      apiName: "hostedWaves",
      displayName: "hostedWaves",
      pluralDisplayName: "hostedWaves",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaWave,
    metadata: {
      apiName: "parentRepository",
      displayName: "parentRepository",
      pluralDisplayName: "parentRepository",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishKotobaPage = defineCreateObjectAction({
  objectType: objKotobaPage,
  apiName: "publish-kotoba-page",
  displayName: "Publish Kotoba Page",
  description: "Marks a Kotoba page as published and triggers IPFS artifact pinning.",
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

export const actionPinIpfsArtifact = defineCreateObjectAction({
  objectType: objIpfsArtifact,
  apiName: "pin-ipfs-artifact",
  displayName: "Pin IPFS Artifact",
  description: "Pins an IPFS artifact to ensure persistent storage on the network.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cid: reqStr(),
    sizeBytes: reqInt(),
    mimeType: reqStr(),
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
  description: "Opens a new wave for accepting Kotoba page contributions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waveNumber: reqInt(),
    category: reqStr(),
    isActive: reqBool(),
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
  description: "Marks a Kotoba template as deprecated and prevents new page generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    templateName: reqStr(),
    language: reqStr(),
    version: reqStr(),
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
  description: "Retries a failed Kotoba publication event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationId: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
