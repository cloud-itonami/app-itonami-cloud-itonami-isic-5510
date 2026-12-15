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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5510 under ADR-2608130100 and ADR-0093.",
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

export const objGuestStay = defineObject({
  apiName: "GuestStay",
  displayName: "Guest Stay",
  pluralDisplayName: "Guest Stays",
  description: "A booked stay record for a guest at a small property, tracking intake through checkout.",
  primaryKeyPropertyApiName: "stayId",
  titlePropertyApiName: "stayId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stayId: str(),
    guestName: str(),
    checkInDate: ts(),
    checkOutDate: ts(),
    roomNumber: str(),
    isConfirmed: bool(),
    unitId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHousekeepingTask = defineObject({
  apiName: "HousekeepingTask",
  displayName: "Housekeeping Task",
  pluralDisplayName: "Housekeeping Tasks",
  description: "A cleaning or maintenance task assigned to a room or common area.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    roomNumber: str(),
    priority: int(),
    isCompleted: bool(),
    assignedStaff: str(),
    completedAt: ts(),
    stayId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceRequest = defineObject({
  apiName: "ServiceRequest",
  displayName: "Service Request",
  pluralDisplayName: "Service Requests",
  description: "A guest-initiated request for additional service or amenity during their stay.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    stayId: str(),
    requestType: str(),
    requestedAt: ts(),
    isFulfilled: bool(),
    costAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A jurisdiction-specific accommodation-operations and guest-registration compliance evaluation.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    jurisdiction: str(),
    isCompliant: bool(),
    assessedAt: ts(),
    violationCount: int(),
    nextReviewDate: ts(),
    unitId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPropertyUnit = defineObject({
  apiName: "PropertyUnit",
  displayName: "Property Unit",
  pluralDisplayName: "Property Units",
  description: "A physical room, apartment, or unit within the accommodation property.",
  primaryKeyPropertyApiName: "unitId",
  titlePropertyApiName: "unitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    unitId: str(),
    unitName: str(),
    capacity: int(),
    isAvailable: bool(),
    baseRate: dbl(),
    lastInspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCheckoutFolio = defineObject({
  apiName: "CheckoutFolio",
  displayName: "Checkout Folio",
  pluralDisplayName: "Checkout Folios",
  description: "A financial folio record summarizing all charges and payments for a completed stay.",
  primaryKeyPropertyApiName: "folioId",
  titlePropertyApiName: "folioId",
  implementsInterfaces: interfaceMapping,
  properties: {
    folioId: str(),
    stayId: str(),
    totalCharges: dbl(),
    totalPaid: dbl(),
    isSettled: bool(),
    settledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStayHasHousekeepingTasks = defineLink({
  apiName: "stayHasHousekeepingTasks",
  one: {
    object: objGuestStay,
    metadata: {
      apiName: "housekeepingTasks",
      displayName: "housekeepingTasks",
      pluralDisplayName: "housekeepingTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHousekeepingTask,
    metadata: {
      apiName: "stay",
      displayName: "stay",
      pluralDisplayName: "stay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stayId",
});

export const linkStayHasServiceRequests = defineLink({
  apiName: "stayHasServiceRequests",
  one: {
    object: objGuestStay,
    metadata: {
      apiName: "serviceRequests",
      displayName: "serviceRequests",
      pluralDisplayName: "serviceRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceRequest,
    metadata: {
      apiName: "stay",
      displayName: "stay",
      pluralDisplayName: "stay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stayId",
});

export const linkPropertyUnitHostsStays = defineLink({
  apiName: "propertyUnitHostsStays",
  one: {
    object: objPropertyUnit,
    metadata: {
      apiName: "stays",
      displayName: "stays",
      pluralDisplayName: "stays",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuestStay,
    metadata: {
      apiName: "propertyUnit",
      displayName: "propertyUnit",
      pluralDisplayName: "propertyUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "unitId",
});

export const linkStayGeneratesFolio = defineLink({
  apiName: "stayGeneratesFolio",
  one: {
    object: objGuestStay,
    metadata: {
      apiName: "folio",
      displayName: "folio",
      pluralDisplayName: "folio",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCheckoutFolio,
    metadata: {
      apiName: "stays",
      displayName: "stays",
      pluralDisplayName: "stays",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stayId",
});

export const linkPropertyUnitSubjectToAssessment = defineLink({
  apiName: "propertyUnitSubjectToAssessment",
  one: {
    object: objPropertyUnit,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "propertyUnit",
      displayName: "propertyUnit",
      pluralDisplayName: "propertyUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "unitId",
});

export const actionConfirmGuestStay = defineCreateObjectAction({
  objectType: objGuestStay,
  apiName: "confirm-guest-stay",
  displayName: "Confirm Guest Stay",
  description: "Marks a guest stay as confirmed, triggering room assignment and pre-arrival housekeeping scheduling.",
  status: "active",
  parameterConfiguration: {
    stayId: reqStr(),
    guestName: reqStr(),
    checkInDate: reqTs(),
    checkOutDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteHousekeepingTask = defineCreateObjectAction({
  objectType: objHousekeepingTask,
  apiName: "complete-housekeeping-task",
  displayName: "Complete Housekeeping Task",
  description: "Records the completion of a housekeeping task and updates room availability status.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    roomNumber: reqStr(),
    priority: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillServiceRequest = defineCreateObjectAction({
  objectType: objServiceRequest,
  apiName: "fulfill-service-request",
  displayName: "Fulfill Service Request",
  description: "Marks a guest service request as fulfilled and optionally records any associated cost.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    stayId: reqStr(),
    requestType: reqStr(),
    requestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "submit-regulatory-assessment",
  displayName: "Submit Regulatory Assessment",
  description: "Creates or updates a jurisdiction-specific compliance assessment for a property unit.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    jurisdiction: reqStr(),
    isCompliant: reqBool(),
    assessedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleCheckoutFolio = defineCreateObjectAction({
  objectType: objCheckoutFolio,
  apiName: "settle-checkout-folio",
  displayName: "Settle Checkout Folio",
  description: "Finalizes and settles the financial folio for a completed guest stay.",
  status: "active",
  parameterConfiguration: {
    folioId: reqStr(),
    stayId: reqStr(),
    totalCharges: reqDbl(),
    totalPaid: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
