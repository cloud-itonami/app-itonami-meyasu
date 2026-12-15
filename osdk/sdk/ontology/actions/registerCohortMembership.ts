import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCohortMembership {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cohortLabel: {
      displayName: 'CohortLabel';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    joinedAt: {
      displayName: 'JoinedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    membershipId: {
      displayName: 'MembershipId';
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
   * Registers a new cohort membership record linking a buyer cohort to the synthesis pipeline for integration testing.
   */
  export interface Params {
    readonly cohortLabel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly joinedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly memberCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly membershipId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new cohort membership record linking a buyer cohort to the synthesis pipeline for integration testing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCohortMembership.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCohortMembership.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new cohort membership record linking a buyer cohort to the synthesis pipeline for integration testing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cohortLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} joinedAt
 * @param {ActionParam.PrimitiveType<"integer">} [memberCount]
 * @param {ActionParam.PrimitiveType<"string">} membershipId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCohortMembership extends ActionDefinition<registerCohortMembership.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCohortMembership';
    description: 'Registers a new cohort membership record linking a buyer cohort to the synthesis pipeline for integration testing.';
    displayName: 'Register Cohort Membership';
    modifiedEntities: {
      CohortMembership: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCohortMembership.ParamsDefinition;
    rid: 'ri.action.register-cohort-membership';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-cohort-membership';

    signatures: registerCohortMembership.Signatures;
  };
  apiName: 'registerCohortMembership';
  type: 'action';
  unsanitizedApiName: 'register-cohort-membership';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCohortMembership: registerCohortMembership = {
  apiName: 'registerCohortMembership',
  type: 'action',
  unsanitizedApiName: 'register-cohort-membership',
  osdkMetadata: $osdkMetadata,
};
