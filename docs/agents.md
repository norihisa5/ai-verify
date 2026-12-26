# AI VERIFY for AI agents / エージェント向け導入

日本語：普段のAIから公開原文の引用・数値・日付を照合。直接接続できない場合も、依頼文とJSONで無料Web版を使えます。[日本語の利用手順（スマホを含む）](https://verify.aiinfralab.dev/use-ai.html?utm_source=github) · [無料で始める](https://verify.aiinfralab.dev/?mode=own&utm_source=github#try) · [料金・提供範囲](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans)

[Use VERIFY with your AI](https://verify.aiinfralab.dev/en/use-ai.html?utm_source=github) · [Start Free](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#try) · [Pricing](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans)

Before publishing an AI-written article or report, compare selected quotes with public source text already in hand, correct the quotation and recheck against the same source. The browser entry needs no signup or AI setup. Explicit anchored numeric/date checks remain available. Source discovery, reference management, attribution and judgement of meaning remain in your research workflow. It does not decide truth or source authenticity.

| Need | Entry point | Current access |
|---|---|---|
| A human or browser agent tries one document | [Public verification page](https://verify.aiinfralab.dev/?utm_source=github) | Free, no login; works through the visible form. |
| A compatible browser agent calls a structured tool | `ai_verify_check_text` on the open verification page | Experimental WebMCP; availability is shown on the page. Not verified with every client. |
| An AI client or server calls the public MCP | [Public MCP setup](MCP_BETA.md) · [Choose your AI](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads) | Two read-only tools, Streamable HTTP, no API key. Calls in an already-connected ChatGPT session have been verified using fictional material. Other target-client installations and mobile calls remain unverified; no paid API/SDK or automatic billing through these public tools. |

## Discover the interface

- [Bilingual agent guide](https://verify.aiinfralab.dev/agents.html?utm_source=github)
- [llms.txt](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/llms.txt)
- [Custom service description JSON](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/ai-verify.json)
- [Browser tool input schema](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/schemas/browser-tool-input.schema.json)
- [Engine input schema](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/schemas/verify-input.schema.json)
- [Three synthetic browser-tool requests](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/examples/verify-requests.json)

These static files describe the service. They are not an MCP Registry entry, an A2A agent card or a promise that a crawler has indexed the site. The guide itself does not register a tool; open the main verification page.

## Give this task to a browser agent

```text
Open https://verify.aiinfralab.dev/en/?mode=own#try .
Check the quotations, complete numeric fields and dates from my public-source report.
If available, call ai_verify_check_text with public_or_synthetic=true.
Otherwise use the visible form, or report that browser access is unavailable.
Use complete units/currency and unique before/after anchors for numbers and dates.
Do not rewrite source material merely to get PASS.
Recheck FAIL and UNKNOWN; do not label either as verified.
PASS means literal/field agreement only, not truth, entailment or authenticity.
```

公開資料や架空サンプルに限り、原文と照合項目を渡します。`public_or_synthetic: true` は機密・個人情報・認証情報を含まない確認です。WebMCPの実装は実験的で、対応環境かどうかを実際に確認してから組み込んでください。

## Browser tool example

```json
{
  "text": "Sample Company\n売上高：500百万円。公表日：2026年12月17日。",
  "checks": [
    {"type": "quote", "expected": "Sample Company"},
    {"type": "number", "expected": "500百万円", "before": "売上高：", "after": "。公表日："},
    {"type": "date", "expected": "2026-12-17", "before": "公表日：", "after": "。"}
  ],
  "public_or_synthetic": true
}
```

The synthetic example returns `status: "pass"` and `execution_mode: "browser_local"`, with per-check evidence shown in the same page. The browser tool and public MCP `verify_source_text` require `public_or_synthetic: true`; the lower-level engine input schema describes only `text` and `checks`. Changing the number to `600百万円` returns `fail`. Passing only `500` with `after: "百万円。公表日："` returns `unknown`.

No automatic URL/PDF retrieval or arbitrary unit conversion by these tools. The separate visible web form offers local import of public PDF text and supported files. Limits: 60,000 source Unicode code points, 1–12 checks, quote 1,000, numeric/date values and each anchor 120. For this browser tool, inputs/results stay in the page and the page does not submit them to AI VERIFY servers. Public MCP calls process supplied inputs on the server. Your agent or extension provider may process tool inputs independently. See [privacy](PRIVACY.md).

## Public MCP draft-quote preparation

Use [client-specific guides and ZIPs](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads) for ChatGPT, Claude, Claude Code, GitHub Copilot CLI or Gemini CLI. `verify_draft_quotes` receives `source_text`, `draft` and `public_or_synthetic: true`, prepares up to 12 explicit double-quoted spans, and returns their draft positions and checked/unchecked scope. No quotes, malformed quotes or overflow return UNKNOWN/zero checks. This does not choose source attribution or check unquoted claims. See [the fictional example](MCP_BETA.md#one-fictional-check).

## Pilot acceptance

Start with one public-material task and compare preparation, checking, correction and rechecking with your existing method. Timings and a return visit are optional. Report the browser/agent, whether the tool was discovered, expected/actual status and whole-workflow effort. [Open the beta form](https://github.com/norihisa5/ai-verify/issues/new?template=beta_feedback.yml). This is public: no private source, account email or credentials.

Browser tool checks are not proof of a hosted call or a tested client integration. After adding the public endpoint, check tool discovery and an actual fictional call in that client before using a public-material workflow.



## Source context and corrected rechecks / 原文の前後と修正再照合

**Web releases 26–29:** Browser-local results show surrounding source text. Failed quotations may show a bounded advisory candidate from the supplied source. Review the context, explicitly select a candidate or manually edit the quotation, then run a new check. An edited quotation is unchecked until a separate run; the previous verdict and ID are reference-only. Source/structure changes clear the reference. No persistent storage or input transmission was added. Weak or ambiguous candidates abstain. Meaning and attribution require human review.

**Listing update:** [mcptest.io](https://mcptest.io/servers/ai-verify/) also lists AI VERIFY after [PR 877](https://github.com/integry/mcptest/pull/877) merged. Four independent media confirmed; listings are not proof of installation or real usage.

## Web releases 30–32 / 最新更新

Web30: Browser shows explicit draft quotation candidates, selected and unchecked candidates, and includes the scope in a recheck request. See [mixed verification workflow](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/examples/agent-review-workflow.json).

Web31 (engine 0.4.4-beta): Select a full source value to prepare surrounding number/date anchors without changing the expected value. Check separately. Numeric fragments cut after a grouping or decimal separator return UNKNOWN. The 422-case internal regression corpus is not a production accuracy score.

Web32: [Historical public earnings example](https://verify.aiinfralab.dev/guides/check-financial-figures.html?utm_source=github) and [machine-readable input](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/examples/public-financial-figure.json). Load intentionally mixed checks in the browser or use the JSON with the existing public MCP tool. Selected-field agreement only; no source authentication, metric calculation, conversion or investment advice. Two public remote tools and five existing ZIPs unchanged.

Web26–29は引用の前後・原文候補・手動修正後の別照合を追加。候補だけでFAILを変更せず、編集後は未照合。Web30は明示引用候補の選択・未照合の内訳。Web31は原文中の完全値選択から前後を補助入力（AIの値は不変）、分割値はUNKNOWN。Web32は過去の公開決算資料の抜粋を用いた数値照合例。原文取得・真偽・意味・換算・計算は対象外。実務の利用・時短は未測定。


## Web33 — shareable selected-check summary / 原文を含まない照合記録

After an actual browser-local check, choose **Copy check summary without source text**. The Markdown summary contains the current verification ID, engine, UTC timestamp, normalized supplied-text SHA-256 (Unicode NFC and normalized whitespace), selected counts and each item's type/status/reason. Raw source, expected/observed values, anchors and excerpts are omitted. Input edits invalidate it until a fresh check. The hash can correlate a known normalized passage; this record is unsigned, not proof of authenticity, truth, meaning or independent verification. Retain original input separately to reproduce. Review before sharing in a note, PR or agent log. No new network request, persistent storage or tracking. Hosted MCP tools, the existing JSON output and five setup ZIPs are unchanged.

原文・値・抜粋を含めず、現在の照合判定・件数・理由・ID・時刻・エンジン・正規化原文のSHA-256をMarkdownでコピーできます。入力を編集すると旧記録は無効となり、再照合が必要です。署名なし、出典真正性・真偽・意味の証明ではありません。再現には元入力が別途必要です。ハッシュで既知の原文と照合可能なため共有前に内容を確認してください。入力送信・永続保存・追跡の追加なし。実務での利用・継続への効果は未確認です。

[Shareable check summary guide / 共有用照合記録の説明](https://verify.aiinfralab.dev/connect.html?utm_source=github#share-record).

For the two hosted MCP tools, use the existing structured receipt and actual returned per-item statuses. A browser summary is not proof of a hosted call. Do not reconstruct an omitted field or turn UNKNOWN into a verified claim.
