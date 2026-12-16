import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objBroadcastingRule = defineObject({
  apiName: "BroadcastingRule",
  displayName: "Broadcasting Rule",
  pluralDisplayName: "Broadcasting Rules",
  description: "A single industry rule or best-practice entry published by the NAB for television or radio broadcasters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleBody: str(),
    isicCode: str(),
    effectiveDate: ts(),
    reviewStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationFact = defineObject({
  apiName: "AssociationFact",
  displayName: "Association Fact",
  pluralDisplayName: "Association Facts",
  description: "A Kotoba-encoded fact about an industry association rule, used as the source of truth in the association-facts federation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factSource: str(),
    factStatement: str(),
    factTimestamp: ts(),
    isVerified: bool(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The governance entity responsible for maintaining the NAB rule catalog, enforcing association rules, and managing the audit ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    governorScope: str(),
    lastAuditDate: ts(),
    auditLedgerEnabled: bool(),
    governanceLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBroadcastingSegment = defineObject({
  apiName: "BroadcastingSegment",
  displayName: "Broadcasting Segment",
  pluralDisplayName: "Broadcasting Segments",
  description: "A specific broadcasting segment (television, radio, cable, satellite) to which rules and facts are mapped.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentCode: str(),
    segmentName: str(),
    regulatoryBody: str(),
    memberCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the audit ledger recording a change to the rule catalog or association facts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryHash: str(),
    changeType: str(),
    changedBy: str(),
    changeTimestamp: ts(),
    previousVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMembershipRecord = defineObject({
  apiName: "MembershipRecord",
  displayName: "Membership Record",
  pluralDisplayName: "Membership Records",
  description: "A record of an NAB member organization and its association with broadcasting segments and rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    memberType: str(),
    joinDate: ts(),
    duesAmount: dbl(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleAppliesToSegment = defineLink({
  apiName: "ruleAppliesToSegment",
  one: {
    object: objBroadcastingRule,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBroadcastingSegment,
    metadata: {
      apiName: "applicableSegment",
      displayName: "applicableSegment",
      pluralDisplayName: "applicableSegment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFactGovernsRule = defineLink({
  apiName: "factGovernsRule",
  one: {
    object: objAssociationFact,
    metadata: {
      apiName: "governingFacts",
      displayName: "governingFacts",
      pluralDisplayName: "governingFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBroadcastingRule,
    metadata: {
      apiName: "governedRule",
      displayName: "governedRule",
      pluralDisplayName: "governedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesFacts = defineLink({
  apiName: "governorOverseesFacts",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "overseenFacts",
      displayName: "overseenFacts",
      pluralDisplayName: "overseenFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationFact,
    metadata: {
      apiName: "overseeingGovernor",
      displayName: "overseeingGovernor",
      pluralDisplayName: "overseeingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsChange = defineLink({
  apiName: "ledgerRecordsChange",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBroadcastingRule,
    metadata: {
      apiName: "changedRule",
      displayName: "changedRule",
      pluralDisplayName: "changedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberBelongsToSegment = defineLink({
  apiName: "memberBelongsToSegment",
  one: {
    object: objMembershipRecord,
    metadata: {
      apiName: "memberRecords",
      displayName: "memberRecords",
      pluralDisplayName: "memberRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBroadcastingSegment,
    metadata: {
      apiName: "memberSegment",
      displayName: "memberSegment",
      pluralDisplayName: "memberSegment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishBroadcastingRule = defineCreateObjectAction({
  objectType: objBroadcastingRule,
  apiName: "publish-broadcasting-rule",
  displayName: "Publish Broadcasting Rule",
  description: "Publishes a new broadcasting rule into the NAB catalog and creates an initial audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssertAssociationFact = defineCreateObjectAction({
  objectType: objAssociationFact,
  apiName: "assert-association-fact",
  displayName: "Assert Association Fact",
  description: "Asserts a new Kotoba-encoded association fact into the datascript ledger for verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factSource: reqStr(),
    factStatement: reqStr(),
    factTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetireRuleWithLedger = defineCreateObjectAction({
  objectType: objBroadcastingRule,
  apiName: "retire-rule-with-ledger",
  displayName: "Retire Rule with Ledger Entry",
  description: "Retires an active broadcasting rule and records the retirement in the immutable audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMemberOrganization = defineCreateObjectAction({
  objectType: objMembershipRecord,
  apiName: "register-member-organization",
  displayName: "Register Member Organization",
  description: "Registers a new NAB member organization and links it to the appropriate broadcasting segment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    memberType: reqStr(),
    joinDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "trigger-compliance-audit",
  displayName: "Trigger Compliance Audit",
  description: "Initiates a new audit cycle for the compliance governor, updating the last audit timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    governorScope: reqStr(),
    lastAuditDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
