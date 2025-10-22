import { AnchorProvider } from "@coral-xyz/anchor";
import {
  Keypair,
  PublicKey,
  type AccountMeta,
  type TransactionInstruction,
  type TransactionSignature,
} from "@solana/web3.js";
import { useCallback, useState, useEffect } from "react";
import { useConnection } from "@solana/wallet-adapter-react";
import * as programClient from "~/solana/client";

// Props interface for the useProgram hook
export interface UseProgramProps {
  // Optional override for the VITE_SOLANA_PROGRAM_ID env var
  programId?: string;
}

// Error structure returned from sendAndConfirmTx if transaction fails
type SendAndConfirmTxError = {
  message: string;
  logs: string[];
  stack: string | undefined;
};

// Result structure returned from sendAndConfirmTx
type SendAndConfirmTxResult = {
  // Signature of successful transaction
  signature?: string;

  // Error details if transaction fails
  error?: SendAndConfirmTxError;
};

// Helper function to send and confirm a transaction, with error handling
const sendAndConfirmTx = async (
  fn: () => Promise<TransactionSignature>,
): Promise<SendAndConfirmTxResult> => {
  try {
    const signature = await fn();
    return {
      signature,
    };
  } catch (e: any) {
    let message = `An unknown error occurred: ${e}`;
    let logs = [];
    let stack = "";

    if ("logs" in e && e.logs instanceof Array) {
      logs = e.logs;
    }

    if ("stack" in e) {
      stack = e.stack;
    }

    if ("message" in e) {
      message = e.message;
    }

    return {
      error: {
        logs,
        stack,
        message,
      },
    };
  }
};

const useProgram = (props?: UseProgramProps | undefined) => {
  const [programId, setProgramId] = useState<PublicKey|undefined>(undefined)
  const { connection } = useConnection();

  useEffect(() => {
    let prgId = import.meta.env.VITE_SOLANA_PROGRAM_ID as string | undefined;

    if (props?.programId) {
      prgId = props.programId;
    }

    if (!prgId) {
      throw new Error(
        "the program id must be provided either by the useProgram props or the env var VITE_SOLANA_PROGRAM_ID",
      );
    }

    const pid = new PublicKey(prgId)
    setProgramId(pid)
    programClient.initializeClient(pid, new AnchorProvider(connection));
  }, [props?.programId, connection.rpcEndpoint]);

  /**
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
   *
   * @returns {@link TransactionInstruction}
   */
  const registerProduct = useCallback(programClient.registerProduct, [])

  /**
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
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const registerProductSendAndConfirm = useCallback(async (
    args: Omit<programClient.RegisterProductArgs, "feePayer" | "owner"> & {
    signers: {
        feePayer: Keypair,
        owner: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.registerProductSendAndConfirm(args, remainingAccounts)), [])

  /**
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
   *
   * @returns {@link TransactionInstruction}
   */
  const updateLifecycleEvent = useCallback(programClient.updateLifecycleEvent, [])

  /**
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
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const updateLifecycleEventSendAndConfirm = useCallback(async (
    args: Omit<programClient.UpdateLifecycleEventArgs, "feePayer" | "responsibleParty"> & {
    signers: {
        feePayer: Keypair,
        responsibleParty: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.updateLifecycleEventSendAndConfirm(args, remainingAccounts)), [])

  /**
   * Retrieves product data including all lifecycle events and origin proofs
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} Auto-generated, default fee payer
   * 1. `[]` product: {@link Product} Product account to retrieve data from
   *
   * Data:
   * - product_id: {@link string} Product identifier
   *
   * @returns {@link TransactionInstruction}
   */
  const retrieveProductData = useCallback(programClient.retrieveProductData, [])

  /**
   * Retrieves product data including all lifecycle events and origin proofs
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} Auto-generated, default fee payer
   * 1. `[]` product: {@link Product} Product account to retrieve data from
   *
   * Data:
   * - product_id: {@link string} Product identifier
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const retrieveProductDataSendAndConfirm = useCallback(async (
    args: Omit<programClient.RetrieveProductDataArgs, "feePayer"> & {
    signers: {
        feePayer: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.retrieveProductDataSendAndConfirm(args, remainingAccounts)), [])

  /**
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
   *
   * @returns {@link TransactionInstruction}
   */
  const verifyOriginProof = useCallback(programClient.verifyOriginProof, [])

  /**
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
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const verifyOriginProofSendAndConfirm = useCallback(async (
    args: Omit<programClient.VerifyOriginProofArgs, "feePayer" | "issuer"> & {
    signers: {
        feePayer: Keypair,
        issuer: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.verifyOriginProofSendAndConfirm(args, remainingAccounts)), [])


  const getProduct = useCallback(programClient.getProduct, [])
  const getLifecycleEvent = useCallback(programClient.getLifecycleEvent, [])
  const getOriginProof = useCallback(programClient.getOriginProof, [])

  const deriveProduct = useCallback(programClient.deriveProductPDA,[])
  const deriveLifecycleEvent = useCallback(programClient.deriveLifecycleEventPDA,[])
  const deriveOriginProof = useCallback(programClient.deriveOriginProofPDA,[])

  return {
	programId,
    registerProduct,
    registerProductSendAndConfirm,
    updateLifecycleEvent,
    updateLifecycleEventSendAndConfirm,
    retrieveProductData,
    retrieveProductDataSendAndConfirm,
    verifyOriginProof,
    verifyOriginProofSendAndConfirm,
    getProduct,
    getLifecycleEvent,
    getOriginProof,
    deriveProduct,
    deriveLifecycleEvent,
    deriveOriginProof,
  };
};

export { useProgram };