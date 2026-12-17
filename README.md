# AI VERIFY

Deterministic checks for quotes, numeric fields, and dates against source text you provide.

**[Try the free browser demo](https://ai-verify-web-beta.pointypivot1024.chatgpt.site)** · **[For AI agents](docs/agents.md)** · **[Beta feedback and questions](https://github.com/norihisa5/ai-verify/issues)** · [日本語の使い方](docs/getting-started-ja.md) · [日本語](#日本語)

The public demo runs in your browser. It does not send the source text you enter to the AI VERIFY server. Use public material or fictional examples for this beta.

This repository contains documentation and fictional request examples. The verification engine, an installable package, and an SDK are not distributed in this repository. Hosted MCP/API access is invitation-only; external client onboarding is being validated individually. The owner's connected ChatGPT environment has been tested.

## What a result means

| Result | Meaning |
|---|---|
| PASS | The specified quote or selected field matches the supplied text under the supported rules. |
| FAIL | The quote is absent, or the selected supported value differs. |
| UNKNOWN | The field is ambiguous, unsupported, or cannot be checked with the supplied boundaries. |

PASS does not establish that the information is true, that a source is authentic, or that a quote supports an answer's meaning. UNKNOWN must not be treated as verified. The JSON `status` uses lowercase values: `pass`, `fail`, or `unknown`.

## Try it in a minute

1. Open the [browser demo](https://ai-verify-web-beta.pointypivot1024.chatgpt.site). No sign-in or card is required.
2. Try the matching, mismatching, and unknown examples.
3. Paste a short excerpt from a public document you use in your work.
4. Add a quote, number including its unit/currency, or a complete date. Numbers and dates require the literal text immediately before and after the target.
5. Compare the result with the original. Include input preparation and rechecking when judging whether it saves time.

For the fictional source `Revenue: 500万円。`, use:

```json
{
  "text": "Revenue: 500万円。",
  "checks": [
    {
      "type": "number",
      "expected": "500万円",
      "before": "Revenue:",
      "after": "。"
    }
  ]
}
```

This returns PASS. Changing the expected value to `600万円` returns FAIL. Moving `万円` into `after` and checking only `500` returns UNKNOWN: that omits part of the value. See [three complete requests](examples/requests.json).

## Scope and limits

- Source text: up to 60,000 Unicode code points; 1–12 checks per request.
- Quotes: NFC and whitespace normalization; up to 1,000 characters. No paraphrase or meaning check.
- Numeric/date fields: uniquely identifying surrounding text; each expected value and boundary up to 120 characters.
- Include units, currency, signs, and scale in the value. Arbitrary unit conversion is not supported.
- Dates require year, month, and day. Missing years are not inferred.
- URL/PDF retrieval, source authenticity, and semantic fact checking are not supported.

The browser demo uses `execution_mode: "browser_local"`. Hosted results use `"hosted"`. A local browser result does not show that a hosted API request was made. Verification IDs and hashes are not evidence that a source is authentic.

## MCP and API beta

Browser agents can start with the [agent guide](docs/agents.md), [llms.txt](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/llms.txt), and [input schemas](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/schemas/browser-tool-input.schema.json). Compatible browsers may discover the experimental `ai_verify_check_text` WebMCP tool while the demo page is open. It uses the same local engine and displays the result in the page. Incompatible browsers can use the form. This is separate from a hosted MCP server; browser-agent compatibility must be checked before integration.

Read [MCP beta access](docs/MCP_BETA.md). There is no general API-key signup, public hosted endpoint access, or production SLA. Do not paste a private credential into a GitHub Issue.

We are looking for the first **five developers or researchers** who already check AI output against public material. Try one real task, measure the whole workflow, and tell us whether you would use it on a different day. Use this repository's [beta feedback and bug report forms](https://github.com/norihisa5/ai-verify/issues) for information you can discuss publicly. You can also [contact @kinshicho555](https://x.com/kinshicho555?s=11) with your use case.

## Privacy

The browser demo has no analytics tag, input upload, or app-side persistent storage. The hosting provider still serves the page and may keep access logs. The hosted invitation beta processes requests on a server; its platform log retention has not been established. See [privacy and results](docs/PRIVACY.md).

## 日本語

AI VERIFYは、AIが出力した引用・数値・日付を、提供された原文と機械的に照合するツールです。

**[無料Web体験版はこちら](https://ai-verify-web-beta.pointypivot1024.chatgpt.site)**。ログイン不要でブラウザ内で処理し、入力原文をAI VERIFYサーバーへ送信しません。βでは公開資料・架空サンプルのみをお使いください。

PASSは原文との一致を表し、情報の真偽・意味・出典の真正性を保証しません。UNKNOWNは確認済みとして扱えません。数値には単位・通貨を含め、対象の直前・直後の文字列を指定します。URL・PDFからの原文取得や任意の単位換算は未対応です。

このリポジトリは導入文書と架空JSONの公開用です。MCP/APIの業務利用は招待制で、環境ごとに接続を確認します。汎用APIキー・自動課金・SDKはまだ提供していません。

**[AIエージェント向けの入口](docs/agents.md)**も用意しています。機械可読の案内・入力スキーマ・架空3例を公開し、対応ブラウザ向けにはWebMCPによるローカル照合を実験実装しています。ページを開いている間だけ利用でき、非対応環境では通常の画面から試せます。サーバー型MCP/APIの一般開放ではありません。

公開資料の確認業務で試せる開発者・リサーチ担当者を、最初の5名募集しています。まず1件を10分ほど試し、入力準備・再確認を含む所要時間と、別の日にも使いたい作業を教えてください。[GitHubのβ参加・不具合報告フォーム](https://github.com/norihisa5/ai-verify/issues)で、公開できる用途や感想を受け付けています。[X @kinshicho555](https://x.com/kinshicho555?s=11)の募集投稿への返信、または利用可能なDMでも相談できます。原文や機密情報の送付は不要です。

AI INFRA LAB · Project 001 · Engine 0.4.3-beta
