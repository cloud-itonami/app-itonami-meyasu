import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishTransparencyCard {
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
   * Marks a buyer-transparency card as published, making it available in the wire/viz output artifacts.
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
     * Marks a buyer-transparency card as published, making it available in the wire/viz output artifacts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishTransparencyCard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishTransparencyCard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a buyer-transparency card as published, making it available in the wire/viz output artifacts.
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
export interface publishTransparencyCard extends ActionDefinition<publishTransparencyCard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishTransparencyCard';
    description: 'Marks a buyer-transparency card as published, making it available in the wire/viz output artifacts.';
    displayName: 'Publish Transparency Card';
    modifiedEntities: {
      BuyerTransparencyCard: {
        created: true;
        modified: false;
      };
    };
    parameters: publishTransparencyCard.ParamsDefinition;
    rid: 'ri.action.publish-transparency-card';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-transparency-card';

    signatures: publishTransparencyCard.Signatures;
  };
  apiName: 'publishTransparencyCard';
  type: 'action';
  unsanitizedApiName: 'publish-transparency-card';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishTransparencyCard: publishTransparencyCard = {
  apiName: 'publishTransparencyCard',
  type: 'action',
  unsanitizedApiName: 'publish-transparency-card',
  osdkMetadata: $osdkMetadata,
};
