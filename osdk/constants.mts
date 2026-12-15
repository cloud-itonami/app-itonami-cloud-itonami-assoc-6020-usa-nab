export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6020-usa-nab" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-60-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nabbroadcastingrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6020UsaNa" as const;
export const ONTOLOGY_DISPLAY_NAME = "NAB Broadcasting Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the National Association of Broadcasters industry rule catalog aligned to ISIC 6020, governing television and radio broadcasting compliance facts, association rules, and audit-ledger gove" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nab-broadcasting-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BroadcastingRule": "entityId",
  "AssociationFact": "entityId",
  "ComplianceGovernor": "entityId",
  "BroadcastingSegment": "entityId",
  "AuditLedgerEntry": "entityId",
  "MembershipRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-broadcasting-rule": {
    "objectType": "BroadcastingRule",
    "primaryKey": "entityId"
  },
  "assert-association-fact": {
    "objectType": "AssociationFact",
    "primaryKey": "entityId"
  },
  "retire-rule-with-ledger": {
    "objectType": "BroadcastingRule",
    "primaryKey": "entityId"
  },
  "register-member-organization": {
    "objectType": "MembershipRecord",
    "primaryKey": "entityId"
  },
  "trigger-compliance-audit": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
