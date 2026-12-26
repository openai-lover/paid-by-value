# Paid by Value

## Judge walkthrough · 26 December 2026

Check both rounds compares two Zama books on BSC testnet. Each buyer trial paid 9 of 10 synthetic invoices. Buyer SDK reads totaled 899 and 900 of 1,000. Reviewer reads returned 1 and 2. Verify both contracts and permissions at one block. Private values come from signed test reads. The public record includes 135 distinct transactions and 18 payments. No real assets were used.

[Open the interactive check](https://paid-by-value-kyuminkim.vercel.app/) · [Watch the new pitch](https://paid-by-value-kyuminkim.vercel.app/pitch.mp4) · [Verification capture](media/capture.json)

[Interactive demo](https://paid-by-value-kyuminkim.vercel.app/) · [English pitch](https://paid-by-value-kyuminkim.vercel.app/pitch.mp4) · [Sponsor integration](https://github.com/openai-lover/paid-by-value/blob/a0ef691529cbe9d7f21e002bf33cc7d542bb79f5/contracts/PaidByValue.sol) · [Release checks](deployments/release.json)

**Nine invoices paid. How much arrived on time?**

[Review the records](https://paid-by-value-kyuminkim.vercel.app/) · [English pitch script](media/script.en.md) · [Video status](submission/links.json) · [Zama settlement code](https://github.com/openai-lover/paid-by-value/blob/d6ab795ee37aa38fb287dddbc6f04fa56104c6b2/contracts/PaidByValue.sol#L37-L48)

1. Select **Compare payment records**. The same test buyer paid nine invoices in each round. On the same 1,000-unit book, missing invoice 1 leaves 899 received. Missing invoice 4 leaves exactly 900.
2. Open **Inspect evidence** to see a separate ten-invoice round executed on a fork of BNB Smart Chain testnet.
3. Compare the two permission checks on one result under **Access check**. Try **Change one unit** to see an exact cutoff, then **Test missing evidence**.

The web app combines public arithmetic, a recorded fork and an optional fresh Zama testnet read. It asks for no wallet or personal data. The SDK and contract tests are runnable separately. **The separate live testnet round produced decision 2.** The browser reads current book state without requesting signatures.

## Two public rounds on BSC testnet

[899 book](evidence/live97-899/README.md) · [900 book](evidence/live97/README.md) · [Check both with public RPC](scripts/check-live97.mjs)

Both use the same supplier arrangement, same invoice amounts and same dedicated test buyer. The rounds have different deadlines, references and encrypted inputs. Missing the first invoice leaves 899 and decision 1. Missing the fourth leaves 900 and decision 2. The browser rechecks the contract code, roster, closing index, handle and buyer and reviewer access at a pinned block. Amounts and plaintext verdicts are signed SDK observations.

### First trial with 900 received

[Deployed book](https://testnet.bscscan.com/address/0x4E8222455607653ffAca8deDdA8b8a8379cb33e1) · [Registry](https://testnet.bscscan.com/address/0xb00418B0b3Dd0471908d15E5B08e3199B9ae4AA6) · [Final transaction](https://testnet.bscscan.com/tx/0x16d389de006c81b099dcd816be6b00997468fc9d815bd131d9477bc926c04663) · [68 transactions and scope](evidence/live97/README.md)

The buyer left invoice four unpaid. The test buyer read nine mock transfer amounts using the Zama SDK. They sum to 900 base units. The separate reviewer read one result after finalization. These are local observations by the authorized roles. Anyone can verify the receipts, code, roster and ACL with `node scripts/check-live97.mjs`. No signed permits are included. The reviewer could access the decision. The buyer and vendors could not at the observed block.

The following sections describe the earlier fixtures, fork and input-only experiments.

## Check one input in the browser

Select **Check both rounds** for an independent, unsigned check of a
[public SDK sample](fixtures/challenge.json). The browser contacts PublicNode
only on request. The node can observe the fixture and normal connection
metadata. There is no wallet request. The [reader](src/executor.ts) checks
chain 97 and pins a block, calls Zama’s executor three times and checks the
same block hash again. The original handle must match, and changing only
the submitting party or only the simulated contract must revert with the
previously observed selector. A missing or unexpected response leaves the
check inconclusive. No archived response is substituted.

[Three measured checks](evidence/testnet/browser-input.json) on 26 December
used blocks 150669503 and 150669506 in Chrome and 150669583 in Node. Run
`node --import tsx scripts/public-input.mjs` to check a fresh block. The
six-request interval includes transport and ABI work. It measures no
settlement, mining or decryption time. The arithmetic examples are local controls. Both values were also observed in the two signed testnet trials linked above.
Offline [control tests](tests/executor.test.ts) also cover a wrong chain,
changed block, wrong handle and unexpected revert.

## What the public testnet verified

At [block 150524499](https://testnet.bscscan.com/block/150524499), Zama’s registered executor returned **31 of 31 expected input handles** in unsigned RPC simulations. Two controls changing only the submitting party or target contract reverted. These checks used public synthetic inputs. The earlier fixture book had no public bytecode, and neither role held public permission for its fork-only decision. The differing permissions shown in the demo belong to the separate local fork.

[Testnet methods and limits](evidence/testnet/README.md) · [Raw RPC observations](evidence/testnet/observed.json) · [Offline checks](tests/public-rpc.test.ts)

## What changes for a supplier

A new supplier needs to choose whether to continue reviewing payment terms, discuss prepayment or ask for better records. Counting small invoices alone can conceal a large missed payment. Asking every previous supplier for raw invoices reveals prices. The Zama contract combines two tests on encrypted amounts and grants the next supplier access only to their joint outcome. A conventional accounting system may be simpler when everyone already trusts one operator with the raw ledger.

The two cases have the same invoice amounts and suppliers. Invoice 1 is 101, invoice 10 is 99 and all others are 100. Supplier totals are 400, 300 and 300. Missing invoice 1 or 4 changes the on-time amount while keeping the count, book and supplier fixed. **Change one unit** shows a separate partial-payment calculation. Pay nine invoices of 90 each. A partial receipt of 90 on the last 190 brings the total to 900 of 1,000. With 89 it reaches 899 and misses. Eight complete invoices and 900 received also miss. These are public integer examples, independent of the SDK run.

## What the contract checks

- A buyer chooses a reviewer and ten unique references before the lock. No supplier can be the reviewer or buyer. At most four slots per supplier imply at least three suppliers. One registry limits overlapping rounds and reused references per buyer. Other deployments, aliases, collusion and unregistered obligations remain outside the guarantee.
- A vendor submits an encrypted amount. The buyer names that handle and independently submits an amount. The contract checks equality and a range of 1 through 10¹² smallest units. Missing, disputed or inconsistent records lead to review. A public agreement event means the comparison was requested. It does not reveal its truth value.
- Before or at each due time, the buyer may supply a unique payment nonce. The contract caps each request at the remaining balance, grants transient use to the designated token, calls `confidentialTransferFrom` and uses its **returned encrypted amount**. An over-cap return invalidates the result. A transfer request or a success event alone cannot establish a receipt.
- After the last due time, anyone can advance the fixed close index. Ten leaves, nine pairwise merges, ten supplier concentration checks and one final decision take 30 calls. A stale or skipped index reverts. Resume from `closeIndex` after a lost response and inspect used nonces before retrying anything. A single supplier over 50% forces review.
- The only outcome is an encrypted byte. Value 0 requests review. Value 1 means below threshold. Value 2 requires at least nine complete invoices and `10 × received ≥ 9 × due`. The largest comparison fits in an unsigned 64-bit integer. A pending signature, timeout or missing permission is a system state with no decision.

| Data | Who can learn it |
| --- | --- |
| References, addresses, roles, timing, requests and encrypted handles | Public observers can correlate them. Use random references without invoice content. |
| Invoice inputs and transfers | Parties know their own inputs. Token rules govern counterparties' transfer access. |
| Aggregate running totals | The book retains computation rights. The tested reviewer and outsider have no access to the fixture's root payment total. |
| Final handle | The book and designated reviewer have permission. A separate wallet lacks it. Previously disclosed results cannot be recalled. |

The [ACL guide](https://docs.zama.org/protocol/solidity-guides/confidential-smart-contracts/acl.md) distinguishes persistent and transient grants. The [client adapter](src/adapter.ts) rejects a stale wallet session and checks permission for the book and recipient before requesting decryption. The adapter is outside the public replay. Its signed read path has only mock transport coverage.

## Reproduce

Use a POSIX shell, Node 22.12 or newer with npm and native build support for your platform. The recorded host used Node 25.9.0, npm 11.12.1 and macOS arm64. The lockfile includes Foundry 1.7.1. Forge may download Solidity 0.8.26 on first use. No signing key or funded address is required.

```sh
npm ci
npm run typecheck
npm run lint
npm test
npm run verify:case
npm run verify:testnet
npm run build
npm run preview -- --host 127.0.0.1
```

Serve `dist/` as static files. Stop the foreground preview before continuing. The lint step checks Solidity formatting of project contracts and tests. The test command runs TypeScript checks and compiles Solidity. CI omits all remote chain checks.

```sh
npm run verify:fork
```

The second command needs an archive RPC. Set `BSC_TESTNET_RPC_URL` in the shell to override the default in [.env.example](.env.example). It checks chain 97, the hash of block [150518514](https://testnet.bscscan.com/block/150518514) before and after replay and recorded bytecode hashes. Foundry isolates top-level calls. All deployments, wrapped balances, transaction senders and time changes are local. Interpreter gas totals include the harness. Only a freshly replayed case within this scope is verified. Malformed or misattributed case records are rejected. Missing evidence, inaccessible archive state and live outcomes are inconclusive.

| Evidence | Result and scope |
| --- | --- |
| [Public model](tests/local.test.ts) | 97,792 combinations checked against an independent formula. 110 meet and 97,682 fall below. Seven reference examples and additional invalid cases covered separately. |
| [Fork checks](tests/Paid.t.sol) · [latest log](evidence/public/recheck.txt) | 8/8 passed. Six tests include synthetic proof-boundary fixtures and controls. Two exercise production entry points with SDK proofs, including one complete round of 30 encrypted inputs and ten payments. |
| [Single input](evidence/public/sdk.json) · [four batches](evidence/public/round.json) | One SDK encryption and proof took 9,080 ms and returned 230 proof bytes. The buyer and three vendor batches took 7,755, 3,910, 3,949 and 3,942 ms. These observations include SDK and service time. |
| [Public RPC](evidence/public/rpc.json) | Reading the transaction HCU cap succeeded 31/31 times. First measured call 59.7 ms. Subsequent 30 median 46.3 ms and p95 58.1 ms. |
| [Browser](evidence/browser/README.md) | 30/30 local click responses. First 71.1 ms, median 31.7 ms and p95 33 ms. The 43-second presentation schedule is editorial. |

`npm run verify:case` checks the three public count and amount cases. `npm test` covers all model combinations. The [manifest](evidence/public/manifest.json) identifies the separate fork case. To replace the synthetic SDK inputs, run `node scripts/sdk.mjs` and `node scripts/round.mjs` in a disposable copy. Both contact a public relayer. Their outputs are randomized and overwrite fixtures. The amounts in these scripts are intentionally public. `node scripts/read-latency.mjs` repeats the pinned RPC read. `npm run probe` replaces the recorded snapshot with current state and must be kept separate from the pinned replay.

## Protocol assumptions and remaining work

The [Zama registry](https://github.com/zama-ai/protocol-registry/blob/main/testnet.md) supplies the chain-specific coprocessor settings. The contract pins the [mock wrapper](https://testnet.bscscan.com/address/0xbD875FBC6048461f703691793049Da082CeF9e78) with six decimals and rate one. The [implementation source](https://sourcify.dev/server/v2/contract/97/0xc2200ccdb8900a7678f0223528536332c2496795?fields=sources) grants transient access to the transferred amount. The proxy may change. Recheck code and operator status before further use. ERC-7984 operator permission is broad. Tests use a dedicated synthetic account, short expiry and explicit revocation. Do not grant access to a real account for this replay.

[Meter limits](evidence/public/chain.json) are 20 million HCU per transaction, 5 million depth and 281,474,976,710,655 per block. The original one-word meter read returned the block number. The [corrected two-word read](evidence/public/meter.json) shows meter value zero at that historical block. Neither value measures this book's work. [HCU limits](https://docs.zama.org/protocol/solidity-guides/fhe-computation-costs/hcu.md) differ from gas. On a block limit wait and inspect the index. On a depth or transaction limit split the work and retest. Never publish a partial root.

Access checks alone cannot establish the amounts. See the separate [signed test reads](evidence/live97/round.json). The public round did not measure a zero transfer, refresh recovery, coprocessor latency or physical phone performance. There is no credit rating, proof of complete company obligations or audit.

## Credits

KYUMIN KIM, solo project with OpenAI Codex assistance in implementation, UI, tests and documentation. [Prior work](PREEXISTING.md) and [review](review/decisions.md) disclose scope. Solidity files carry MIT headers. The lockfile pins Zama SDK 3.10.0, FHEVM Solidity 0.11.1 and OpenZeppelin Confidential Contracts 0.5.3 under their own terms. IBM Plex Sans and Mono licenses are in `public/`.

## Reproducibility

[Browser measurements](evidence/browser/README.md) · [Video and captions](media/README.md) · [Review decisions](review/decisions.md) · [Submission evidence](submission/requirements.md)

The signed-out checks in the release record cover a browser demonstration and playback. They cannot establish live settlement, sponsor approval or acceptance by the event. To reproduce the web release, check out the source commit recorded there, install with npm ci, run npm run build and copy media/pitch.mp4, media/captions.en.srt and media/thumbnail.png into dist. Serve dist over HTTPS with the repository's headers when provided. Keep the prior build for rollback.
