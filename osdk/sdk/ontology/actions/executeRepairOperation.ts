import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeRepairOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    laborHours: {
      displayName: 'LaborHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partsReplaced: {
      displayName: 'PartsReplaced';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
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
   * Log and track a discrete repair or overhaul operation including teardown and part replacement.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly laborHours: ActionParam.PrimitiveType<'double'>;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly partsReplaced: ActionParam.PrimitiveType<'integer'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log and track a discrete repair or overhaul operation including teardown and part replacement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeRepairOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeRepairOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log and track a discrete repair or overhaul operation including teardown and part replacement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} laborHours
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"integer">} partsReplaced
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeRepairOperation extends ActionDefinition<executeRepairOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeRepairOperation';
    description: 'Log and track a discrete repair or overhaul operation including teardown and part replacement.';
    displayName: 'Execute Repair Operation';
    modifiedEntities: {
      RepairOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: executeRepairOperation.ParamsDefinition;
    rid: 'ri.action.execute-repair-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-repair-operation';

    signatures: executeRepairOperation.Signatures;
  };
  apiName: 'executeRepairOperation';
  type: 'action';
  unsanitizedApiName: 'execute-repair-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeRepairOperation: executeRepairOperation = {
  apiName: 'executeRepairOperation',
  type: 'action',
  unsanitizedApiName: 'execute-repair-operation',
  osdkMetadata: $osdkMetadata,
};
