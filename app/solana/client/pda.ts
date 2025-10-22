import {PublicKey} from "@solana/web3.js";
import BN from "bn.js";

export type ProductSeeds = {
    productId: string, 
};

export const deriveProductPDA = (
    seeds: ProductSeeds,
    programId: PublicKey
): [PublicKey, number] => {
    return PublicKey.findProgramAddressSync(
        [
            Buffer.from("product"),
            Buffer.from(seeds.productId, "utf8"),
        ],
        programId,
    )
};

export type LifecycleEventSeeds = {
    productId: string, 
    eventId: bigint, 
};

export const deriveLifecycleEventPDA = (
    seeds: LifecycleEventSeeds,
    programId: PublicKey
): [PublicKey, number] => {
    return PublicKey.findProgramAddressSync(
        [
            Buffer.from("lifecycle_event"),
            Buffer.from(seeds.productId, "utf8"),
            Buffer.from(Buffer.from(new BN(seeds.eventId.toString()).toArray("le", 8))),
        ],
        programId,
    )
};

export type OriginProofSeeds = {
    productId: string, 
    proofId: bigint, 
};

export const deriveOriginProofPDA = (
    seeds: OriginProofSeeds,
    programId: PublicKey
): [PublicKey, number] => {
    return PublicKey.findProgramAddressSync(
        [
            Buffer.from("origin_proof"),
            Buffer.from(seeds.productId, "utf8"),
            Buffer.from(Buffer.from(new BN(seeds.proofId.toString()).toArray("le", 8))),
        ],
        programId,
    )
};

