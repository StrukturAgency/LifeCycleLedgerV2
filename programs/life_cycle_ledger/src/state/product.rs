
use anchor_lang::prelude::*;

#[account]
pub struct Product {
	pub product_id: String,
	pub name: String,
	pub description: String,
	pub owner: Pubkey,
	pub created_at: i64,
	pub updated_at: i64,
	pub is_active: bool,
}
