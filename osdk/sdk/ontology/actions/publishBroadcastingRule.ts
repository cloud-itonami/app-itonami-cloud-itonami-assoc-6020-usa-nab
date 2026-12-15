import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishBroadcastingRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ruleBody: {
      displayName: 'RuleBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleCode: {
      displayName: 'RuleCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleTitle: {
      displayName: 'RuleTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Publishes a new broadcasting rule into the NAB catalog and creates an initial audit ledger entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly ruleBody: ActionParam.PrimitiveType<'string'>;

    readonly ruleCode: ActionParam.PrimitiveType<'string'>;

    readonly ruleTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a new broadcasting rule into the NAB catalog and creates an initial audit ledger entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishBroadcastingRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishBroadcastingRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a new broadcasting rule into the NAB catalog and creates an initial audit ledger entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [isicCode]
 * @param {ActionParam.PrimitiveType<"string">} [reviewStatus]
 * @param {ActionParam.PrimitiveType<"string">} ruleBody
 * @param {ActionParam.PrimitiveType<"string">} ruleCode
 * @param {ActionParam.PrimitiveType<"string">} ruleTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishBroadcastingRule extends ActionDefinition<publishBroadcastingRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishBroadcastingRule';
    description: 'Publishes a new broadcasting rule into the NAB catalog and creates an initial audit ledger entry.';
    displayName: 'Publish Broadcasting Rule';
    modifiedEntities: {
      BroadcastingRule: {
        created: true;
        modified: false;
      };
    };
    parameters: publishBroadcastingRule.ParamsDefinition;
    rid: 'ri.action.publish-broadcasting-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-broadcasting-rule';

    signatures: publishBroadcastingRule.Signatures;
  };
  apiName: 'publishBroadcastingRule';
  type: 'action';
  unsanitizedApiName: 'publish-broadcasting-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishBroadcastingRule: publishBroadcastingRule = {
  apiName: 'publishBroadcastingRule',
  type: 'action',
  unsanitizedApiName: 'publish-broadcasting-rule',
  osdkMetadata: $osdkMetadata,
};
