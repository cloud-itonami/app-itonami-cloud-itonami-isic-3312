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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3312 under ADR-2608130100 and ADR-0093.",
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

export const objRepairAuthority = defineObject({
  apiName: "RepairAuthority",
  displayName: "Repair Authority",
  pluralDisplayName: "Repair Authoritys",
  description: "A qualified operator or shop entity holding certification and repair authority for industrial machinery under ISIC 3312.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    certificationLevel: str(),
    isicScopeCode: str(),
    registrationTimestamp: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMachineryAsset = defineObject({
  apiName: "MachineryAsset",
  displayName: "Machinery Asset",
  pluralDisplayName: "Machinery Assets",
  description: "An existing industrial equipment item (pump, compressor, turbine, etc.) submitted for repair or overhaul.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetTag: str(),
    equipmentType: str(),
    manufacturer: str(),
    operatingHours: int(),
    intakeTimestamp: ts(),
    roboticsAssisted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiagnosticPhase = defineObject({
  apiName: "DiagnosticPhase",
  displayName: "Diagnostic Phase",
  pluralDisplayName: "Diagnostic Phases",
  description: "A structured diagnostic phase within the repair workflow, potentially driven by robotics-assisted analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    diagnosticFindings: str(),
    roboticsConfidence: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairOperation = defineObject({
  apiName: "RepairOperation",
  displayName: "Repair Operation",
  pluralDisplayName: "Repair Operations",
  description: "A discrete repair or overhaul operation performed on a machinery asset, including teardown, part replacement, and reassembly.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    partsReplaced: int(),
    laborHours: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificationRecord = defineObject({
  apiName: "CertificationRecord",
  displayName: "Certification Record",
  pluralDisplayName: "Certification Records",
  description: "A post-repair certification record documenting that a machinery asset meets operational standards after repair.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    inspectionResult: str(),
    validityPeriod: int(),
    issuedAt: ts(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairLedgerEntry = defineObject({
  apiName: "RepairLedgerEntry",
  displayName: "Repair Ledger Entry",
  pluralDisplayName: "Repair Ledger Entrys",
  description: "An immutable audit-ledger entry recording a repair or certification event for traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    eventPayload: str(),
    ledgerHash: str(),
    recordedAt: ts(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAuthorityHoldsCertification = defineLink({
  apiName: "authorityHoldsCertification",
  one: {
    object: objRepairAuthority,
    metadata: {
      apiName: "certificationRecords",
      displayName: "certificationRecords",
      pluralDisplayName: "certificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationRecord,
    metadata: {
      apiName: "holdingAuthority",
      displayName: "holdingAuthority",
      pluralDisplayName: "holdingAuthority",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssetUnderRepair = defineLink({
  apiName: "assetUnderRepair",
  one: {
    object: objMachineryAsset,
    metadata: {
      apiName: "repairOperations",
      displayName: "repairOperations",
      pluralDisplayName: "repairOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairOperation,
    metadata: {
      apiName: "underRepairAsset",
      displayName: "underRepairAsset",
      pluralDisplayName: "underRepairAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDiagnosticPhaseOfAsset = defineLink({
  apiName: "diagnosticPhaseOfAsset",
  one: {
    object: objMachineryAsset,
    metadata: {
      apiName: "diagnosticPhases",
      displayName: "diagnosticPhases",
      pluralDisplayName: "diagnosticPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticPhase,
    metadata: {
      apiName: "ofAsset",
      displayName: "ofAsset",
      pluralDisplayName: "ofAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationCertifiedBy = defineLink({
  apiName: "operationCertifiedBy",
  one: {
    object: objRepairOperation,
    metadata: {
      apiName: "certificationRecords",
      displayName: "certificationRecords",
      pluralDisplayName: "certificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationRecord,
    metadata: {
      apiName: "certifiedOperation",
      displayName: "certifiedOperation",
      pluralDisplayName: "certifiedOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryForAsset = defineLink({
  apiName: "ledgerEntryForAsset",
  one: {
    object: objMachineryAsset,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairLedgerEntry,
    metadata: {
      apiName: "forAsset",
      displayName: "forAsset",
      pluralDisplayName: "forAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRepairAuthority = defineCreateObjectAction({
  objectType: objRepairAuthority,
  apiName: "register-repair-authority",
  displayName: "Register Repair Authority",
  description: "Register a new qualified operator or shop as a repair authority with certification scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    certificationLevel: reqStr(),
    isicScopeCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIntakeMachineryAsset = defineCreateObjectAction({
  objectType: objMachineryAsset,
  apiName: "intake-machinery-asset",
  displayName: "Intake Machinery Asset",
  description: "Record the intake of an existing industrial equipment item for repair or overhaul.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetTag: reqStr(),
    equipmentType: reqStr(),
    manufacturer: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateDiagnosticPhase = defineCreateObjectAction({
  objectType: objDiagnosticPhase,
  apiName: "initiate-diagnostic-phase",
  displayName: "Initiate Diagnostic Phase",
  description: "Start a new diagnostic phase on a machinery asset, optionally with robotics-assisted analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseCode: reqStr(),
    diagnosticFindings: reqStr(),
    roboticsConfidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteRepairOperation = defineCreateObjectAction({
  objectType: objRepairOperation,
  apiName: "execute-repair-operation",
  displayName: "Execute Repair Operation",
  description: "Log and track a discrete repair or overhaul operation including teardown and part replacement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    partsReplaced: reqInt(),
    laborHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCertificationRecord = defineCreateObjectAction({
  objectType: objCertificationRecord,
  apiName: "issue-certification-record",
  displayName: "Issue Certification Record",
  description: "Issue a post-repair certification record after successful inspection of a repaired asset.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    inspectionResult: reqStr(),
    validityPeriod: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendRepairLedgerEntry = defineCreateObjectAction({
  objectType: objRepairLedgerEntry,
  apiName: "append-repair-ledger-entry",
  displayName: "Append Repair Ledger Entry",
  description: "Append an immutable audit-ledger entry for a repair or certification event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    eventPayload: reqStr(),
    ledgerHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
