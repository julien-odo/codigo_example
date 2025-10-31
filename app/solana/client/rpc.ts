import BN from "bn.js";
import {
  AnchorProvider,
  type IdlAccounts,
  Program,
  web3,
} from "@coral-xyz/anchor";
import { MethodsBuilder } from "@coral-xyz/anchor/dist/cjs/program/namespace/methods";
import type { CounterDapp } from "../../../target/types/counter_dapp";
import idl from "../../../target/idl/counter_dapp.json";
import * as pda from "./pda";



let _program: Program<CounterDapp>;


export const initializeClient = (
    programId: web3.PublicKey,
    anchorProvider = AnchorProvider.env(),
) => {
    _program = new Program<CounterDapp>(
        idl as CounterDapp,
        anchorProvider,
    );


};

export type InitializeArgs = {
  feePayer: web3.PublicKey;
  owner: web3.PublicKey;
};

/**
 * ### Returns a {@link MethodsBuilder}
 * Initialize a new counter account
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` counter: {@link Counter} 
 * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
 * 3. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
 */
export const initializeBuilder = (
	args: InitializeArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<CounterDapp, never> => {
    const [counterPubkey] = pda.deriveCounterPDA({
        owner: args.owner,
    }, _program.programId);

  return _program
    .methods
    .initialize(

    )
    .accountsStrict({
      feePayer: args.feePayer,
      counter: counterPubkey,
      owner: args.owner,
      systemProgram: new web3.PublicKey("11111111111111111111111111111111"),
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
 * Initialize a new counter account
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` counter: {@link Counter} 
 * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
 * 3. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
 */
export const initialize = (
	args: InitializeArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    initializeBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
 * Initialize a new counter account
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` counter: {@link Counter} 
 * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
 * 3. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
 */
export const initializeSendAndConfirm = async (
  args: Omit<InitializeArgs, "feePayer" | "owner"> & {
    signers: {
      feePayer: web3.Signer,
      owner: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return initializeBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
      owner: args.signers.owner.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer, args.signers.owner])
    .rpc();
}

export type IncrementArgs = {
  feePayer: web3.PublicKey;
  owner: web3.PublicKey;
};

/**
 * ### Returns a {@link MethodsBuilder}
 * Increment the counter by 1
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` counter: {@link Counter} 
 * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
 */
export const incrementBuilder = (
	args: IncrementArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<CounterDapp, never> => {
    const [counterPubkey] = pda.deriveCounterPDA({
        owner: args.owner,
    }, _program.programId);

  return _program
    .methods
    .increment(

    )
    .accountsStrict({
      feePayer: args.feePayer,
      counter: counterPubkey,
      owner: args.owner,
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
 * Increment the counter by 1
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` counter: {@link Counter} 
 * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
 */
export const increment = (
	args: IncrementArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    incrementBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
 * Increment the counter by 1
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` counter: {@link Counter} 
 * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
 */
export const incrementSendAndConfirm = async (
  args: Omit<IncrementArgs, "feePayer" | "owner"> & {
    signers: {
      feePayer: web3.Signer,
      owner: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return incrementBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
      owner: args.signers.owner.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer, args.signers.owner])
    .rpc();
}

export type DecrementArgs = {
  feePayer: web3.PublicKey;
  owner: web3.PublicKey;
};

/**
 * ### Returns a {@link MethodsBuilder}
 * Decrement the counter by 1
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` counter: {@link Counter} 
 * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
 */
export const decrementBuilder = (
	args: DecrementArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<CounterDapp, never> => {
    const [counterPubkey] = pda.deriveCounterPDA({
        owner: args.owner,
    }, _program.programId);

  return _program
    .methods
    .decrement(

    )
    .accountsStrict({
      feePayer: args.feePayer,
      counter: counterPubkey,
      owner: args.owner,
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
 * Decrement the counter by 1
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` counter: {@link Counter} 
 * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
 */
export const decrement = (
	args: DecrementArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    decrementBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
 * Decrement the counter by 1
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` counter: {@link Counter} 
 * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
 */
export const decrementSendAndConfirm = async (
  args: Omit<DecrementArgs, "feePayer" | "owner"> & {
    signers: {
      feePayer: web3.Signer,
      owner: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return decrementBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
      owner: args.signers.owner.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer, args.signers.owner])
    .rpc();
}

export type ResetArgs = {
  feePayer: web3.PublicKey;
  owner: web3.PublicKey;
};

/**
 * ### Returns a {@link MethodsBuilder}
 * Reset the counter to 0
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` counter: {@link Counter} 
 * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
 */
export const resetBuilder = (
	args: ResetArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<CounterDapp, never> => {
    const [counterPubkey] = pda.deriveCounterPDA({
        owner: args.owner,
    }, _program.programId);

  return _program
    .methods
    .reset(

    )
    .accountsStrict({
      feePayer: args.feePayer,
      counter: counterPubkey,
      owner: args.owner,
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
 * Reset the counter to 0
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` counter: {@link Counter} 
 * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
 */
export const reset = (
	args: ResetArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    resetBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
 * Reset the counter to 0
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` counter: {@link Counter} 
 * 2. `[signer]` owner: {@link PublicKey} The owner of the counter
 */
export const resetSendAndConfirm = async (
  args: Omit<ResetArgs, "feePayer" | "owner"> & {
    signers: {
      feePayer: web3.Signer,
      owner: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return resetBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
      owner: args.signers.owner.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer, args.signers.owner])
    .rpc();
}

// Getters

export const getCounter = (
    publicKey: web3.PublicKey,
    commitment?: web3.Commitment
): Promise<IdlAccounts<CounterDapp>["counter"]> => _program.account.counter.fetch(publicKey, commitment);
