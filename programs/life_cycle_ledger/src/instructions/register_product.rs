use crate::*;
use anchor_lang::prelude::*;
use std::str::FromStr;

#[derive(Accounts)]
#[instruction(
	product_id: String,
	name: String,
	description: String,
)]
pub struct RegisterProduct<'info> {
	#[account(
		mut,
	)]
	pub fee_payer: Signer<'info>,

	#[account(
		init,
		space=773,
		payer=fee_payer,
		seeds = [
			b"product",
			product_id.as_bytes().as_ref(),
		],
		bump,
	)]
	pub product: Account<'info, Product>,

	pub owner: Signer<'info>,

	pub system_program: Program<'info, System>,
}

/// Registers a new product in the lifecycle ledger
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` product: [Product] Product account to be created
/// 2. `[signer]` owner: [AccountInfo] Owner of the product
/// 3. `[]` system_program: [AccountInfo] Auto-generated, for account initialization
///
/// Data:
/// - product_id: [String] Unique identifier for the product
/// - name: [String] Name of the product
/// - description: [String] type
pub fn handler(
	ctx: Context<RegisterProduct>,
	product_id: String,
	name: String,
	description: String,
) -> Result<()> {
    // Implement your business logic here...
	
	Ok(())
}
