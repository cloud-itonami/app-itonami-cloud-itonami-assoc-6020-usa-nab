import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerComplianceAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerEnabled: {
      displayName: 'AuditLedgerEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceLevel: {
      displayName: 'GovernanceLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorName: {
      displayName: 'GovernorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorScope: {
      displayName: 'GovernorScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAuditDate: {
      displayName: 'LastAuditDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates a new audit cycle for the compliance governor, updating the last audit timestamp.
   */
  export interface Params {
    readonly auditLedgerEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorName: ActionParam.PrimitiveType<'string'>;

    readonly governorScope: ActionParam.PrimitiveType<'string'>;

    readonly lastAuditDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new audit cycle for the compliance governor, updating the last audit timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerComplianceAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerComplianceAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new audit cycle for the compliance governor, updating the last audit timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [auditLedgerEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [governanceLevel]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorName
 * @param {ActionParam.PrimitiveType<"string">} governorScope
 * @param {ActionParam.PrimitiveType<"timestamp">} lastAuditDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerComplianceAudit extends ActionDefinition<triggerComplianceAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerComplianceAudit';
    description: 'Initiates a new audit cycle for the compliance governor, updating the last audit timestamp.';
    displayName: 'Trigger Compliance Audit';
    modifiedEntities: {
      ComplianceGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerComplianceAudit.ParamsDefinition;
    rid: 'ri.action.trigger-compliance-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-compliance-audit';

    signatures: triggerComplianceAudit.Signatures;
  };
  apiName: 'triggerComplianceAudit';
  type: 'action';
  unsanitizedApiName: 'trigger-compliance-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerComplianceAudit: triggerComplianceAudit = {
  apiName: 'triggerComplianceAudit',
  type: 'action',
  unsanitizedApiName: 'trigger-compliance-audit',
  osdkMetadata: $osdkMetadata,
};
