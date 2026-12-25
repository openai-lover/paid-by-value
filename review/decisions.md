# Supplier review · internal decision record

Recorded 25 December 2026. OpenAI Codex performed a retrospective self-review using the first runnable integration and the strengthened checks. These are three AI perspectives from the same implementation process. They are internal judgments, with no independent panel or official score.

## Strongest objections

| Perspective | Reason to reject | Response and remaining gap |
| --- | --- | --- |
| First-time supplier | The 9% versus 99% example could imply a buyer automatically qualifies. | Both are explicitly held for concentration. The separate 900 versus 899 example holds the count steady. The stated action is to discuss terms. User comprehension remains untested. |
| Contract engineer | A requested amount could be mistaken for money received. A permission grant could be mistaken for successful decryption. | Inspect the wrapper return inside the settlement function, compare the same handle across roles and withhold plaintext. Revoke permission to operate after the test. Signed numerical reconciliation remains the largest gap. |
| Zama reviewer | A spreadsheet could compare numbers and a public wallet list could mimic access badges. | Real SDK input proofs enter the production path, host operations run on the historical wrapper and the ACL is queried for both roles. Rebuilding the case does not prove off-chain coprocessor completion or signed delivery. |

The central distinction from a one-invoice receipt or enterprise score is the limited decision across an agreed set. A trusted bookkeeper could compute the same public formula. This design tests whether parties can apply it without sharing a plaintext aggregate with the next supplier. Public comparison descriptions were background only. Other teams’ implementations and current gallery rankings were not independently verified.

## Reproduction and revisions

1. Five of the first six fork controls failed when top-level calls shared the test transaction context. The revert selector was `0x77e3c293`. Isolating calls in Forge resolved those six checks. A definitive diagnosis of the selector is still open.
2. The first SDK proof was bound to a deterministic deployment address. Preparing balances first changed the deployment nonce and broke the address assertion. Creating the contract before funding preserved the target. The receipt and complete round then passed alongside the six controls.
3. A meter read originally decoded one word. A second read at the same block decoded block number and meter separately. [The corrected record](../evidence/public/meter.json) supersedes the single-word interpretation.
4. The first replay lacked adversarial CLI tests. The updated checks reject incorrect attribution and altered inputs, separate absent evidence and cover stale sessions with a synthetic SDK. Additional fork checks cover one second before the deadline, the exact deadline, one second after, skipped indices and duplicate close attempts. The [recheck](../evidence/public/recheck.txt) reports 7/7 local tests and 8/8 fork tests. The SDK result handle remained unchanged.
5. The production page was captured at four sizes across five states. Keyboard activation, reduced motion and reflow passed the scoped checks. Automated contrast classification was incomplete on initial check marks. [Solid colors](../evidence/public/contrast.json) measured 6.59 and 5.49. Two desktop evidence frames include a target below 24 CSS pixels on one axis. A complete accessibility evaluation is still needed. The local rebuild matched the browser capture hashes. Later test-only changes left the footage unchanged.

## Internal rubric

Equal 20% weights. Scores use a 0–10 scale for both revisions. Overall percentage is the weighted mean multiplied by ten.

| Dimension | First integration | Recheck | Basis |
| --- | --- | --- | --- |
| Supplier use | 7 | 7 | Clear action, no adoption study |
| Confidentiality | 5 | 6 | Explicit limits and stale-session tests, no signed result |
| Functionality | 5 | 6 | Replayable fork and more negative controls, no public deployment |
| UX | 6 | 7 | Browser captures and missing-evidence state |
| Mainnet readiness | 2 | 2 | Mock asset, broad operator permission, no production review |
| Internal total | 50% | 56% | Five equal weights |

**Not tested with users.** Zero of five planned participants were recruited. After an unaided 45-second replay, ask what the new supplier can learn, what remains visible and how a missing result changes their next action. Record whether they continue a terms review or discuss prepayment. Target four correct interpretations and no belief that real money moved. A useful next test is a signed isolated testnet round with a known private accounting baseline, followed by access denial and revocation checks.
