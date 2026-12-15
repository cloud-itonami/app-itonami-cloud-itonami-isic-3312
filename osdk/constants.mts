export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-331-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityindustrialmachineryrepair" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3312" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Industrial Machinery Repair Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 3312 — repair-authority, certification-scope, robotics-assisted diagnostics, teardown, part replacement, post-repair inspection, and repair/certification records for community-" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-industrial-machinery-repair-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairAuthority": "entityId",
  "MachineryAsset": "entityId",
  "DiagnosticPhase": "entityId",
  "RepairOperation": "entityId",
  "CertificationRecord": "entityId",
  "RepairLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-repair-authority": {
    "objectType": "RepairAuthority",
    "primaryKey": "entityId"
  },
  "intake-machinery-asset": {
    "objectType": "MachineryAsset",
    "primaryKey": "entityId"
  },
  "initiate-diagnostic-phase": {
    "objectType": "DiagnosticPhase",
    "primaryKey": "entityId"
  },
  "execute-repair-operation": {
    "objectType": "RepairOperation",
    "primaryKey": "entityId"
  },
  "issue-certification-record": {
    "objectType": "CertificationRecord",
    "primaryKey": "entityId"
  },
  "append-repair-ledger-entry": {
    "objectType": "RepairLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
