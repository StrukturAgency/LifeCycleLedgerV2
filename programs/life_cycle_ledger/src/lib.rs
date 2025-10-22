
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

declare_id!("EUJnEzqCERSmxMTj6t5nsYJTa5Ldt2ELdUT4jf65iYMb");

#[program]
pub mod life_cycle_ledger {
    use super::*;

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
	pub fn register_product(ctx: Context<RegisterProduct>, product_id: String, name: String, description: String) -> Result<()> {
		register_product::handler(ctx, product_id, name, description)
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
	pub fn update_lifecycle_event(ctx: Context<UpdateLifecycleEvent>, product_id: String, event_id: u64, event_type: String, description: String, location: String, metadata: String) -> Result<()> {
		update_lifecycle_event::handler(ctx, product_id, event_id, event_type, description, location, metadata)
	}

/// Retrieves product data including all lifecycle events and origin proofs
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] Auto-generated, default fee payer
/// 1. `[]` product: [Product] Product account to retrieve data from
///
/// Data:
/// - product_id: [String] Product identifier
	pub fn retrieve_product_data(ctx: Context<RetrieveProductData>, product_id: String) -> Result<()> {
		retrieve_product_data::handler(ctx, product_id)
	}

/// Verifies an origin proof for a product
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[]` product: [Product] Product account
/// 2. `[writable]` origin_proof: [OriginProof] Origin proof account to verify
/// 3. `[signer]` issuer: [AccountInfo] Issuer of the proof
///
/// Data:
/// - product_id: [String] Product identifier
/// - proof_id: [u64] Unique identifier for the proof
/// - verification_status: [u8] Verification status (0 = pending, 1 = verified, 2 = rejected)
	pub fn verify_origin_proof(ctx: Context<VerifyOriginProof>, product_id: String, proof_id: u64, verification_status: u8) -> Result<()> {
		verify_origin_proof::handler(ctx, product_id, proof_id, verification_status)
	}



}
