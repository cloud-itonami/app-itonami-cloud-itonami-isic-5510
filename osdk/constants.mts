export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5510" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-551-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hospitalityaccommodationops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5510" as const;
export const ONTOLOGY_DISPLAY_NAME = "HospitalityOps Accommodation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 5510 community-accommodation operations covering guest intake, housekeeping, service delivery, and checkout for small properties." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hospitality-accommodation-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GuestStay": "stayId",
  "HousekeepingTask": "taskId",
  "ServiceRequest": "requestId",
  "RegulatoryAssessment": "assessmentId",
  "PropertyUnit": "unitId",
  "CheckoutFolio": "folioId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-guest-stay": {
    "objectType": "GuestStay",
    "primaryKey": "stayId"
  },
  "complete-housekeeping-task": {
    "objectType": "HousekeepingTask",
    "primaryKey": "taskId"
  },
  "fulfill-service-request": {
    "objectType": "ServiceRequest",
    "primaryKey": "requestId"
  },
  "submit-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "assessmentId"
  },
  "settle-checkout-folio": {
    "objectType": "CheckoutFolio",
    "primaryKey": "folioId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
