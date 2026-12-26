# Account check · SUBMITTED

Check both rounds compares two Zama books on BSC testnet. Each buyer trial paid 9 of 10 synthetic invoices. Buyer SDK reads totaled 899 and 900 of 1,000. Reviewer reads returned 1 and 2. Verify both contracts and permissions at one block. Private values come from signed test reads. The public record includes 135 distinct transactions and 18 payments. No real assets were used.

## Previous submission record


2026-12-25 UTC · [Website](https://paid-by-value-kyuminkim.vercel.app/) · [Pitch](https://paid-by-value-kyuminkim.vercel.app/pitch.mp4) · [X post](https://x.com/AlphaGgang/status/2136670312096055563) · [Event](https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon)

The [HackQuest project](https://www.hackquest.io/ko/projects/Paid-by-Value) received a submission success message for Zama. The BNB Privacy Hackathon dashboard listed this entry. The saved four URLs and both track selections matched on reopening. Judging eligibility and prize results are separate.

The public Zama executor accepted 31 matching synthetic inputs and rejected two mismatches in read-only calls. The later testnet deployment and signed reads are documented in evidence/live97. [Testnet evidence](../evidence/testnet/README.md).

[Form fields](form.en.md) · [Link record](links.json). The introductory post was verified in the publishing account. Anonymous access to X can vary. No live payment or public chain write.

## Earlier event and technical review

# Public event checks

Read on 2026-12-25 at 10:20 UTC. This record covers published rules only. Account status, dashboard notices, required form fields beyond public instructions and any actual receipts require separate confirmation.

[HackQuest event and partner briefs](https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon) showed registration and submissions open. The [BNB Chain announcement](https://www.bnbchain.org/en/blog/introducing-the-bnb-chain-privacy-hackathon-with-65-000-in-base-prizes) gives the submission window as December 15, 2026 at 12:00 UTC through January 15, 2027 at 23:59 UTC (January 16 at 08:59 KST). Internal target is 24 hours earlier. Judging closes January 22 at 23:59 UTC. HackQuest labels this last time as a reward announcement. BNB Chain places finalist presentations and results later, without a confirmed date or attendance policy. Keep all evidence accessible through those events and recheck the live form before submitting.

Four distinct URLs are required for the source, working website, introductory X post and pitch video. See links.json for actual availability. A draft, registration, gallery entry, or partner response alone does not prove final acceptance. Test each URL in a signed-out browser, including playback and the complete demo.

The [platform guide](https://www.hackquest.io/blog/Best-Practices-for-Successful-Web3-Hackathon-Project-Submissions) recommends public code, setup instructions, address and explorer links for deployments and a working demo. It generally allows genuinely independent projects and adapted previous work while ruling out lightly modified duplicates. The event pages do not confirm this account's entry limit, team-size limits, eligibility for a solo applicant resident in South Korea, a blanket requirement that all code be new, or a universal license or AI disclosure policy. The AI preparation prompt does not settle submission policy. Document prior contributions, AI use, rights and dependency licenses. Check account-specific eligibility in the signed-in form.

## Zama evidence as of 2026-12-25 10:44 UTC

The [Zama season brief](https://www.zama.org/post/zama-developer-program-mainnet-season-6-build-confidential-finance-on-bnb-chain) calls for BSC testnet use, a deployed application, code for client and contracts, documentation, a three-minute pitch and an X thread or article. No separate sponsor receipt has been verified. No bonus is assumed.

| Requirement | Evidence and status |
| --- | --- |
| Public code and setup | [Repository](https://github.com/openai-lover/paid-by-value) and [reproduction](../README.md). Clean checkout passed install, typecheck, format check, unit tests, case verification, pinned fork tests and build. |
| Public web app | [Replay](https://paid-by-value-kyuminkim.vercel.app/) opens without a wallet. [Browser report](../evidence/browser/report.json) covers a local production build. [Deployment record](../deployments/web.json) identifies the local assets. |
| Sponsor functionality | Partial. [FHE contract](../contracts/PaidByValue.sol), [SDK](../scripts/round.mjs), [access control](../tests/Paid.t.sol) and [logs](../evidence/public/recheck.txt) cover pinned fork execution. A public BSC testnet deployment, signed read and independent sealed reconciliation remain missing. |
| Privacy and limits | [Design and limitations](../README.md) and [internal review](../review/decisions.md). Human comprehension and an independent audit remain open. |
| English video | [Media checks](../media/qc.json) show a decoded 180-second local MP4. Confirm public playback through the video field in [links](links.json). |
| X introduction | [English copy](x.en.md). A published original URL is required in [links](links.json). |
| Final acceptance | [English copy](form.en.md) is prepared. See the current form record above. |

Separate the event application, project page, X publication and final track acceptance. Retain private confirmations outside the repository.

## Publication check

[Source](https://github.com/openai-lover/paid-by-value) · [Demo](https://paid-by-value-kyuminkim.vercel.app/) · [Pitch](https://paid-by-value-kyuminkim.vercel.app/pitch.mp4) · [Recorded checks](../deployments/release.json)

Two signed-out Chrome viewports completed the replay, evidence, fault and restart checks. The public MP4 matched the local SHA-256 digest and reached the end in accelerated muted playback. The app and media show limited demonstrations. See the dated submission record above for the current status.
