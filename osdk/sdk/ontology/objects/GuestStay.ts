import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HousekeepingTask } from './HousekeepingTask.js';
import type { ServiceRequest } from './ServiceRequest.js';
import type { PropertyUnit } from './PropertyUnit.js';
import type { CheckoutFolio } from './CheckoutFolio.js';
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

export namespace GuestStay {
  export type PropertyKeys =
    | 'checkInDate'
    | 'checkOutDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'guestName'
    | 'isConfirmed'
    | 'roomNumber'
    | 'stayId'
    | 'unitId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly folio: CheckoutFolio.ObjectSet;
    readonly housekeepingTasks: HousekeepingTask.ObjectSet;
    readonly propertyUnit: $SingleLinkAccessor<PropertyUnit>;
    readonly serviceRequests: ServiceRequest.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckInDate'
     */
    readonly checkInDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckOutDate'
     */
    readonly checkOutDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GuestName'
     */
    readonly guestName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConfirmed'
     */
    readonly isConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoomNumber'
     */
    readonly roomNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StayId'
     */
    readonly stayId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UnitId'
     */
    readonly unitId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GuestStay, GuestStay.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GuestStay.Props = keyof GuestStay.Props,
  > = $Osdk.Instance<GuestStay, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GuestStay.Props = keyof GuestStay.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GuestStay extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GuestStay';
  primaryKeyApiName: 'stayId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GuestStay.ObjectSet;
    props: GuestStay.Props;
    linksType: GuestStay.Links;
    strictProps: GuestStay.StrictProps;
    requiredProps: 'stayId';
    apiName: 'GuestStay';
    description: 'A booked stay record for a guest at a small property, tracking intake through checkout.';
    displayName: 'Guest Stay';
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
      folio: $ObjectMetadata.Link<CheckoutFolio, true>;
      housekeepingTasks: $ObjectMetadata.Link<HousekeepingTask, true>;
      propertyUnit: $ObjectMetadata.Link<PropertyUnit, false>;
      serviceRequests: $ObjectMetadata.Link<ServiceRequest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stayId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckInDate'
       */
      checkInDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckOutDate'
       */
      checkOutDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GuestName'
       */
      guestName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConfirmed'
       */
      isConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoomNumber'
       */
      roomNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StayId'
       */
      stayId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitId'
       */
      unitId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.GuestStay';
    status: 'ACTIVE';
    titleProperty: 'stayId';
    type: 'object';
    visibility: undefined;
  };
}

export const GuestStay = {
  type: 'object',
  apiName: 'GuestStay',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stayId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GuestStay',
  },
} satisfies GuestStay & { internalDoNotUseMetadata: { rid: string } } as GuestStay;
