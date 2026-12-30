# Research report QA: detect stale numbers and dates

定期レポートの数字と日付が旧版のまま残っていないか、公開原文で照合する架空例です。[日本語の月次・週次レポートの手順](JP_RECURRING_PUBLIC_REPORT_QA.md)

[無料で始める（日本語）](https://verify.aiinfralab.dev/?mode=own&utm_source=github#source) · [日本語の料金・提供範囲](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans) · [ヘルプ・お問い合わせ](https://verify.aiinfralab.dev/support.html?utm_source=github) · [Start Free (English)](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#source) · [Pricing (English)](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans)

A recurring research brief can still contain last month's numbers after its source is updated. This fictional example shows what AI VERIFY can check, without uploading confidential reports.

## Start with a 10-minute public-source trial

This is a suggested time box, not a measured time-saving claim. No account or payment is required. Try the fictional example below first, then choose one public document you already review regularly (weekly research brief, newsletter, client-facing public-data summary). Do not use private client material.

1. Open the [Free review set](https://verify.aiinfralab.dev/review-set.html?utm_source=github) in a fresh work session. Preserve any existing local work first.
2. Paste the source in section 1 into the source field. To skip retyping the conditions for the fictional example, paste this into the profile JSON field:

```json
{
  "schema": "ai-verify-qa-profile/v1",
  "public_or_synthetic": true,
  "checks": [
    {"type": "number", "before": "Reviewed records: ", "after": "; Matched records: "},
    {"type": "number", "before": "Matched records: ", "after": "; Cutoff date: "},
    {"type": "date", "before": "Cutoff date: ", "after": ". Note: "},
    {"type": "quote"}
  ],
  "required": [],
  "arithmetic": null
}
```

3. Paste the following into the selected draft values JSON field, confirm that the source is public or fictional, and run the checks.

```json
{"selected":["48","36","2026-11-30","Demonstration only."],"reported":""}
```

4. Inspect the evidence, explicitly save the conditions and result locally, and choose a return date one to seven days from now. In your next session, manually load the source in section 2 and the saved conditions. Keep the old selected values until you have reviewed the mismatches. The Free checker does not automatically fetch updates or calculate a status delta across different source texts.
5. If you try it on another public document, report only your own usage category using the optional anonymous response after checking. For more detailed feedback, share the workflow type, frequency and whether restoring conditions or unresolved items was difficult via the [optional workflow feedback page](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github#workflow-note). Never send the document itself or personal data.

For Japanese public-notice and grant revision workflows, see the [bilingual guided example](GRANT_REVISION_QA.md). Japan Pro is available separately at ¥2,178/month including tax. [Review terms](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans); this free example requires no purchase.

## 1. First check

Open the [free Web beta](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#source). Use the selected-field verification workflow (or the AI VERIFY MCP tool) with this source text:

```text
Monthly research brief: Reviewed records: 48; Matched records: 36; Cutoff date: 2026-11-30. Note: Demonstration only.
```

| Type | Before | Expected | After |
|---|---|---|---|
| number | Reviewed records: | 48 | ; Matched records: |
| number | Matched records: | 36 | ; Cutoff date: |
| date | Cutoff date: | 2026-11-30 | . Note: |
| quote | — | Demonstration only. | — |

Include the space after each colon in the before anchor. The quote is an exact literal.

## 2. Repeat with an updated source

```text
Monthly research brief: Reviewed records: 64; Matched records: 47; Cutoff date: 2026-12-22. Note: Demonstration only.
```

Keep the original expected values: the two numbers and date no longer match. Inspect the evidence, review the source, and then update the expected values to 64, 47 and 2026-12-22 if those are the intended values.

Actual hosted free-beta results checked on 2026-12-23 (engine 0.4.7-beta):

| Run | Pass | Fail | Unknown |
|---|---:|---:|---:|
| original source, original checks | 4 | 0 | 0 |
| updated source, original checks | 1 | 3 | 0 |
| updated source, reviewed checks | 4 | 0 | 0 |

The method checks agreement with supplied text, not truth, meaning, source authenticity, or all claims; UNKNOWN is not PASS. This demo manually repeats selected checks; it does not imply automatic source retrieval, scheduled monitoring, or access to any paid feature.

## 3. Tell us what would save you time

If you produce research, consulting, or recurring SEO reports, try this with public or fictional text on two occasions, then share non-sensitive feedback in [issue #1](https://github.com/norihisa5/ai-verify/issues/1). We are especially interested in reusable checks, history, and batch verification. Japan Pro is now available: [pricing and terms](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans). Feedback is not a preorder or commitment.

## 4. Run a two-session timing trial (no purchase)

The paid-plan hypothesis is easier follow-up, not more accurate verdicts. To test that hypothesis with Free today:

1. **Session A:** using the [free review set](https://verify.aiinfralab.dev/review-set.html?utm_source=github), time how long it takes to configure the selected checks and review the first result. Explicitly export your conditions and local result records, where supported.
2. **Session B (another day):** with the updated fictional source, time how long it takes to restore the conditions, run the checks, locate the three mismatches, inspect their evidence and recheck after correction. Include time spent locating the saved files.
3. Compare the two sessions. Do not count faster review as a benefit unless you observed it. Japan Pro offers 2,000 checks per UTC calendar month, result history and manual rechecks by re-entering public or fictional source text. Japan Pro is browser-only and available to customers in Japan through [email sign-in](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/email-login/en); a ChatGPT account is not required. Existing ChatGPT subscriptions are not automatically linked, so do not purchase again. International Pro is not yet available. Saved conditions, condition-specific history, automatic monitoring and notifications are not included.

Share only aggregate timing and workflow notes, never source text or credentials:

| Trial measure | Your result |
|---|---|
| Original setup + review (minutes) | |
| Restore + repeat review (minutes) | |
| Follow-up checks missed or difficult to locate | |
| Would account-based result history solve a recurring problem? Would you need an unresolved queue (not currently included)? | |
| Would that justify ¥2,178/month including tax (Japan Pro)? Why or why not? | |

[Share optional next-task and price feedback in a public GitHub Issue](https://github.com/norihisa5/ai-verify/issues/new?template=beta_feedback.yml), or [prepare a private workflow/price note locally](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github#workflow-note). The note is not automatically submitted; if you choose to email it, the developer receives your sender address. The separate optional usage-category response on that page is anonymous and counted in aggregate. Review the [current Japan Pro plan](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans) before answering. No purchase, payment, or confidential material is required. The comparison measures your own workflow, not a validated performance benchmark. Free's selected checks and local rechecks remain available.


## 5. Do not mistake a matching number for a matching claim

A common recurring-report review task is to check **the correct month and metric**, not just whether the number occurs anywhere. Use this fictional source:

```text
Fictional report: April orders: 48; May orders: 48; June orders: 64.
```

If a revised draft says "June orders: 48", the number 48 exists in the source, but belongs to the wrong period. These three independent selected checks were run locally against AI VERIFY engine 0.4.7-beta on 2026-12-23:

| Before anchor (include trailing space) | Expected | After anchor | Observed result |
|---|---:|---|---|
| June orders: | 48 | . | FAIL |
| May orders: | 48 | ; June | PASS |
| orders: | 48 | ; | UNKNOWN |

The second result proves only the selected May field matches; it cannot verify the June statement. The third is ambiguous because its anchor occurs more than once. Avoid treating an ambiguous or unreviewed selection as approval.

For your next recurring report, try a deliberate period/metric swap, then check the intended anchor using the [free browser checker](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#source). If locating the right evidence or repeating the same checks is still painful, tell us which step and roughly how often you do it in [issue #1](https://github.com/norihisa5/ai-verify/issues/1). Use public or fictional examples only. This is a local demonstration, not a claim of accuracy on real-world reports.

For editorial or survey reports, see also the [survey report QA example](SURVEY_REPORT_QA.md), which exercises unit ambiguity, date mismatches and a changed literal qualification.
