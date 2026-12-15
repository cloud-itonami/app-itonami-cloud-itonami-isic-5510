import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleCheckoutFolio {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    folioId: {
      displayName: 'FolioId';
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
    isSettled: {
      displayName: 'IsSettled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    stayId: {
      displayName: 'StayId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCharges: {
      displayName: 'TotalCharges';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalPaid: {
      displayName: 'TotalPaid';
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
   * Finalizes and settles the financial folio for a completed guest stay.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly folioId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSettled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly stayId: ActionParam.PrimitiveType<'string'>;

    readonly totalCharges: ActionParam.PrimitiveType<'double'>;

    readonly totalPaid: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes and settles the financial folio for a completed guest stay.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleCheckoutFolio.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleCheckoutFolio.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes and settles the financial folio for a completed guest stay.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} folioId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSettled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} stayId
 * @param {ActionParam.PrimitiveType<"double">} totalCharges
 * @param {ActionParam.PrimitiveType<"double">} totalPaid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleCheckoutFolio extends ActionDefinition<settleCheckoutFolio.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleCheckoutFolio';
    description: 'Finalizes and settles the financial folio for a completed guest stay.';
    displayName: 'Settle Checkout Folio';
    modifiedEntities: {
      CheckoutFolio: {
        created: true;
        modified: false;
      };
    };
    parameters: settleCheckoutFolio.ParamsDefinition;
    rid: 'ri.action.settle-checkout-folio';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-checkout-folio';

    signatures: settleCheckoutFolio.Signatures;
  };
  apiName: 'settleCheckoutFolio';
  type: 'action';
  unsanitizedApiName: 'settle-checkout-folio';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleCheckoutFolio: settleCheckoutFolio = {
  apiName: 'settleCheckoutFolio',
  type: 'action',
  unsanitizedApiName: 'settle-checkout-folio',
  osdkMetadata: $osdkMetadata,
};
