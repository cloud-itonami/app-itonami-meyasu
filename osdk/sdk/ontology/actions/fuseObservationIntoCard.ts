import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fuseObservationIntoCard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bandId: {
      displayName: 'BandId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cardId: {
      displayName: 'CardId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cardVersion: {
      displayName: 'CardVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resilienceScore: {
      displayName: 'ResilienceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    spreadRatio: {
      displayName: 'SpreadRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Synthesizes a new buyer-transparency card by fusing a Kakaku observation with its associated Mitooshi forecast band, computing spread ratio and resilience score.
   */
  export interface Params {
    readonly bandId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cardId: ActionParam.PrimitiveType<'string'>;

    readonly cardVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resilienceScore: ActionParam.PrimitiveType<'double'>;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly spreadRatio: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synthesizes a new buyer-transparency card by fusing a Kakaku observation with its associated Mitooshi forecast band, computing spread ratio and resilience score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fuseObservationIntoCard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fuseObservationIntoCard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synthesizes a new buyer-transparency card by fusing a Kakaku observation with its associated Mitooshi forecast band, computing spread ratio and resilience score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bandId]
 * @param {ActionParam.PrimitiveType<"string">} cardId
 * @param {ActionParam.PrimitiveType<"integer">} [cardVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"double">} resilienceScore
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"double">} spreadRatio
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fuseObservationIntoCard extends ActionDefinition<fuseObservationIntoCard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fuseObservationIntoCard';
    description: 'Synthesizes a new buyer-transparency card by fusing a Kakaku observation with its associated Mitooshi forecast band, computing spread ratio and resilience score.';
    displayName: 'Fuse Observation into Card';
    modifiedEntities: {
      BuyerTransparencyCard: {
        created: true;
        modified: false;
      };
    };
    parameters: fuseObservationIntoCard.ParamsDefinition;
    rid: 'ri.action.fuse-observation-into-card';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fuse-observation-into-card';

    signatures: fuseObservationIntoCard.Signatures;
  };
  apiName: 'fuseObservationIntoCard';
  type: 'action';
  unsanitizedApiName: 'fuse-observation-into-card';
  osdkMetadata: typeof $osdkMetadata;
}

export const fuseObservationIntoCard: fuseObservationIntoCard = {
  apiName: 'fuseObservationIntoCard',
  type: 'action',
  unsanitizedApiName: 'fuse-observation-into-card',
  osdkMetadata: $osdkMetadata,
};
