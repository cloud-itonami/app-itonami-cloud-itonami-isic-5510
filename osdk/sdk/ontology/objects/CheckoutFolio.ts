import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GuestStay } from './GuestStay.js';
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

export namespace CheckoutFolio {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'folioId'
    | 'governanceStatus'
    | 'isSettled'
    | 'settledAt'
    | 'stayId'
    | 'totalCharges'
    | 'totalPaid'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly stays: $SingleLinkAccessor<GuestStay>;
  }

  export interface Props {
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
     *   display name: 'FolioId'
     */
    readonly folioId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSettled'
     */
    readonly isSettled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettledAt'
     */
    readonly settledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StayId'
     */
    readonly stayId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalCharges'
     */
    readonly totalCharges: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalPaid'
     */
    readonly totalPaid: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CheckoutFolio, CheckoutFolio.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CheckoutFolio.Props = keyof CheckoutFolio.Props,
  > = $Osdk.Instance<CheckoutFolio, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CheckoutFolio.Props = keyof CheckoutFolio.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CheckoutFolio extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CheckoutFolio';
  primaryKeyApiName: 'folioId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CheckoutFolio.ObjectSet;
    props: CheckoutFolio.Props;
    linksType: CheckoutFolio.Links;
    strictProps: CheckoutFolio.StrictProps;
    requiredProps: 'folioId';
    apiName: 'CheckoutFolio';
    description: 'A financial folio record summarizing all charges and payments for a completed stay.';
    displayName: 'Checkout Folio';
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
      stays: $ObjectMetadata.Link<GuestStay, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'folioId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'FolioId'
       */
      folioId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSettled'
       */
      isSettled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettledAt'
       */
      settledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StayId'
       */
      stayId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalCharges'
       */
      totalCharges: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalPaid'
       */
      totalPaid: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.CheckoutFolio';
    status: 'ACTIVE';
    titleProperty: 'folioId';
    type: 'object';
    visibility: undefined;
  };
}

export const CheckoutFolio = {
  type: 'object',
  apiName: 'CheckoutFolio',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'folioId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CheckoutFolio',
  },
} satisfies CheckoutFolio & { internalDoNotUseMetadata: { rid: string } } as CheckoutFolio;
