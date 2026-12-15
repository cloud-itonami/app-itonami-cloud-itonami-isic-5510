import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillServiceRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    costAmount: {
      displayName: 'CostAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requestedAt: {
      displayName: 'RequestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestType: {
      displayName: 'RequestType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stayId: {
      displayName: 'StayId';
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
   * Marks a guest service request as fulfilled and optionally records any associated cost.
   */
  export interface Params {
    readonly costAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly requestType: ActionParam.PrimitiveType<'string'>;

    readonly stayId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a guest service request as fulfilled and optionally records any associated cost.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillServiceRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillServiceRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a guest service request as fulfilled and optionally records any associated cost.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [costAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"timestamp">} requestedAt
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"string">} requestType
 * @param {ActionParam.PrimitiveType<"string">} stayId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillServiceRequest extends ActionDefinition<fulfillServiceRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillServiceRequest';
    description: 'Marks a guest service request as fulfilled and optionally records any associated cost.';
    displayName: 'Fulfill Service Request';
    modifiedEntities: {
      ServiceRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillServiceRequest.ParamsDefinition;
    rid: 'ri.action.fulfill-service-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-service-request';

    signatures: fulfillServiceRequest.Signatures;
  };
  apiName: 'fulfillServiceRequest';
  type: 'action';
  unsanitizedApiName: 'fulfill-service-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillServiceRequest: fulfillServiceRequest = {
  apiName: 'fulfillServiceRequest',
  type: 'action',
  unsanitizedApiName: 'fulfill-service-request',
  osdkMetadata: $osdkMetadata,
};
