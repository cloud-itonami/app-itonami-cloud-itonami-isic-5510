import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeHousekeepingTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedStaff: {
      displayName: 'AssignedStaff';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    roomNumber: {
      displayName: 'RoomNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stayId: {
      displayName: 'StayId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    taskId: {
      displayName: 'TaskId';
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
   * Records the completion of a housekeeping task and updates room availability status.
   */
  export interface Params {
    readonly assignedStaff?: ActionParam.PrimitiveType<'string'> | null;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted: ActionParam.PrimitiveType<'boolean'>;

    readonly priority: ActionParam.PrimitiveType<'integer'>;

    readonly roomNumber: ActionParam.PrimitiveType<'string'>;

    readonly stayId?: ActionParam.PrimitiveType<'string'> | null;

    readonly taskId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the completion of a housekeeping task and updates room availability status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeHousekeepingTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeHousekeepingTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the completion of a housekeeping task and updates room availability status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedStaff]
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCompleted
 * @param {ActionParam.PrimitiveType<"integer">} priority
 * @param {ActionParam.PrimitiveType<"string">} roomNumber
 * @param {ActionParam.PrimitiveType<"string">} [stayId]
 * @param {ActionParam.PrimitiveType<"string">} taskId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeHousekeepingTask extends ActionDefinition<completeHousekeepingTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeHousekeepingTask';
    description: 'Records the completion of a housekeeping task and updates room availability status.';
    displayName: 'Complete Housekeeping Task';
    modifiedEntities: {
      HousekeepingTask: {
        created: true;
        modified: false;
      };
    };
    parameters: completeHousekeepingTask.ParamsDefinition;
    rid: 'ri.action.complete-housekeeping-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-housekeeping-task';

    signatures: completeHousekeepingTask.Signatures;
  };
  apiName: 'completeHousekeepingTask';
  type: 'action';
  unsanitizedApiName: 'complete-housekeeping-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeHousekeepingTask: completeHousekeepingTask = {
  apiName: 'completeHousekeepingTask',
  type: 'action',
  unsanitizedApiName: 'complete-housekeeping-task',
  osdkMetadata: $osdkMetadata,
};
