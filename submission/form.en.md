# Paid by Value

## Judge walkthrough · 26 December 2026

Check both rounds compares two Zama books on BSC testnet. Each buyer trial paid 9 of 10 synthetic invoices. Buyer SDK reads totaled 899 and 900 of 1,000. Reviewer reads returned 1 and 2. Verify both contracts and permissions at one block. Private values come from signed test reads. The public record includes 135 distinct transactions and 18 payments. No real assets were used.

[Open the interactive check](https://paid-by-value-kyuminkim.vercel.app/) · [Watch the new pitch](https://paid-by-value-kyuminkim.vercel.app/pitch.mp4) · [Verification capture](../media/capture.json)

## Previous submission record

## HackQuest entry fields

BNB Privacy Hackathon · SUBMITTED · 2026-12-25 UTC

Project — Paid by Value

Prize track — Zama

Codebase URL — https://github.com/openai-lover/paid-by-value

App website URL — https://paid-by-value-kyuminkim.vercel.app/

URL of your X post introducing the product — https://x.com/AlphaGgang/status/2136670312096055563

Video pitch URL — https://paid-by-value-kyuminkim.vercel.app/pitch.mp4

Custom Track — Zama

The [HackQuest project](https://www.hackquest.io/ko/projects/Paid-by-Value) received a submission success message for Zama. The BNB Privacy Hackathon dashboard listed this entry. The saved four URLs and both track selections matched on reopening. Judging eligibility and prize results are separate.

The public Zama executor accepted 31 matching synthetic inputs and rejected two mismatches in read-only calls. The later testnet deployment and signed reads are documented in evidence/live97. [Testnet evidence](../evidence/testnet/README.md).

## Supporting project description

**Track** — Zama

**Tagline** — Nine invoices paid. How much arrived on time?

## Short description

A new supplier can compare punctuality by invoice count and value. Paid by Value uses encrypted transfer returns to calculate one decision on a fixed invoice set. Replay a recorded Zama access check on a BNB Smart Chain testnet fork.

## The problem

Nine small invoices can be paid while the largest goes unpaid. A raw ledger would expose agreed prices to the next supplier. A supplier deciding whether to continue offering terms needs a narrower answer.

## How it works

Three or more previous suppliers and the buyer agree on ten invoices. Before each deadline, the book uses the confidential token’s actual encrypted transfer return. It caps partial receipts and counts only fully settled invoices. A fixed closing sequence combines both conditions. At least nine completed invoices and 90% of total value are required. Missing records, disputes and supplier concentration over 50% require review.

Zama FHE allows comparison and aggregation without handing the reviewer raw amounts. Only the joint result receives a persistent reviewer grant. One encrypted result handle produced opposite permission checks for a designated supplier and an unrelated address on the pinned fork.

## Try it

1. Compare two public examples with the same invoice count.
2. Inspect the separate SDK round and the encrypted receipt calculation.
3. Match the result handle across both permission checks, then change one unit in the public example.

## Evidence and limits

The public SDK produced a single-input proof and four synthetic batches. Eight local fork tests passed. The independent arithmetic model checked 97,792 public scenarios. Addresses, references and timing can remain visible. The demo covers only registered invoices. A public deployment, user-signed decryption and a private accounting reconciliation remain unverified. No company credit score is produced.

## Team and contribution

KYUMIN KIM, solo. Original contributions include the invoice roster, encrypted settlement checks, fixed close sequence, permission comparison, replay and tests. OpenAI Codex assisted with implementation, documentation, design and verification. Project Solidity uses MIT headers. Dependencies and bundled IBM Plex fonts retain their respective licenses.

[Demo](https://paid-by-value-kyuminkim.vercel.app/) · [Source](https://github.com/openai-lover/paid-by-value) · [Verified URL fields](links.json)

## Review links

[Website](https://paid-by-value-kyuminkim.vercel.app/) · [Pitch](https://paid-by-value-kyuminkim.vercel.app/pitch.mp4) · [Source](https://github.com/openai-lover/paid-by-value) · [Verification](https://github.com/openai-lover/paid-by-value/blob/main/submission/requirements.md)

OpenAI tools assisted with implementation and media.
