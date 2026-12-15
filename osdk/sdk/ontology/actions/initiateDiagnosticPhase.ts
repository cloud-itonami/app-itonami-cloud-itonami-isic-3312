import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateDiagnosticPhase {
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
    diagnosticFindings: {
      displayName: 'DiagnosticFindings';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    phaseCode: {
      displayName: 'PhaseCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roboticsConfidence: {
      displayName: 'RoboticsConfidence';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Start a new diagnostic phase on a machinery asset, optionally with robotics-assisted analysis.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diagnosticFindings: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phaseCode: ActionParam.PrimitiveType<'string'>;

    readonly roboticsConfidence: ActionParam.PrimitiveType<'double'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Start a new diagnostic phase on a machinery asset, optionally with robotics-assisted analysis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateDiagnosticPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateDiagnosticPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Start a new diagnostic phase on a machinery asset, optionally with robotics-assisted analysis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} diagnosticFindings
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} phaseCode
 * @param {ActionParam.PrimitiveType<"double">} roboticsConfidence
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateDiagnosticPhase extends ActionDefinition<initiateDiagnosticPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateDiagnosticPhase';
    description: 'Start a new diagnostic phase on a machinery asset, optionally with robotics-assisted analysis.';
    displayName: 'Initiate Diagnostic Phase';
    modifiedEntities: {
      DiagnosticPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateDiagnosticPhase.ParamsDefinition;
    rid: 'ri.action.initiate-diagnostic-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-diagnostic-phase';

    signatures: initiateDiagnosticPhase.Signatures;
  };
  apiName: 'initiateDiagnosticPhase';
  type: 'action';
  unsanitizedApiName: 'initiate-diagnostic-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateDiagnosticPhase: initiateDiagnosticPhase = {
  apiName: 'initiateDiagnosticPhase',
  type: 'action',
  unsanitizedApiName: 'initiate-diagnostic-phase',
  osdkMetadata: $osdkMetadata,
};
