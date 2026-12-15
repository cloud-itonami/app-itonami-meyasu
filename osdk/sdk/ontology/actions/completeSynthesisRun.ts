import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeSynthesisRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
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
    membershipId: {
      displayName: 'MembershipId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    observationCount: {
      displayName: 'ObservationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seedSnapshotId: {
      displayName: 'SeedSnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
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
   * Marks a synthesis pipeline run as completed, recording the completion timestamp and final observation count.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly membershipId?: ActionParam.PrimitiveType<'string'> | null;

    readonly observationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly seedSnapshotId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a synthesis pipeline run as completed, recording the completion timestamp and final observation count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeSynthesisRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeSynthesisRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a synthesis pipeline run as completed, recording the completion timestamp and final observation count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [membershipId]
 * @param {ActionParam.PrimitiveType<"integer">} [observationCount]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"string">} seedSnapshotId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeSynthesisRun extends ActionDefinition<completeSynthesisRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeSynthesisRun';
    description: 'Marks a synthesis pipeline run as completed, recording the completion timestamp and final observation count.';
    displayName: 'Complete Synthesis Run';
    modifiedEntities: {
      SynthesisPipelineRun: {
        created: true;
        modified: false;
      };
    };
    parameters: completeSynthesisRun.ParamsDefinition;
    rid: 'ri.action.complete-synthesis-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-synthesis-run';

    signatures: completeSynthesisRun.Signatures;
  };
  apiName: 'completeSynthesisRun';
  type: 'action';
  unsanitizedApiName: 'complete-synthesis-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeSynthesisRun: completeSynthesisRun = {
  apiName: 'completeSynthesisRun',
  type: 'action',
  unsanitizedApiName: 'complete-synthesis-run',
  osdkMetadata: $osdkMetadata,
};
