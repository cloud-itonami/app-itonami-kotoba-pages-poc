import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace pinIpfsArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cid: {
      displayName: 'Cid';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    mimeType: {
      displayName: 'MimeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pinnedAt: {
      displayName: 'PinnedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sizeBytes: {
      displayName: 'SizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Pins an IPFS artifact to ensure persistent storage on the network.
   */
  export interface Params {
    readonly cid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mimeType: ActionParam.PrimitiveType<'string'>;

    readonly pinnedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pins an IPFS artifact to ensure persistent storage on the network.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: pinIpfsArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pinIpfsArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Pins an IPFS artifact to ensure persistent storage on the network.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} mimeType
 * @param {ActionParam.PrimitiveType<"timestamp">} [pinnedAt]
 * @param {ActionParam.PrimitiveType<"integer">} sizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface pinIpfsArtifact extends ActionDefinition<pinIpfsArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pinIpfsArtifact';
    description: 'Pins an IPFS artifact to ensure persistent storage on the network.';
    displayName: 'Pin IPFS Artifact';
    modifiedEntities: {
      IpfsArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: pinIpfsArtifact.ParamsDefinition;
    rid: 'ri.action.pin-ipfs-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pin-ipfs-artifact';

    signatures: pinIpfsArtifact.Signatures;
  };
  apiName: 'pinIpfsArtifact';
  type: 'action';
  unsanitizedApiName: 'pin-ipfs-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const pinIpfsArtifact: pinIpfsArtifact = {
  apiName: 'pinIpfsArtifact',
  type: 'action',
  unsanitizedApiName: 'pin-ipfs-artifact',
  osdkMetadata: $osdkMetadata,
};
