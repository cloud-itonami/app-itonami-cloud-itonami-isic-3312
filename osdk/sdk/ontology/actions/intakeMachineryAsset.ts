import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeMachineryAsset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetTag: {
      displayName: 'AssetTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    equipmentType: {
      displayName: 'EquipmentType';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manufacturer: {
      displayName: 'Manufacturer';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatingHours: {
      displayName: 'OperatingHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    roboticsAssisted: {
      displayName: 'RoboticsAssisted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Record the intake of an existing industrial equipment item for repair or overhaul.
   */
  export interface Params {
    readonly assetTag: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manufacturer: ActionParam.PrimitiveType<'string'>;

    readonly operatingHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly roboticsAssisted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the intake of an existing industrial equipment item for repair or overhaul.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeMachineryAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeMachineryAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the intake of an existing industrial equipment item for repair or overhaul.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetTag
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} manufacturer
 * @param {ActionParam.PrimitiveType<"integer">} [operatingHours]
 * @param {ActionParam.PrimitiveType<"boolean">} [roboticsAssisted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeMachineryAsset extends ActionDefinition<intakeMachineryAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeMachineryAsset';
    description: 'Record the intake of an existing industrial equipment item for repair or overhaul.';
    displayName: 'Intake Machinery Asset';
    modifiedEntities: {
      MachineryAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeMachineryAsset.ParamsDefinition;
    rid: 'ri.action.intake-machinery-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-machinery-asset';

    signatures: intakeMachineryAsset.Signatures;
  };
  apiName: 'intakeMachineryAsset';
  type: 'action';
  unsanitizedApiName: 'intake-machinery-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeMachineryAsset: intakeMachineryAsset = {
  apiName: 'intakeMachineryAsset',
  type: 'action',
  unsanitizedApiName: 'intake-machinery-asset',
  osdkMetadata: $osdkMetadata,
};
