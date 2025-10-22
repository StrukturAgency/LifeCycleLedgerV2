use crate::*;
use anchor_lang::prelude::*;
use std::str::FromStr;

#[derive(Accounts)]
#[instruction(
	product_id: String,
	event_id: u64,
	event_type: String,
	description: String,
	location: String,
	metadata: String,
)]
pub struct UpdateLifecycleEvent<'info> {
	#[account(
		mut,
	)]
	pub fee_payer: Signer<'info>,

	#[account(
		mut,
		seeds = [
			b"product",
			product_id.as_bytes().as_ref(),
		],
		bump,
	)]
	pub product: Account<'info, Product>,

	#[account(
		init_if_needed,
		space=1356,
		payer=fee_payer,
		seeds = [
			b"lifecycle_event",
			product_id.as_bytes().as_ref(),
			event_id.to_le_bytes().as_ref(),
		],
		bump,
	)]
	pub lifecycle_event: Account<'info, LifecycleEvent>,

	pub responsible_party: Signer<'info>,

	pub system_program: Program<'info, System>,
}

/// Updates a lifecycle event for a product
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` product: [Product] Product account
/// 2. `[writable]` lifecycle_event: [LifecycleEvent] Lifecycle event account
/// 3. `[signer]` responsible_party: [AccountInfo] Party responsible for the event
/// 4. `[]` system_program: [AccountInfo] Auto-generated, for account initialization
///
/// Data:
/// - product_id: [String] Product identifier
/// - event_id: [u64] Unique identifier for the event
/// - event_type: [String] Type of lifecycle event
/// - description: [String] type
/// - location: [String] Location where the event occurred
/// - metadata: [String] Additional metadata for the event
pub fn handler(
	ctx: Context<UpdateLifecycleEvent>,
	product_id: String,
	event_id: u64,
	event_type: String,
	description: String,
	location: String,
	metadata: String,
) -> Result<()> {
    // Implement your business logic here...
	
	Ok(())
}
