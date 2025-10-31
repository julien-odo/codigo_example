
use anchor_lang::prelude::*;

#[account]
pub struct Counter {
	pub owner: Pubkey,
	pub count: u64,
	pub bump: u8,
}
