export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kotoba-pages-poc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kotoba-pages-poc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kotobapagespoc" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKotobaPagesPoc" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba Pages PoC Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing Kotoba S-form pages, their IPFS content artifacts, and publication workflows within the Itonami product ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "IpfsArtifact": "entityId",
  "KotobaWave": "entityId",
  "KotobaTemplate": "entityId",
  "KotobaPublication": "entityId",
  "KotobaRepository": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-kotoba-page": {
    "objectType": "KotobaPage",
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
  },
  "retry-kotoba-publication": {
    "objectType": "KotobaPublication",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
