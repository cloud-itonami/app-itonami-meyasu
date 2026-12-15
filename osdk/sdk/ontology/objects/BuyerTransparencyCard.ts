import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MitooshiForecastBand } from './MitooshiForecastBand.js';
import type { SynthesisPipelineRun } from './SynthesisPipelineRun.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace BuyerTransparencyCard {
  export type PropertyKeys =
    | 'bandId'
    | 'cardId'
    | 'cardVersion'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'isPublished'
    | 'resilienceScore'
    | 'runId'
    | 'spreadRatio'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly producingRun: $SingleLinkAccessor<SynthesisPipelineRun>;
    readonly sourceBand: $SingleLinkAccessor<MitooshiForecastBand>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BandId'
     */
    readonly bandId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CardId'
     */
    readonly cardId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CardVersion'
     */
    readonly cardVersion: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResilienceScore'
     */
    readonly resilienceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpreadRatio'
     */
    readonly spreadRatio: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BuyerTransparencyCard, BuyerTransparencyCard.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BuyerTransparencyCard.Props = keyof BuyerTransparencyCard.Props,
  > = $Osdk.Instance<BuyerTransparencyCard, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BuyerTransparencyCard.Props = keyof BuyerTransparencyCard.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BuyerTransparencyCard extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BuyerTransparencyCard';
  primaryKeyApiName: 'cardId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BuyerTransparencyCard.ObjectSet;
    props: BuyerTransparencyCard.Props;
    linksType: BuyerTransparencyCard.Links;
    strictProps: BuyerTransparencyCard.StrictProps;
    requiredProps: 'cardId';
    apiName: 'BuyerTransparencyCard';
    description: 'A synthesized card fusing Kakaku observations with Mitooshi forecast bands to present price-spread and supply-resilience context to buyers without emitting trade recommendations.';
    displayName: 'Buyer Transparency Card';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      producingRun: $ObjectMetadata.Link<SynthesisPipelineRun, false>;
      sourceBand: $ObjectMetadata.Link<MitooshiForecastBand, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cardId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BandId'
       */
      bandId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CardId'
       */
      cardId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CardVersion'
       */
      cardVersion: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResilienceScore'
       */
      resilienceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpreadRatio'
       */
      spreadRatio: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BuyerTransparencyCard';
    status: 'ACTIVE';
    titleProperty: 'cardId';
    type: 'object';
    visibility: undefined;
  };
}

export const BuyerTransparencyCard = {
  type: 'object',
  apiName: 'BuyerTransparencyCard',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cardId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BuyerTransparencyCard',
  },
} satisfies BuyerTransparencyCard & { internalDoNotUseMetadata: { rid: string } } as BuyerTransparencyCard;
