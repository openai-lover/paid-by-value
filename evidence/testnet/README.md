# Public FHEVM input replay

On 25 December 2026 at 11:08 UTC, **31 of 31 SDK inputs returned their expected handles** in separate unsigned RPC simulations against the registered Zama executor on BNB Smart Chain testnet. Changing just the submitting party or just the intended contract made both controls revert. The local book had no deployed bytecode on the public chain. Both accounts had false ACL results there for the fork-only decision handle.

[Raw observations](observed.json) · [Runnable reader](read-only.mjs) · [BSC testnet block 150524499](https://testnet.bscscan.com/block/150524499) · [FHEVM executor](https://testnet.bscscan.com/address/0x24f6bBCd97E2FE90E43cb9C32B89A9828d8Ece08)

## Scope

The [testnet registry](https://github.com/zama-ai/protocol-registry/blob/main/testnet.md) lists the executor, ACL, KMS, input verifier and cUSDCMock. The [network reference](https://docs.zama.org/protocol/solidity-guides/foundry/reference/chains-and-rpc) describes the BSC testnet environment. We checked network 97, pinned the block, read proxy and implementation code for the executor, ACL and wrapper, and checked the block hash again after measurement.

Each `eth_call` ran `verifyInput(bytes32,address,bytes,uint8)` for encrypted uint64 input type 5. Its simulated caller was the synthetic target contract used to generate the public fixtures. The synthetic party was an explicit argument. The first check used the one-receipt fixture. A separate batch provided twenty buyer inputs and four, three and three inputs from the supplier roles. We compared every returned handle with the corresponding SDK output. The controls reused the single receipt and changed one public address at a time. Both reverts had selector `0xbf18af43`. We make no further claim about the selector's decoded name.

The standalone call took 47.8 ms. Across the other 30 distinct inputs, the median was 47.05 ms and nearest-rank p95 was 64.9 ms with no failures. Each interval includes ABI handling, transport and remote simulation. RPC caching is possible. These intervals exclude encryption, confirmation, external FHE completion and decryption.

Both the simulated caller and the fixtures are public test values. No new user proofs were generated. A simulated caller proves no key ownership. No transaction was signed, relayed or mined. No funds moved. The two public ACL results were both false, and the public operator check was false. The separate pinned fork is the only place where the local book closed and showed different reviewer permissions. Public deployment, signed decryption and numerical reconciliation remain unverified.

## Reproduce from the repository root

Install the lockfile with `npm ci`. Check the stored evidence without network access.

```sh
npm run verify:testnet
```

For a fresh comparison at the same historical block, run these commands in a POSIX shell. They make 49 unsigned RPC requests. Copying the reader preserves the original measurement because the reader writes to its own directory.

```sh
trial_dir=$(mktemp -d)
cp evidence/testnet/read-only.mjs "$trial_dir/"
node "$trial_dir/read-only.mjs" . 150524499 0x9e88d112cad4b2a79ddb2dcd633f1f31912f6b1e1f8e4fbb7b6e88907bb9f229
node evidence/testnet/verify-record.mjs . "$trial_dir/observed.json"
```

The RPC provider can see public fixture bytes and ordinary connection metadata. No API key, secret, wallet or test balance is needed. An unavailable historical block or missing input leaves the replay inconclusive.

## Entry constraints

The [Season 6 sponsor requirements](https://www.zama.org/post/zama-developer-program-mainnet-season-6-build-confidential-finance-on-bnb-chain) specifically call for a functioning testnet deployment. These unsigned simulations are supplemental evidence. They do not satisfy the deployment requirement. The sponsor also requires a working website, source and documentation, a three-minute pitch and an X thread or article. [HackQuest](https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon) is the published submission route. Current registration, posting and submission status are separate from this measurement.

The [BNB Chain web faucet](https://www.bnbchain.org/en/testnet-faucet) displayed a mainnet balance requirement of 0.002 BNB. This condition concerns the existing balance. We measured no faucet fee. [QuickNode](https://faucet.quicknode.com/binance-smart-chain/bnb-testnet) describes a balance requirement. [Chainstack](https://faucet.chainstack.com/bnb-testnet-faucet) lists ETH history and balance conditions. The [BNB Chain faucet guide](https://docs.bnbchain.org/docs/bsc-faucet/) also describes contacting support. No faucet, support request, external account or mainnet funds were used. We could not verify sponsored deployment without an existing balance.

## Integrity controls

The offline checker validates the historical network, block, proxy and implementation identities, original reader digest, and measurements supporting each result. It verifies consistency against the local fixtures. It cannot authenticate the history of an RPC server. The script uses exit 0 for matching evidence, 1 for a contradiction and 2 for a missing file or dependency. `npm test` includes a control for the original record, synthetic alterations and absent evidence. The control files exist only during the local test. These checks add no RPC measurements.

The reader can also sample the latest state by omitting the block and hash. The offline check deliberately accepts only the documented block. In the local toolchain, the Forge 1.7.1 npm launcher could return zero after a native formatter failure. The project now invokes the locked binary through `scripts/run-forge.mjs`, propagates its exit code and tests both success and deliberate failure.

[Clean installation and repeat RPC check](regression.json) records the test summaries and a second observation at the same block. All measured values and expected reverts matched apart from elapsed times.
