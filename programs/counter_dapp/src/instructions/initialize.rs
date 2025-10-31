use crate::*;
use anchor_lang::prelude::*;
use std::str::FromStr;

#[derive(Accounts)]
pub struct Initialize<'info> {
	#[account(
		mut
	)]
	pub fee_payer: Signer<'info>,

	#[account(
		init,
		space=49,
		payer=fee_payer,
		seeds = [
			b"counter",
			owner.key().as_ref(),
		],
		bump,
	)]
	pub counter: Account<'info, Counter>,

	pub owner: Signer<'info>,

	pub system_program: Program<'info, System>,
}

/// Initialize a new counter account
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` counter: [Counter] 
/// 2. `[signer]` owner: [AccountInfo] The owner of the counter
/// 3. `[]` system_program: [AccountInfo] Auto-generated, for account initialization
pub fn handler(
	ctx: Context<Initialize>,
) -> Result<()> {
    ctx.accounts.counter.owner = ctx.accounts.owner.key();
    ctx.accounts.counter.count = 0;
    ctx.accounts.counter.bump = ctx.bumps.counter;
	
	Ok(())
}