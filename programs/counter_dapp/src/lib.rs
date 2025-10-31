
pub mod constants;
pub mod error;
pub mod instructions;
pub mod state;

use anchor_lang::prelude::*;
use std::str::FromStr;

pub use constants::*;
pub use instructions::*;
pub use state::*;
pub use error::*;

declare_id!("FdkkuAidzuMcnoTgMFLSt5FbSmZMznyUHC53FXgYVm7r");

#[program]
pub mod counter_dapp {
    use super::*;

/// Initialize a new counter account
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` counter: [Counter] 
/// 2. `[signer]` owner: [AccountInfo] The owner of the counter
/// 3. `[]` system_program: [AccountInfo] Auto-generated, for account initialization
	pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
		initialize::handler(ctx)
	}

/// Increment the counter by 1
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` counter: [Counter] 
/// 2. `[signer]` owner: [AccountInfo] The owner of the counter
	pub fn increment(ctx: Context<Increment>) -> Result<()> {
		increment::handler(ctx)
	}

/// Decrement the counter by 1
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` counter: [Counter] 
/// 2. `[signer]` owner: [AccountInfo] The owner of the counter
	pub fn decrement(ctx: Context<Decrement>) -> Result<()> {
		decrement::handler(ctx)
	}

/// Reset the counter to 0
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` counter: [Counter] 
/// 2. `[signer]` owner: [AccountInfo] The owner of the counter
	pub fn reset(ctx: Context<Reset>) -> Result<()> {
		reset::handler(ctx)
	}



}
