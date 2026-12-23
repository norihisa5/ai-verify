# Research report QA: detect stale numbers and dates

A recurring research brief can still contain last month's numbers after its source is updated. This fictional example shows what AI VERIFY can check, without uploading confidential reports.

## 1. First check

Open the [free Web beta](https://verify.aiinfralab.dev/). Use the selected-field verification workflow (or the AI VERIFY MCP tool) with this source text:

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

The method checks agreement with supplied text, not truth, meaning, source authenticity, or all claims; UNKNOWN is not PASS. This demo manually repeats selected checks; it does not imply automatic source retrieval, scheduled monitoring, or that paid access is available.

## 3. Tell us what would save you time

If you produce research, consulting, or recurring SEO reports, try this with public or fictional text on two occasions, then share non-sensitive feedback in [issue #1](https://github.com/norihisa5/ai-verify/issues/1). We are especially interested in reusable checks, history, and batch verification. Pro is not yet available for purchase; feedback is not a preorder or commitment.
