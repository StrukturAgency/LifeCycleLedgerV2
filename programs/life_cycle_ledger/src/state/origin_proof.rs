
use anchor_lang::prelude::*;

#[account]
pub struct OriginProof {
	pub product_id: String,
	pub proof_id: u64,
	pub proof_type: String,
	pub description: String,
	pub timestamp: i64,
	pub issuer: Pubkey,
	pub verification_status: u8,
	pub metadata: String,
}
