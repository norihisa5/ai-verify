# Check a real open-access editorial before publication

公開論文・編集記事の指定した引用と数値を照合する例です。[日本語の説明](#日本語)

[無料で始める（日本語）](https://verify.aiinfralab.dev/?mode=own&utm_source=github#try) · [日本語の料金・提供範囲](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans) · [ヘルプ・お問い合わせ](https://verify.aiinfralab.dev/support.html?utm_source=github) · [Start Free (English)](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#try) · [Pricing (English)](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans)

A reproducible sample for researchers, editors and recurring research-report authors. This is a provider-run local test, not a customer outcome or an independent assessment. The intentionally incorrect selections below are invented teaching examples, not statements made by the article or PLOS.

## 1. Retrieve the original

Emily J. Chenette (2026), *Twenty years of PLOS One*, PLOS One 21(4), e0345574. [Publisher's article](https://doi.org/10.1371/journal.pone.0345574), published April 3, 2026, Creative Commons Attribution license. Locate the two submission-trend figures and the sentence about disclosure of AI use. The original refers to submission growth for systematic reviews and meta-analyses, not all articles or acceptance rates.

The following are two short **non-contiguous excerpts** from the article, separated by a newline; the text is not a continuous passage:

```text
they increased 27% from 2022–2023, and another 33% from 2023–2024.
All AI use must be disclosed in the manuscript
```

## 2. Reuse three checks

Open the [free recurring review set](https://verify.aiinfralab.dev/review-set.html?utm_source=github), preserving any existing local work first. Paste the excerpts into the source field. Paste this into the profile JSON field:

```json
{"schema":"ai-verify-qa-profile/v1","public_or_synthetic":true,"checks":[{"type":"number","before":"they increased","after":"from 2022–2023"},{"type":"number","before":"and another","after":"from 2023–2024"},{"type":"quote"}],"required":[],"arithmetic":null}
```

In the selected values field, paste these deliberately incorrect values (do not cite them as facts):

```json
{"selected":["33%","27%","All AI use may be disclosed"],"reported":""}
```

Confirm the supplied material is public; run the source checks. Review the original, correct the draft and manually select the corrected values:

```json
{"selected":["27%","33%","All AI use must be disclosed"],"reported":""}
```

Run again. Keep the same source and conditions, and if using the comparison, explicitly pair the corresponding items. To practice detecting a regression, change only the second expected value to 27% and recheck. Do not alter the source to make a draft pass.

## 3. Expected/observed results

Local reference implementation, engine v0.4.7-beta, tested Dec 24, 2026 JST. These are selected checks using the short manually supplied excerpts, not live-hosted or full-PDF tests.

| Run | First period | Second period | Quotation |
|---|---|---|---|
| Intentionally incorrect | FAIL | FAIL | FAIL |
| Corrected | PASS | PASS | PASS |
| Regression | PASS | FAIL | PASS |
| Missing numerical excerpt (corrected values) | UNKNOWN | UNKNOWN | PASS |
| Duplicated source excerpts (corrected values) | UNKNOWN | UNKNOWN | PASS |

The local review-set comparison reported all three FAIL → PASS after correction, and PASS → FAIL on the second figure during the regression. The scope is only literal or anchored-value agreement with supplied text; source authenticity, context, scientific correctness, attribution, and unselected claims still require human review. These are manually selected values, not automatic draft extraction or draft-binding tests.

## 4. Is this worth repeating?

For another article, use authorized public/open material only. Keep a copy of the condition set locally using the existing review-set export and restore workflow. Record the preparation minutes, review minutes, corrections, remaining UNKNOWN and whether a saved condition set was useful on another day. No confidential or unpublished manuscripts, source text or personal data should be submitted as feedback. Share optional non-sensitive workflow feedback at [VERIFY beta feedback](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github#workflow-note): which task repeats, where preparation is difficult, and whether cross-device history would help. No purchase, automatic monitoring, affiliation with PLOS or certification is implied.

## 日本語

公開論文の編集者・研究者向けの再現例です。年度別数値2件の入れ替えと引用の改変を局所的に検出し、修正後の再照合、再改変時の不一致、原文欠落・重複時のUNKNOWNをローカル参考実装で確認しました。数値の意味・引用の文脈・論文全体の正しさは判定しません。上記の条件JSONを無料レビューセットに入力し、別日に公開資料でもう一度試すことで準備時間と継続利用価値を比較できます。[任意の改善意見](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github#workflow-note)。本番・実顧客・PDF全体の実証ではありません。未公開原稿・機密資料は使わないでください。
