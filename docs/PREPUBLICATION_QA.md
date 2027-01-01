# Before publishing: check quotes, numbers and dates against the source

記事・ニュースレターの公開前に、AIが書いた引用・数字・日付を公開原文と照合する手順です。[日本語の説明](#日本語)

[無料で始める（日本語）](https://verify.aiinfralab.dev/?mode=own&utm_source=github#source) · [日本語の料金・提供範囲](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans) · [ヘルプ・お問い合わせ](https://verify.aiinfralab.dev/support.html?utm_source=github) · [Start Free (English)](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#source) · [Pricing (English)](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans)

For newsletter authors, technical bloggers and editors who use AI to draft from a release announcement or public report. Repeat this checklist for each article, not just your first trial. This is a fictional practice example, not customer data.

## Quick workflow

1. Keep the original public passage and the draft side by side.
2. Select up to 12 important quotes, numbers and dates; include units and unique surrounding labels for numeric/date fields.
3. Run the [free browser-local check](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#source) or the [recurring review set](https://verify.aiinfralab.dev/review-set.html?utm_source=github).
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

For the [public MCP beta](https://verify.aiinfralab.dev/connect.html?utm_source=github), provide the original source as `text`, `public_or_synthetic: true`, and these manually selected checks:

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

## Keep a local editor handoff

Use this plain Markdown template in your own editorial notes after a run. It is a manual copy/paste example, not an automatic export or a new hosted feature. Fill it only from the selected check results and the source you actually reviewed.

```markdown
# Pre-publication source check
Article / edition: [local label]
Source version: [your local reference]
Selected checks: 4
First run — PASS 1 / FAIL 2 / UNKNOWN 1
Recheck — PASS 3 / FAIL 0 / UNKNOWN 1

| Item | Final result | Evidence / next action |
|---|---|---|
| Preview audience | PASS | exact invited-testers wording restored |
| Template count | PASS | source states 24 |
| Release date | PASS | source states 2026-12-01 |
| Estimated review | UNKNOWN | source says 12/03; ask for the full date |

Unselected claims, context and attribution: separate editorial review required.
Remaining unresolved items: 1; no automatic publication approval.
```

For a recurring report, keep the local condition file from the [review set](https://verify.aiinfralab.dev/review-set.html?utm_source=github) and restore it for the next supplied source. Compare the selected results and carry unresolved items forward. Do not assume a prior PASS still holds. For your next three editions, record only the following in your own notes:

| Edition | Check preparation + review minutes | Corrections after check | Remaining UNKNOWN | Used again? |
|---|---:|---:|---:|---|
| 1 | — | — | — | — |
| 2 | — | — | — | — |
| 3 | — | — | — | — |

Keep notes and source text local; share only optional, non-sensitive feedback. Use these observations to evaluate whether keeping selected check-result history is worth paying for; no time saving has been established. Japan Pro is available at ¥2,178/month (tax included), including 2,000 checks per UTC calendar month, result history and manual rechecks with newly supplied source text. Saved conditions and automatic monitoring are not included in Pro. [Current pricing and purchase terms](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans).

日本語：照合結果を編集メモにコピーし、前回の未確認項目を次回にも引き継ぐための手動Markdownテンプレートです。自動出力・公開承認ではありません。3回の記事作成で照合の準備・確認時間、修正件数、未確認件数を各自の手元に記録し、履歴保存が継続利用に役立つか確認してください。

## Would you use this every issue?

For your next three editions or articles, try the free workflow first on public or fictional text. Keep the originals and notes locally.

- Did any selected quote, number or date need correction?
- Was the time for selecting and reviewing checks worthwhile, including manual context review?
- Would keeping your check-result history and manually rechecking with newly supplied public source text be worth paying for?

[Share optional, non-sensitive workflow feedback](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github#workflow-note). Free browser checks and the public MCP remain free. Japan Pro is now available; [review current price and terms](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans). International Pro, Expert and Team are not for sale.

## 日本語

AIを使ってニュースレター・技術ブログ・記事を書く方向け。公開前に、引用・数値・日付を原文と照合します。この架空例では、対象者と件数の誤りを検出し、修正後も曖昧な日付はUNKNOWNのままです。原文を書き換えず、文脈や出典・未選択の主張は別途確認してください。次の3回の記事作成で無料版を試し、繰り返し使う上での課題を任意でお知らせください。機密・個人情報は入力しないでください。

### 国内の編集・SEO・公開レポート担当者：次回の1本を検証する

1. 公開予定のAI原稿から、誤っていると訂正が必要になる引用・数値・日付を3〜5個選ぶ。出典URLが不明な場合は[出典候補を探すための準備](https://verify.aiinfralab.dev/?utm_source=github#url-guide)を利用し、候補の原文を自分で開いて確認する。
2. [無料で原文照合](https://verify.aiinfralab.dev/?mode=own&utm_source=github#source)し、不一致は原文と文脈を確認して下書きを修正する。UNKNOWNと未照合部分は別途人が確認する。
3. 次の公開予定の記事でも同様に照合し、準備から修正までの時間・修正した項目数・再利用したかを手元に残す。
4. 反復利用が必要なら、[国内Proの料金・購入条件](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans)を確認。月額2,178円（税込）、月2,000照合枠（UTC暦月）、結果履歴・原文再入力の手動再照合に対応。メールログインで購入可（ChatGPTアカウント不要）、ブラウザ専用。毎月自動更新、次回更新前解約可。照合条件保存、自動監視・通知は未提供。無料ブラウザ・公開MCPは無料のまま。

公開されている編集実務の参考：[日本ファクトチェックセンターのAI活用ガイドライン](https://www.factcheckcenter.jp/info/others/jfc-ai-guideline/)、[株式会社パンタグラフのAI記事制作工程](https://pantograph.co.jp/blog/seo/ai-content-flow.html)。原典確認・人による判断の重要性を理解するための参考であり、VERIFYの利用、提携、推奨または導入実績を意味しません。

[任意の利用意向・改善点](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github#workflow-note)。公開・架空資料のみ。機密や個人情報は入力しないでください。

## Two-source newsroom check: do not mix up attribution

When an AI draft uses two public notices, a phrase or number can be present in a different source yet be wrong for the cited one. Try this fictional editor's exercise in the [free separate-source checker](https://verify.aiinfralab.dev/source-pack.html?utm_source=github). Keep sources separate and inspect the intended mapping before checking. These labels identify fictional passages only; they do not establish their authenticity.

Paste this JSON in the source-pack import field, review the two sources and four checks, then run them:

```json
{
  "public_or_synthetic": true,
  "sources": [
    {
      "label": "Fictional city authority notice",
      "request": {
        "text": "Fictional city authority notice. Applications received: 240; Published: 2026-12-01. The application window is open.",
        "checks": [
          {
            "type": "quote",
            "expected": "The application window is closed."
          },
          {
            "type": "number",
            "expected": "240",
            "before": "Applications received: ",
            "after": "; Published:"
          }
        ]
      }
    },
    {
      "label": "Fictional independent review",
      "request": {
        "text": "Fictional independent review. Applications reviewed: 180; Published: 2026-12-05. The application window is closed.",
        "checks": [
          {
            "type": "quote",
            "expected": "The application window is closed."
          },
          {
            "type": "number",
            "expected": "240",
            "before": "Applications reviewed: ",
            "after": "; Published:"
          }
        ]
      }
    }
  ]
}
```

| Selected check | Observed result | Editorial next step |
|---|---|---|
| Authority: window closed | FAIL | Review context; source says open |
| Authority: received 240 | PASS | Keep the metric and its source distinct |
| Review: window closed | PASS | Confirm attribution/context separately |
| Review: reviewed 240 | FAIL | Source says 180; do not confuse received with reviewed |

Correct the draft and then the corresponding two expected values to the intended exact quote and 180 respectively. Recheck against the unchanged passages. Local provider test, 23 Dec 2026 JST, engine 0.4.7-beta: first 2 PASS / 2 FAIL; revised 4 PASS / 0 FAIL. This does not certify factual accuracy, independence, source authenticity, or publication readiness. It also cannot tell whether the editor chose the right source in the first place.

For the next two editions, compare how often you need to locate the correct passage or restore the same source-specific checks. [Tell us which recurring step is worth simplifying](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github#workflow-note). No confidential, unpublished or personal material in this beta; no purchase or commitment.
