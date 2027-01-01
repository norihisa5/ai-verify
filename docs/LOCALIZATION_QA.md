# Translation and localization QA: selected numbers and dates

翻訳・多言語資料に含まれる数字と日付を原文と比較する架空例です。[日本語の手順](#翻訳多言語資料の公開前チェック)

[無料で始める（日本語）](https://verify.aiinfralab.dev/?mode=own&utm_source=github#try) · [日本語の料金・提供範囲](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans) · [ヘルプ・お問い合わせ](https://verify.aiinfralab.dev/support.html?utm_source=github) · [Start Free (English)](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#try) · [Pricing (English)](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans)

日本語の説明は後半にあります。

When a public product announcement or report is translated, a human reviewer may need to verify that selected amounts, counts and dates still agree with the supplied source. W3C's [Internationalization Best Practices](https://www.w3.org/TR/2026/NOTE-international-specs-20260716/) explains why locale-dependent numbers and dates can be misinterpreted. This is a reason to test selected fields, not evidence of customer demand or endorsement.

## Reproduce a fictional check for free

1. Open [VERIFY free browser check](https://verify.aiinfralab.dev/en/?utm_source=github#try) or [the free repeatable review set](https://verify.aiinfralab.dev/review-set.html?utm_source=github).
2. Paste this **fictional English source**, not customer data:

```text
Delivery count: 120 items. Release date: 2026-12-05. Budget: 18000 JPY.
```

3. Manually select the translated draft's three values. Use the **source-side** anchors; retain the entire numeric expression including units. The following JSON can also be used with the public MCP `verify_source_text` beta (see [connection guide](https://verify.aiinfralab.dev/connect.html?utm_source=github#tool-choice)):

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

This is a synthetic workflow, not a customer result or a translation-quality assessment. VERIFY does not translate text, assess translation meaning, automatically extract fields, convert currency or certify an entire document. Review exported conditions and inputs yourself. Free browser checks and the public MCP remain free for public or fictional text. Japan Pro is available: ¥2,178/month including tax, 2,000 checks per UTC calendar month, check-result history and manual rechecks using newly supplied source text. Email sign-in purchasing is available in Japan without a ChatGPT account; Pro is browser-only; automatic monitoring, alerts and saved conditions are not included. [Current pricing and purchase terms](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans) · [Optional feedback](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github#workflow-note).

## 翻訳・多言語資料の公開前チェック

翻訳後の公開資料に含まれる件数・日付・金額を、人が選んで原文と照合する無料の架空例です。上記の元資料を貼り、翻訳側の指定値を原文側のアンカーで照合します。誤った3値はFAIL、修正すると3件PASS。元資料の件数が140に改訂されれば前回条件はFAIL、日付が曖昧ならUNKNOWNです。数値には単位を含め、曖昧な日付は原文の担当者に確認してください。

[無料で再検証](https://verify.aiinfralab.dev/review-set.html?utm_source=github)・[継続利用の改善意向（任意）](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github#workflow-note)。翻訳・自動抽出・意味判断・為替換算・文書全体の品質保証は行いません。公開・架空資料のみ。国内Proは月額2,178円（税込）、UTC暦月2,000照合枠、照合結果履歴・原文再入力による手動再照合に対応（メールログインで購入可・ChatGPTアカウント不要・ブラウザ専用）。無料ブラウザ・公開MCPは無料のままです。[国内Proの料金・購入条件](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans)。照合条件保存・自動監視・通知はProの提供範囲外です。
