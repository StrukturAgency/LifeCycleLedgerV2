
use anchor_lang::prelude::*;

#[account]
pub struct LifecycleEvent {
	pub product_id: String,
	pub event_id: u64,
	pub event_type: String,
	pub description: String,
	pub timestamp: i64,
	pub location: String,
	pub responsible_party: Pubkey,
	pub metadata: String,
}
