use crate::*;
use anchor_lang::prelude::*;
use std::str::FromStr;

#[derive(Accounts)]
pub struct Decrement<'info> {
	#[account(
		mut,
	)]
	pub fee_payer: Signer<'info>,

	#[account(
		mut,
		seeds = [
			b"counter",
			owner.key().as_ref(),
		],
		bump,
	)]
	pub counter: Account<'info, Counter>,

	pub owner: Signer<'info>,
}

/// Decrement the counter by 1
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` counter: [Counter] 
/// 2. `[signer]` owner: [AccountInfo] The owner of the counter
pub fn handler(
	ctx: Context<Decrement>,
) -> Result<()> {
    ctx.accounts.counter.count -= 1;
	
	Ok(())
}