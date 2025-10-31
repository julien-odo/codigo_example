import {PublicKey} from "@solana/web3.js";
import BN from "bn.js";

export type CounterSeeds = {
    owner: PublicKey, 
};

export const deriveCounterPDA = (
    seeds: CounterSeeds,
    programId: PublicKey
): [PublicKey, number] => {
    return PublicKey.findProgramAddressSync(
        [
            Buffer.from("counter"),
            seeds.owner.toBuffer(),
        ],
        programId,
    )
};

