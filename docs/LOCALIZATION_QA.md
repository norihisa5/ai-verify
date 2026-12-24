# Translation and localization QA: selected numbers and dates

日本語の説明は後半にあります。

When a public product announcement or report is translated, a human reviewer may need to verify that selected amounts, counts and dates still agree with the supplied source. W3C's [Internationalization Best Practices](https://www.w3.org/TR/2026/NOTE-international-specs-20260716/) explains why locale-dependent numbers and dates can be misinterpreted. This is a reason to test selected fields, not evidence of customer demand or endorsement.

## Reproduce a fictional check for free

1. Open [VERIFY free browser check](https://verify.aiinfralab.dev/en/?utm_source=github#try) or [the free repeatable review set](https://verify.aiinfralab.dev/review-set.html?utm_source=github).
2. Paste this **fictional English source**, not customer data:

```text
Delivery count: 120 items. Release date: 2026-12-05. Budget: 18000 JPY.
```

3. Manually select the translated draft's three values. Use the **source-side** anchors; retain the entire numeric expression including units. The following JSON can also be used with the public MCP `verify_source_text` beta (see [connection guide](https://verify.aiinfralab.dev/connect.html#tool-choice)):

```json
{"public_or_synthetic":true,"text":"Delivery count: 120 items. Release date: 2026-12-05. Budget: 18000 JPY.","checks":[{"type":"number","expected":"108 items","before":"Delivery count: ","after":". Release date:"},{"type":"date","expected":"2026-05-12","before":"Release date: ","after":". Budget:"},{"type":"number","expected":"1800 JPY","before":"Budget: ","after":"."}]}
```

4. Recheck after the reviewer corrects the three expected fields to `120 items`, `2026-12-05`, `18000 JPY`. Download the review-set conditions JSON and restore it on the next review if useful.
5. Test the same corrected conditions against a revised source with `140 items` instead of `120 items`. Separately, test a source with ambiguous `05/12/2026` instead of the ISO date; confirm the actual date with the source owner rather than treating UNKNOWN as a PASS.

Results reproduced using the pinned web engine v0.4.7-beta in a local test on 24 December 2026:

| Fictional source/selected fields | Count | Date | Budget |
|---|---|---|---|
| Three intentionally wrong selected values | FAIL | FAIL | FAIL |
| Corrected selected values | PASS | PASS | PASS |
| Revised source, 140 items | FAIL | PASS | PASS |
| Ambiguous date in source | PASS | UNKNOWN | PASS |

This is a synthetic workflow, not a customer result or a translation-quality assessment. VERIFY does not translate text, assess translation meaning, automatically extract fields, convert currency or certify an entire document. Review exported conditions and inputs yourself. Free handles public or fictional text; Pro is not available for purchase. [Optional feedback on repeat-use needs](https://verify.aiinfralab.dev/usage-feedback.html?lang=en#workflow-note).

## 翻訳・多言語資料の公開前チェック

翻訳後の公開資料に含まれる件数・日付・金額を、人が選んで原文と照合する無料の架空例です。上記の元資料を貼り、翻訳側の指定値を原文側のアンカーで照合します。誤った3値はFAIL、修正すると3件PASS。元資料の件数が140に改訂されれば前回条件はFAIL、日付が曖昧ならUNKNOWNです。数値には単位を含め、曖昧な日付は原文の担当者に確認してください。

[無料で再検証](https://verify.aiinfralab.dev/review-set.html?utm_source=github)・[継続利用の改善意向（任意）](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja#workflow-note)。翻訳・自動抽出・意味判断・為替換算・文書全体の品質保証は行いません。公開・架空資料のみ。Proは未販売です。
