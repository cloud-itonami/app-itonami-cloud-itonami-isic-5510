import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmGuestStay {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkInDate: {
      displayName: 'CheckInDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkOutDate: {
      displayName: 'CheckOutDate';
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
    guestName: {
      displayName: 'GuestName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    roomNumber: {
      displayName: 'RoomNumber';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stayId: {
      displayName: 'StayId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitId: {
      displayName: 'UnitId';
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
   * Marks a guest stay as confirmed, triggering room assignment and pre-arrival housekeeping scheduling.
   */
  export interface Params {
    readonly checkInDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkOutDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guestName: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly roomNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly stayId: ActionParam.PrimitiveType<'string'>;

    readonly unitId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a guest stay as confirmed, triggering room assignment and pre-arrival housekeeping scheduling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmGuestStay.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmGuestStay.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a guest stay as confirmed, triggering room assignment and pre-arrival housekeeping scheduling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkInDate
 * @param {ActionParam.PrimitiveType<"timestamp">} checkOutDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guestName
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} [roomNumber]
 * @param {ActionParam.PrimitiveType<"string">} stayId
 * @param {ActionParam.PrimitiveType<"string">} [unitId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmGuestStay extends ActionDefinition<confirmGuestStay.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmGuestStay';
    description: 'Marks a guest stay as confirmed, triggering room assignment and pre-arrival housekeeping scheduling.';
    displayName: 'Confirm Guest Stay';
    modifiedEntities: {
      GuestStay: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmGuestStay.ParamsDefinition;
    rid: 'ri.action.confirm-guest-stay';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-guest-stay';

    signatures: confirmGuestStay.Signatures;
  };
  apiName: 'confirmGuestStay';
  type: 'action';
  unsanitizedApiName: 'confirm-guest-stay';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmGuestStay: confirmGuestStay = {
  apiName: 'confirmGuestStay',
  type: 'action',
  unsanitizedApiName: 'confirm-guest-stay',
  osdkMetadata: $osdkMetadata,
};
