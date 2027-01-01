# Recurring SEO report QA: a five-check practice example

月次SEOレポートの数字・日付の転記違いを照合する架空例です。[日本語の月次・週次レポートの手順](JP_RECURRING_PUBLIC_REPORT_QA.md)

[無料で始める（日本語）](https://verify.aiinfralab.dev/?mode=own&utm_source=github#source) · [日本語の料金・提供範囲](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans) · [ヘルプ・お問い合わせ](https://verify.aiinfralab.dev/support.html?utm_source=github) · [Start Free (English)](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#source) · [Pricing (English)](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans)

When an AI-assisted monthly SEO report mixes up two months, a number can exist in the original source but still be wrong in context. This is a **fictional** practice example, not customer data.

Use the [free browser-local recurring review set](https://verify.aiinfralab.dev/review-set.html?utm_source=github) to select the checks manually, save conditions locally, and recheck the next revision. Or use the [public MCP beta](https://verify.aiinfralab.dev/connect.html?utm_source=github) for the selected source-text checks below.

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

## Revision review: see changed selections (30 December 2026)

When the same source, confirmed conditions, check mode and manually paired items are rechecked in the free browser-local review set, newly unresolved items appear first. If a number or date judgment changes and the two manually selected values differ, the previous and current selections are shown side by side on the current page. These are **manual selections**, not extracted source evidence; same-status value changes are not displayed in this list. The values are not added to shareable summaries, history files or telemetry. A corrected number and a missing caveat can leave aggregate counts unchanged, so inspect individual results.

日本語：同じ原文・条件・確認モード・手動で対応付けた項目の再照合で、数値・日付の判定が変わった場合は、異なる前回・今回の手動指定値を並べて表示します。抽出した証拠ではなく、判定が変わらない値の差は対象外。共有概要・履歴ファイル・計測には含めません。[無料のレポート再検証](https://verify.aiinfralab.dev/review-set.html?utm_source=github)。

## Reporting period: an independent reminder (30 December 2026)

A draft can match last month's source perfectly yet still cover the wrong month. On the [free review set](https://verify.aiinfralab.dev/review-set.html?utm_source=github#report-period), select one configured date item that represents the reporting period (not the publication date), enter the intended inclusive start and end dates in ISO YYYY-MM-DD format, and run the optional date check. The reminder concerns your manually selected date only; it neither changes the source/draft verdict nor extracts or saves a date or period.

日本語：古い原文と下書きが一致しても対象月を間違える可能性があります。今回の対象期間（開始日・終了日、両端を含む）と手動指定した対象期間の日付項目を別にチェックできます。公開日など別の意味の日付は選ばないでください。原文照合の判定・保存・自動抽出には変更ありません。

Period reminders now stay visible after running the same unchanged checks and appear beside the selected results (without changing any PASS/FAIL status). Editing a date, condition, source, draft or confirmation clears the reminder; review it again. / 同じ入力で照合を実行しても対象期間の確認結果を保持し、照合結果の近くにも表示します。日付・条件・原文・下書き・確認欄を変更すると古い警告を消去し、再確認が必要になります。

## Pro: compare the previous check results (31 December 2026)

In the [email sign-in Pro workspace](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/email-login), users with active Pro access can import a request, run the selected checks, and copy a separate comparison JSON to keep locally. On the next run, import the request, execute the checks and paste the earlier comparison JSON. The comparison matches exact conditions (type, expected value and applicable anchors), not row order. It distinguishes PASS → FAIL, FAIL → PASS, unchanged, new, removed and results requiring review. Duplicate or unconfirmed conditions cannot be treated as proven improvements. A changed expected value or anchor is a changed condition, not an identical-condition verdict transition. Independently verify the reporting period.

This is a manual, browser-based comparison; it doesn't consume additional checks, include full source text, automatically save to the server, verify the provenance of an imported prior result, monitor sources or send alerts. It is not CSV import or direct Pro execution in ChatGPT/Claude. The normal check quota still applies to actual verification. Use public or fictional material only.

日本語：有効なPro権限のあるメールログイン利用者向けに、照合依頼JSONから実行した今回の判定と、手元に保管した前回の比較用JSONを比較する画面を追加しました。同一条件に限り悪化・改善・変化なし・要確認を区別し、条件の追加・削除も表示します。対象値やアンカーが異なる場合は別の条件です。比較だけでは利用枠を追加消費しません。期間は原文で別途確認し、前回JSON自体の真正性は保証しません。原文全文・サーバーへの自動保存・定期監視・通知・CSV直接取込・AI内のPro直接実行は含みません。

## Evaluate recurring use before choosing a paid plan

Try three actual reporting cycles (or three distinct revisions of a public or fictional report). Include the time required to select and review checks, not just the time the engine takes.

| Run | Task | Manual review time | Tool-assisted review time | Missed or unresolved items |
|---|---|---|---|---|
| 1 | Select fields, review the first draft, correct and recheck | — | — | — |
| 2 | Reuse the saved conditions on a new revision; confirm the anchors are still unique | — | — | — |
| 3 | Return for the next reporting period; revalidate conditions and compare corrections | — | — | — |

Keep both samples and timings locally. Use the same selected items in the manual and tool-assisted review. Record UNKNOWN separately and investigate it; do not count it as a verified match. Include time to examine the original context and check the final draft. Do not extrapolate the result to unselected claims.

If the free workflow already meets your needs, keep using it. If organizing check results or repeating a review remains a problem, compare that workflow with [Japan Pro's current terms](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans). Pro is ¥2,178/month including tax (Japan only), with 2,000 checks per UTC calendar month, result history and manual rechecks with newly supplied public source text. Japan Pro can be purchased through email sign-in without a ChatGPT account; it is browser-only. Saved conditions, automatic monitoring and alerts are not included. The feedback form is optional; share only non-sensitive observations, not private client reports.

日本語：3回のレポート作業で、条件設定・原文確認・修正・再照合を含む時間を手動確認と比較します。UNKNOWN は未確定として記録し、実際に繰り返して使いたい機能を任意でお知らせください。

## Would this help in your workflow?

Try it on public or fictional data only. No confidential client reports.

- How often do you revisit reports before delivery?
- Which checks take time: numbers, periods, caveats or revisions?
- Would check-result history and repeated manual source checks justify **¥2,178/month including tax** under the current domestic Pro terms? The browser-local workflow and public MCP remain free.

[Share optional workflow feedback](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github#workflow-note) — no charge or obligation. [Review Japan Pro pricing and purchase terms](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans).

日本語：架空の月次SEOレポートで、10月のクリック数を11月に誤転記したケースと期間末日の誤りを照合します。修正前3 PASS／2 FAIL、修正後5 PASS（自社MCPの限定試験）。数値・日付の前後アンカーを指定して再確認。自動抽出、真偽・意味・網羅性の判定ではありません。[無料のレポート再検証](https://verify.aiinfralab.dev/review-set.html?utm_source=github) · [任意の利用意向](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github#workflow-note)。

毎月の公開レポートに3〜5個の重要な数値・日付を選び、今回の照合→修正→次月の新しい原文で再照合を試してください。国内Pro（月額2,178円税込、UTC暦月2,000照合枠、結果履歴・原文を再入力する手動再照合、メールログインで購入可・ChatGPTアカウント不要・ブラウザ専用）は[料金・購入条件](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans)から確認できます。無料ブラウザ/MCPは継続無料。照合条件保存・自動監視・通知のPro提供はありません。
