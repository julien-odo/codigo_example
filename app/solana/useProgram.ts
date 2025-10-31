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
   * Initialize a new counter account
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` counter: {@link Counter} 
   * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
   * 3. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
   *
   * @returns {@link TransactionInstruction}
   */
  const initialize = useCallback(programClient.initialize, [])

  /**
   * Initialize a new counter account
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` counter: {@link Counter} 
   * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
   * 3. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const initializeSendAndConfirm = useCallback(async (
    args: Omit<programClient.InitializeArgs, "feePayer" | "owner"> & {
    signers: {
        feePayer: Keypair,
        owner: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.initializeSendAndConfirm(args, remainingAccounts)), [])

  /**
   * Increment the counter by 1
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` counter: {@link Counter} 
   * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
   *
   * @returns {@link TransactionInstruction}
   */
  const increment = useCallback(programClient.increment, [])

  /**
   * Increment the counter by 1
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` counter: {@link Counter} 
   * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const incrementSendAndConfirm = useCallback(async (
    args: Omit<programClient.IncrementArgs, "feePayer" | "owner"> & {
    signers: {
        feePayer: Keypair,
        owner: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.incrementSendAndConfirm(args, remainingAccounts)), [])

  /**
   * Decrement the counter by 1
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` counter: {@link Counter} 
   * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
   *
   * @returns {@link TransactionInstruction}
   */
  const decrement = useCallback(programClient.decrement, [])

  /**
   * Decrement the counter by 1
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` counter: {@link Counter} 
   * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const decrementSendAndConfirm = useCallback(async (
    args: Omit<programClient.DecrementArgs, "feePayer" | "owner"> & {
    signers: {
        feePayer: Keypair,
        owner: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.decrementSendAndConfirm(args, remainingAccounts)), [])

  /**
   * Reset the counter to 0
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` counter: {@link Counter} 
   * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
   *
   * @returns {@link TransactionInstruction}
   */
  const reset = useCallback(programClient.reset, [])

  /**
   * Reset the counter to 0
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` counter: {@link Counter} 
   * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const resetSendAndConfirm = useCallback(async (
    args: Omit<programClient.ResetArgs, "feePayer" | "owner"> & {
    signers: {
        feePayer: Keypair,
        owner: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.resetSendAndConfirm(args, remainingAccounts)), [])


  const getCounter = useCallback(programClient.getCounter, [])

  const deriveCounter = useCallback(programClient.deriveCounterPDA,[])

  return {
	programId,
    initialize,
    initializeSendAndConfirm,
    increment,
    incrementSendAndConfirm,
    decrement,
    decrementSendAndConfirm,
    reset,
    resetSendAndConfirm,
    getCounter,
    deriveCounter,
  };
};

export { useProgram };