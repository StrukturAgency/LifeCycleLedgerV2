
import { AnchorProvider, BN, setProvider, web3 } from "@coral-xyz/anchor";
import * as lifeCycleLedgerClient from "../app/program_client";
import chai from "chai";
import { assert, expect } from "chai";
import chaiAsPromised from "chai-as-promised";
import NodeWallet from "@coral-xyz/anchor/dist/cjs/nodewallet";
chai.use(chaiAsPromised);

const programId = new web3.PublicKey("EUJnEzqCERSmxMTj6t5nsYJTa5Ldt2ELdUT4jf65iYMb");

describe("life_cycle_ledger tests", () => {
  // Configure the client to use the local cluster
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const systemWallet = (provider.wallet as NodeWallet).payer;

  it("First test", async () => {
    // Add your test here
  });
});
