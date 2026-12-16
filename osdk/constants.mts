export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kotoba-pages-poc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kotoba-pages-poc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kotobapagespoc" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKotobaPagesPoc" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba Pages Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Kotoba S-form page publication pipelines, IPFS artifact pinning, and wave-based template lifecycle management." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kotobaPagesPocToRepositoryAnchor",
    "fromObject": "KotobaPage",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kotobaPagesPocToCanonicalParent",
    "fromObject": "KotobaPage",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 0 as const;
export const SDK_PACKAGE_NAME = "@itonami/kotoba-pages-poc-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KotobaPage": "entityId",
  "KotobaTemplate": "entityId",
  "KotobaWave": "entityId",
  "IpfsArtifact": "entityId",
  "KotobaPublication": "entityId",
  "KotobaRepository": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-kotoba-page": {
    "objectType": "KotobaPage",
    "primaryKey": "entityId"
  },
  "retry-kotoba-publication": {
    "objectType": "KotobaPublication",
    "primaryKey": "entityId"
  },
  "pin-ipfs-artifact": {
    "objectType": "IpfsArtifact",
    "primaryKey": "entityId"
  },
  "open-kotoba-wave": {
    "objectType": "KotobaWave",
    "primaryKey": "entityId"
  },
  "deprecate-kotoba-template": {
    "objectType": "KotobaTemplate",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
