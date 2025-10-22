import BN from "bn.js";
import {
  AnchorProvider,
  type IdlAccounts,
  Program,
  web3,
} from "@coral-xyz/anchor";
import { MethodsBuilder } from "@coral-xyz/anchor/dist/cjs/program/namespace/methods";
import type { LifeCycleLedger } from "../../../target/types/life_cycle_ledger";
import idl from "../../../target/idl/life_cycle_ledger.json";
import * as pda from "./pda";



let _program: Program<LifeCycleLedger>;


export const initializeClient = (
    programId: web3.PublicKey,
    anchorProvider = AnchorProvider.env(),
) => {
    _program = new Program<LifeCycleLedger>(
        idl as LifeCycleLedger,
        anchorProvider,
    );


};

export type RegisterProductArgs = {
  feePayer: web3.PublicKey;
  owner: web3.PublicKey;
  productId: string;
  name: string;
  description: string;
};

/**
 * ### Returns a {@link MethodsBuilder}
 * Registers a new product in the lifecycle ledger
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` product: {@link Product} Product account to be created
 * 2. `[signer]` owner: {@link PublicKey} Owner of the product
 * 3. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
 *
 * Data:
 * - product_id: {@link string} Unique identifier for the product
 * - name: {@link string} Name of the product
 * - description: {@link string} type
 */
export const registerProductBuilder = (
	args: RegisterProductArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<LifeCycleLedger, never> => {
    const [productPubkey] = pda.deriveProductPDA({
        productId: args.productId,
    }, _program.programId);

  return _program
    .methods
    .registerProduct(
      args.productId,
      args.name,
      args.description,
    )
    .accountsStrict({
      feePayer: args.feePayer,
      product: productPubkey,
      owner: args.owner,
      systemProgram: new web3.PublicKey("11111111111111111111111111111111"),
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
 * Registers a new product in the lifecycle ledger
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` product: {@link Product} Product account to be created
 * 2. `[signer]` owner: {@link PublicKey} Owner of the product
 * 3. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
 *
 * Data:
 * - product_id: {@link string} Unique identifier for the product
 * - name: {@link string} Name of the product
 * - description: {@link string} type
 */
export const registerProduct = (
	args: RegisterProductArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    registerProductBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
 * Registers a new product in the lifecycle ledger
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` product: {@link Product} Product account to be created
 * 2. `[signer]` owner: {@link PublicKey} Owner of the product
 * 3. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
 *
 * Data:
 * - product_id: {@link string} Unique identifier for the product
 * - name: {@link string} Name of the product
 * - description: {@link string} type
 */
export const registerProductSendAndConfirm = async (
  args: Omit<RegisterProductArgs, "feePayer" | "owner"> & {
    signers: {
      feePayer: web3.Signer,
      owner: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return registerProductBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
      owner: args.signers.owner.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer, args.signers.owner])
    .rpc();
}

export type UpdateLifecycleEventArgs = {
  feePayer: web3.PublicKey;
  responsibleParty: web3.PublicKey;
  productId: string;
  eventId: bigint;
  eventType: string;
  description: string;
  location: string;
  metadata: string;
};

/**
 * ### Returns a {@link MethodsBuilder}
 * Updates a lifecycle event for a product
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` product: {@link Product} Product account
 * 2. `[writable]` lifecycle_event: {@link LifecycleEvent} Lifecycle event account
 * 3. `[signer]` responsible_party: {@link PublicKey} Party responsible for the event
 * 4. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
 *
 * Data:
 * - product_id: {@link string} Product identifier
 * - event_id: {@link BigInt} Unique identifier for the event
 * - event_type: {@link string} Type of lifecycle event
 * - description: {@link string} type
 * - location: {@link string} Location where the event occurred
 * - metadata: {@link string} Additional metadata for the event
 */
export const updateLifecycleEventBuilder = (
	args: UpdateLifecycleEventArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<LifeCycleLedger, never> => {
    const [productPubkey] = pda.deriveProductPDA({
        productId: args.productId,
    }, _program.programId);
    const [lifecycleEventPubkey] = pda.deriveLifecycleEventPDA({
        productId: args.productId,
        eventId: args.eventId,
    }, _program.programId);

  return _program
    .methods
    .updateLifecycleEvent(
      args.productId,
      new BN(args.eventId.toString()),
      args.eventType,
      args.description,
      args.location,
      args.metadata,
    )
    .accountsStrict({
      feePayer: args.feePayer,
      product: productPubkey,
      lifecycleEvent: lifecycleEventPubkey,
      responsibleParty: args.responsibleParty,
      systemProgram: new web3.PublicKey("11111111111111111111111111111111"),
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
 * Updates a lifecycle event for a product
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` product: {@link Product} Product account
 * 2. `[writable]` lifecycle_event: {@link LifecycleEvent} Lifecycle event account
 * 3. `[signer]` responsible_party: {@link PublicKey} Party responsible for the event
 * 4. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
 *
 * Data:
 * - product_id: {@link string} Product identifier
 * - event_id: {@link BigInt} Unique identifier for the event
 * - event_type: {@link string} Type of lifecycle event
 * - description: {@link string} type
 * - location: {@link string} Location where the event occurred
 * - metadata: {@link string} Additional metadata for the event
 */
export const updateLifecycleEvent = (
	args: UpdateLifecycleEventArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    updateLifecycleEventBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
 * Updates a lifecycle event for a product
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` product: {@link Product} Product account
 * 2. `[writable]` lifecycle_event: {@link LifecycleEvent} Lifecycle event account
 * 3. `[signer]` responsible_party: {@link PublicKey} Party responsible for the event
 * 4. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
 *
 * Data:
 * - product_id: {@link string} Product identifier
 * - event_id: {@link BigInt} Unique identifier for the event
 * - event_type: {@link string} Type of lifecycle event
 * - description: {@link string} type
 * - location: {@link string} Location where the event occurred
 * - metadata: {@link string} Additional metadata for the event
 */
export const updateLifecycleEventSendAndConfirm = async (
  args: Omit<UpdateLifecycleEventArgs, "feePayer" | "responsibleParty"> & {
    signers: {
      feePayer: web3.Signer,
      responsibleParty: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return updateLifecycleEventBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
      responsibleParty: args.signers.responsibleParty.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer, args.signers.responsibleParty])
    .rpc();
}

export type RetrieveProductDataArgs = {
  feePayer: web3.PublicKey;
  productId: string;
};

/**
 * ### Returns a {@link MethodsBuilder}
 * Retrieves product data including all lifecycle events and origin proofs
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} Auto-generated, default fee payer
 * 1. `[]` product: {@link Product} Product account to retrieve data from
 *
 * Data:
 * - product_id: {@link string} Product identifier
 */
export const retrieveProductDataBuilder = (
	args: RetrieveProductDataArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<LifeCycleLedger, never> => {
    const [productPubkey] = pda.deriveProductPDA({
        productId: args.productId,
    }, _program.programId);

  return _program
    .methods
    .retrieveProductData(
      args.productId,
    )
    .accountsStrict({
      feePayer: args.feePayer,
      product: productPubkey,
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
 * Retrieves product data including all lifecycle events and origin proofs
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} Auto-generated, default fee payer
 * 1. `[]` product: {@link Product} Product account to retrieve data from
 *
 * Data:
 * - product_id: {@link string} Product identifier
 */
export const retrieveProductData = (
	args: RetrieveProductDataArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    retrieveProductDataBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
 * Retrieves product data including all lifecycle events and origin proofs
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} Auto-generated, default fee payer
 * 1. `[]` product: {@link Product} Product account to retrieve data from
 *
 * Data:
 * - product_id: {@link string} Product identifier
 */
export const retrieveProductDataSendAndConfirm = async (
  args: Omit<RetrieveProductDataArgs, "feePayer"> & {
    signers: {
      feePayer: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return retrieveProductDataBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer])
    .rpc();
}

export type VerifyOriginProofArgs = {
  feePayer: web3.PublicKey;
  issuer: web3.PublicKey;
  productId: string;
  proofId: bigint;
  verificationStatus: number;
};

/**
 * ### Returns a {@link MethodsBuilder}
 * Verifies an origin proof for a product
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[]` product: {@link Product} Product account
 * 2. `[writable]` origin_proof: {@link OriginProof} Origin proof account to verify
 * 3. `[signer]` issuer: {@link PublicKey} Issuer of the proof
 *
 * Data:
 * - product_id: {@link string} Product identifier
 * - proof_id: {@link BigInt} Unique identifier for the proof
 * - verification_status: {@link number} Verification status (0 = pending, 1 = verified, 2 = rejected)
 */
export const verifyOriginProofBuilder = (
	args: VerifyOriginProofArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<LifeCycleLedger, never> => {
    const [productPubkey] = pda.deriveProductPDA({
        productId: args.productId,
    }, _program.programId);
    const [originProofPubkey] = pda.deriveOriginProofPDA({
        productId: args.productId,
        proofId: args.proofId,
    }, _program.programId);

  return _program
    .methods
    .verifyOriginProof(
      args.productId,
      new BN(args.proofId.toString()),
      args.verificationStatus,
    )
    .accountsStrict({
      feePayer: args.feePayer,
      product: productPubkey,
      originProof: originProofPubkey,
      issuer: args.issuer,
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
 * Verifies an origin proof for a product
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[]` product: {@link Product} Product account
 * 2. `[writable]` origin_proof: {@link OriginProof} Origin proof account to verify
 * 3. `[signer]` issuer: {@link PublicKey} Issuer of the proof
 *
 * Data:
 * - product_id: {@link string} Product identifier
 * - proof_id: {@link BigInt} Unique identifier for the proof
 * - verification_status: {@link number} Verification status (0 = pending, 1 = verified, 2 = rejected)
 */
export const verifyOriginProof = (
	args: VerifyOriginProofArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    verifyOriginProofBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
 * Verifies an origin proof for a product
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[]` product: {@link Product} Product account
 * 2. `[writable]` origin_proof: {@link OriginProof} Origin proof account to verify
 * 3. `[signer]` issuer: {@link PublicKey} Issuer of the proof
 *
 * Data:
 * - product_id: {@link string} Product identifier
 * - proof_id: {@link BigInt} Unique identifier for the proof
 * - verification_status: {@link number} Verification status (0 = pending, 1 = verified, 2 = rejected)
 */
export const verifyOriginProofSendAndConfirm = async (
  args: Omit<VerifyOriginProofArgs, "feePayer" | "issuer"> & {
    signers: {
      feePayer: web3.Signer,
      issuer: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return verifyOriginProofBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
      issuer: args.signers.issuer.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer, args.signers.issuer])
    .rpc();
}

// Getters

export const getProduct = (
    publicKey: web3.PublicKey,
    commitment?: web3.Commitment
): Promise<IdlAccounts<LifeCycleLedger>["product"]> => _program.account.product.fetch(publicKey, commitment);

export const getLifecycleEvent = (
    publicKey: web3.PublicKey,
    commitment?: web3.Commitment
): Promise<IdlAccounts<LifeCycleLedger>["lifecycleEvent"]> => _program.account.lifecycleEvent.fetch(publicKey, commitment);

export const getOriginProof = (
    publicKey: web3.PublicKey,
    commitment?: web3.Commitment
): Promise<IdlAccounts<LifeCycleLedger>["originProof"]> => _program.account.originProof.fetch(publicKey, commitment);
