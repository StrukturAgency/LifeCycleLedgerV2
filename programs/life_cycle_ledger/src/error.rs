

use anchor_lang::prelude::*;

#[error_code]
pub enum LifeCycleLedgerError {
	#[msg("Product not found")]
	ProductNotFound,
	#[msg("Product already exists")]
	ProductAlreadyExists,
	#[msg("Unauthorized access to product")]
	UnauthorizedAccess,
	#[msg("Invalid event ID")]
	InvalidEventId,
	#[msg("Invalid proof ID")]
	InvalidProofId,
	#[msg("Invalid verification status")]
	InvalidVerificationStatus,
}
