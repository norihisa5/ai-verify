# Recurring SEO report QA: a five-check practice example

When an AI-assisted monthly SEO report mixes up two months, a number can exist in the original source but still be wrong in context. This is a **fictional** practice example, not customer data.

Use the [free browser-local recurring review set](https://verify.aiinfralab.dev/review-set.html?utm_source=github) to select the checks manually, save conditions locally, and recheck the next revision. Or use the [public MCP beta](https://verify.aiinfralab.dev/connect.html) for the selected source-text checks below.

## Source (fictional)

```text
October report: Organic clicks: 12,450; CTR: 3.8%; November report: Organic clicks: 13,820; CTR: 4.1%; Reporting end: 2026-11-30. Caveat: Branded keywords are excluded.
```

## Intentionally incorrect draft (fictional)

```text
October report: Organic clicks: 12,450; CTR: 3.8%; November report: Organic clicks: 12,450; CTR: 4.1%; Reporting end: 2026-10-31. Caveat: Branded keywords are excluded.
```

| Selected item | Expected from draft | Source result |
|---|---|---|
| October clicks | 12,450 | PASS |
| November clicks | 12,450 | FAIL — 13,820 |
| November CTR | 4.1% | PASS |
| Reporting end | 2026-10-31 | FAIL — 2026-11-30 |
| Exact caveat | Branded keywords are excluded. | PASS |

For MCP, call `verify_source_text` with the above **source** as `text`, `public_or_synthetic: true`, and these manually selected checks:

```json
[
  {"type":"number","before":"October report: Organic clicks: ","expected":"12,450","after":"; CTR: 3.8%"},
  {"type":"number","before":"November report: Organic clicks: ","expected":"12,450","after":"; CTR: 4.1%"},
  {"type":"number","before":"November report: Organic clicks: 13,820; CTR: ","expected":"4.1%","after":"; Reporting end:"},
  {"type":"date","before":"Reporting end: ","expected":"2026-10-31","after":". Caveat:"},
  {"type":"quote","expected":"Branded keywords are excluded."}
]
```

The CTR check uses an anchor containing the source value 13,820; for an independent browser-local *draft* cross-check choose fixed unique anchors that work in both texts, or expect UNKNOWN when the anchors differ. MCP does not automatically extract these values from the draft. For a required caveat, the browser-local review set can separately check its literal presence in the draft. A source-quote PASS by itself does **not** establish that the caveat is present in the draft.

Correct November clicks to 13,820 and the reporting end to 2026-11-30. Then recheck against the same source, with only those expected values changed.

**Observed provider-run hosted test** (23 December 2026 JST, engine v0.4.6-beta): first run 3 PASS / 2 FAIL / 0 UNKNOWN; corrected run 5 PASS / 0 FAIL / 0 UNKNOWN. This is a controlled example, not independent validation, performance evidence or real customer usage. The checks establish literal or anchored field agreement with supplied text, not truth, provenance, completeness, meaning or report approval.

## Weekly reporting: resolve an UNKNOWN instead of treating it as PASS

A second fictional example covers a USD amount and duplicate field labels. The hosted free beta was tested on 23 December 2026 JST using engine v0.4.7-beta.

```text
Weekly report: Paid clicks: 1,250; Signups: 34; Cost per signup: 85 USD; Reporting end: 2026-12-20. Note: Trial accounts excluded. Paid clicks: 9,999; Signups: 0.
```

| Check | First selection | After clarification/correction |
|---|---|---|
| Cost per signup | `85 USD` — PASS | `USD 85` — PASS (same explicit currency in this tested case) |
| Current week's paid clicks | `Paid clicks: ` / `;` — UNKNOWN (duplicate label) | `Weekly report: Paid clicks: ` / `; Signups: 34` — PASS for 1,250 |
| Reporting end | 2026-12-19 — FAIL | 2026-12-20 — PASS |
| Exact caveat | Trial accounts excluded. — PASS | Same exact quote — PASS |

Observed provider QA: 2 PASS / 1 FAIL / 1 UNKNOWN → 4 PASS / 0 FAIL / 0 UNKNOWN. This was a synthetic test, not an external customer's report. Do not change the source to obtain PASS; narrow the anchors using context, correct the draft's reporting date, and independently ensure the selected fields and required caveat actually appear in the draft. A currency code is not a conversion to another currency, and matching selected fields is not approval of the whole report.

日本語：重複するクリック数のラベルは UNKNOWN のまま扱い、週次レポートの見出しを含む一意のアンカーで再照合。明示的な USD コードの前置・後置の一致もこの架空例で確認しました。為替換算や異通貨の同一視ではありません。

## Evaluate recurring use before choosing a paid plan

Try three actual reporting cycles (or three distinct revisions of a public or fictional report). Include the time required to select and review checks, not just the time the engine takes.

| Run | Task | Manual review time | Tool-assisted review time | Missed or unresolved items |
|---|---|---|---|---|
| 1 | Select fields, review the first draft, correct and recheck | — | — | — |
| 2 | Reuse the saved conditions on a new revision; confirm the anchors are still unique | — | — | — |
| 3 | Return for the next reporting period; revalidate conditions and compare corrections | — | — | — |

Keep both samples and timings locally. Use the same selected items in the manual and tool-assisted review. Record UNKNOWN separately and investigate it; do not count it as a verified match. Include time to examine the original context and check the final draft. Do not extrapolate the result to unselected claims.

If the free workflow already meets your needs, keep using it. If repeated setup or organizing revision evidence remains a problem, tell us which workflow is worth paying for, how often you would use it, and whether the proposed Pro price is appropriate. The feedback form is optional; please share only non-sensitive observations, not original private reports.

日本語：3回のレポート作業で、条件設定・原文確認・修正・再照合を含む時間を手動確認と比較します。UNKNOWN は未確定として記録し、実際に繰り返して使いたい機能を任意でお知らせください。

## Would this help in your workflow?

Try it on public or fictional data only. No confidential client reports.

- How often do you revisit reports before delivery?
- Which checks take time: numbers, periods, caveats or revisions?
- Would reusable selected checks and saved history save enough time to justify the proposed **US$12.99/month before applicable tax** Pro plan? Pro is not available for purchase yet; free beta is available.

[Share optional workflow feedback](https://verify.aiinfralab.dev/usage-feedback.html?lang=en#workflow-note) — no charge or obligation.

日本語：架空の月次SEOレポートで、10月のクリック数を11月に誤転記したケースと期間末日の誤りを照合します。修正前3 PASS／2 FAIL、修正後5 PASS（自社MCPの限定試験）。数値・日付の前後アンカーを指定して再確認。自動抽出、真偽・意味・網羅性の判定ではありません。[無料のレポート再検証](https://verify.aiinfralab.dev/review-set.html?utm_source=github) · [任意の利用意向](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja#workflow-note)。
