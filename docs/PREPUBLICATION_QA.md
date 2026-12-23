# Before publishing: check quotes, numbers and dates against the source

For newsletter authors, technical bloggers and editors who use AI to draft from a release announcement or public report. Repeat this checklist for each article, not just your first trial. This is a fictional practice example, not customer data.

## Quick workflow

1. Keep the original public passage and the draft side by side.
2. Select up to 12 important quotes, numbers and dates; include units and unique surrounding labels for numeric/date fields.
3. Run the [free browser-local check](https://verify.aiinfralab.dev/en/?utm_source=github#try) or the [recurring review set](https://verify.aiinfralab.dev/review-set.html?utm_source=github).
4. Correct the draft, not the source. Recheck the affected conditions. If UNKNOWN, consult the source or ask for clarification; do not assume a match.
5. Independently inspect attribution, context, unselected claims and the final draft before publishing.

## Practice example

Source (fictional):

```text
Fictional product notice: The team said: "The preview is available to invited testers." Template count: 24; Release date: 2026-12-01; Estimated review: 12/03; End of notice.
```

AI-assisted draft (intentionally incorrect):

```text
"The preview is available to all users." Template count: 42; Release date: 2026-12-01; Estimated review: 2026-12-03.
```

| Selected item | Draft | First check | After correction |
|---|---|---|---|
| Exact quote | available to all users | FAIL | PASS with exact invited-testers quote |
| Template count | 42 | FAIL — source 24 | PASS with 24 |
| Release date | 2026-12-01 | PASS | PASS |
| Estimated review | 2026-12-03 | UNKNOWN — source 12/03 | UNKNOWN until the source is clarified |

For the [public MCP beta](https://verify.aiinfralab.dev/connect.html), provide the original source as `text`, `public_or_synthetic: true`, and these manually selected checks:

```json
[
  {
    "type": "quote",
    "expected": "The preview is available to all users."
  },
  {
    "type": "number",
    "before": "Template count: ",
    "expected": "42",
    "after": "; Release date:"
  },
  {
    "type": "date",
    "before": "Release date: ",
    "expected": "2026-12-01",
    "after": "; Estimated review:"
  },
  {
    "type": "date",
    "before": "Estimated review: ",
    "expected": "2026-12-03",
    "after": "; End of notice."
  }
]
```

Correct only the first expected quote and count to match the source, then run again. Do not reinterpret the ambiguous date or quietly remove the UNKNOWN from the review.

**Observed hosted provider test, 23 Dec 2026 JST, engine v0.4.7-beta:** 1 PASS / 2 FAIL / 1 UNKNOWN; after correcting the two draft errors, 3 PASS / 0 FAIL / 1 UNKNOWN. An earlier trial with a repeated period as an anchor returned UNKNOWN for the numeric/date checks; the example uses unique surrounding labels instead. These are synthetic tests of selected checks, not an independent validation or a guarantee of accuracy. The tool does not fetch/verify sources, decide truth or meaning, or automatically approve an article.

## Would you use this every issue?

For your next three editions or articles, try the free workflow first on public or fictional text. Keep the originals and notes locally.

- Did any selected quote, number or date need correction?
- Was the time for selecting and reviewing checks worthwhile, including manual context review?
- Would saving previous conditions and unresolved issues across devices be worth paying for?

[Share optional, non-sensitive workflow feedback](https://verify.aiinfralab.dev/usage-feedback.html?lang=en#workflow-note). Free is available now. Proposed Pro US$12.99/month before applicable tax is not yet for sale. No obligation.

## 日本語

AIを使ってニュースレター・技術ブログ・記事を書く方向け。公開前に、引用・数値・日付を原文と照合します。この架空例では、対象者と件数の誤りを検出し、修正後も曖昧な日付はUNKNOWNのままです。原文を書き換えず、文脈や出典・未選択の主張は別途確認してください。次の3回の記事作成で無料版を試し、繰り返し使う上での課題を任意でお知らせください。機密・個人情報は入力しないでください。

[無料で原文照合](https://verify.aiinfralab.dev/?utm_source=github#try) · [任意の利用意向](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja#workflow-note)
