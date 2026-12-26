# SUBMITTED · Paid by Value

## Judge walkthrough · 26 December 2026

Check both rounds compares two Zama books on BSC testnet. Each buyer trial paid 9 of 10 synthetic invoices. Buyer SDK reads totaled 899 and 900 of 1,000. Reviewer reads returned 1 and 2. Verify both contracts and permissions at one block. Private values come from signed test reads. The public record includes 135 distinct transactions and 18 payments. No real assets were used.

[Open the interactive check](https://paid-by-value-kyuminkim.vercel.app/) · [Watch the new pitch](https://paid-by-value-kyuminkim.vercel.app/pitch.mp4) · [Verification capture](media/capture.json)

## Previous submission record

2026-12-25 UTC · Zama · KYUMIN KIM

[Website](https://paid-by-value-kyuminkim.vercel.app/) · [Pitch](https://paid-by-value-kyuminkim.vercel.app/pitch.mp4) · [X post](https://x.com/AlphaGgang/status/2136670312096055563) · [Event](https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon)

The [HackQuest project](https://www.hackquest.io/ko/projects/Paid-by-Value) received a submission success message for Zama. The BNB Privacy Hackathon dashboard listed this entry. The saved four URLs and both track selections matched on reopening. Judging eligibility and prize results are separate.

The public Zama executor accepted 31 matching synthetic inputs and rejected two mismatches in read-only calls. The later testnet deployment and signed reads are documented in evidence/live97. [Testnet evidence](../evidence/testnet/README.md).

See [form fields](submission/form.en.md), [actual links](submission/links.json), [event requirements](submission/requirements.md) and [published app checks](deployments/release.json). No public chain write or real payment. The announced deadline is 2027-01-15 23:59 UTC.

## Earlier development notes


2026-12-25 10:44 UTC · 21 days 13 hours until the published cutoff.

[Source](https://github.com/openai-lover/paid-by-value) · [App](https://paid-by-value-kyuminkim.vercel.app/) · [Link status](submission/links.json) · [Event](https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon)

Last verified implementation `fe823b293c79f3c141eb4d0be93126b01943b4ed`. [Recorded recheck](evidence/public/recheck.txt) and [manifest](evidence/public/manifest.json) identify the reproducible scope. The web replay is public. The local host contract closed and the ACL checks passed. Public chain deployment, a truly sealed round, numerical reconciliation and signed decryption for the reviewer remain unverified. Use dedicated BSC test accounts with short-lived operator authorization and no real assets.

Resume with `npm run verify:fork` after a clean installation if chain reproduction is needed. Inspect the current deployment, linked media, X post and event account before any publication or submission. A null link means no confirmed URL at this checkpoint. No final receipt verified.
