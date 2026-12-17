# AI VERIFY

Deterministic checks for quotes, numeric fields, and dates against source text you provide.

Does a quotation in an AI-written draft actually occur in the source passage? Paste a public article and check up to 12 selected quotations together. You can also check full numeric fields and dates. These are workflows to test, not proven customer outcomes. A paraphrase can fail the literal check even when its meaning is similar.

**[Choose your AI and setup](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#downloads)** · **[Try the free browser demo](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/en/)** · **[For AI agents](docs/agents.md)** · **[Feedback and questions](https://github.com/norihisa5/ai-verify/issues)** · [日本語の使い方](docs/getting-started-ja.md) · [日本語](#日本語)

The public demo runs in your browser. It does not send the source text you enter to the AI VERIFY server. Use public material or fictional examples for this beta.

This repository contains documentation and fictional request examples. Verification-engine source and an SDK are not distributed here. The public MCP beta exposes two read-only tools without an API key or payment signup. Remote inputs are processed on a server; use public or fictional material only. The separate development instance and evidence-handoff alpha remain owner-only.

## Choose your AI

| AI client | Available setup |
|---|---|
| ChatGPT | [Manual beta plugin ZIP and steps](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/plugin.html) |
| Claude / Claude Desktop | [Remote-connector URL and setup ZIP](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#downloads) |
| Claude Code | [Project settings entry and setup ZIP](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#downloads) |
| GitHub Copilot CLI | [CLI settings entry and setup ZIP](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#downloads) |
| Gemini CLI | [Streamable HTTP settings entry and setup ZIP](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#downloads) |

The guides and downloads are published. ZIP import and calls in these target clients remain unverified; an available guide is not a tested integration. Follow the client-specific steps, preserve existing settings, and check actual tool output. This describes Gemini CLI, not the consumer Gemini chat app. Copilot CLI settings are separate from VS Code settings. Public-directory submission/approval is not complete.

Public MCP endpoint: `https://ai-verify-web-beta.pointypivot1024.chatgpt.site/api/mcp`. Tools: `verify_source_text` and `verify_draft_quotes`. See [connection details and examples](docs/MCP_BETA.md) and [processing/privacy](docs/PRIVACY.md).

## What a result means

| Result | Meaning |
|---|---|
| PASS | The specified quote or selected field matches the supplied text under the supported rules. |
| FAIL | The quote is absent, or the selected supported value differs. |
| UNKNOWN | The field is ambiguous, unsupported, or cannot be checked with the supplied boundaries. |

PASS does not establish that the information is true, that a source is authentic, or that a quote supports an answer's meaning. UNKNOWN must not be treated as verified. The JSON `status` uses lowercase values: `pass`, `fail`, or `unknown`.

## Try one task

1. Open the [browser demo](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/en/). No sign-in or card is required.
2. Try the matching, mismatching, and unknown examples.
3. Choose the option to start with your own text, then paste a short excerpt from a public article, price page or announcement you use. A URL alone is not fetched.
4. Add a quote, number including its unit/currency, or a complete date. Numbers and dates require the literal text immediately before and after the target.
5. Compare the result with the original. Include input preparation and rechecking when judging whether it saves time.

For the fictional source `Revenue: 500万円。`, use these public MCP `verify_source_text` arguments:

```json
{
  "public_or_synthetic": true,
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

## Several quotations from one source

Open [Add multiple quotations](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/en/#quotes), paste one quotation per line without outer quotation marks, then choose **Set these quotations as checks**. This replaces the current checks. Use one source passage at a time, confirm it is public or fictional, and run the check. Up to 12 quotations, each up to 1,000 Unicode code points.

Compare the full task with your current method: browser Find, your existing assertions or trace, or the AI’s own citation/grounding checks. Include finding and pasting the source, choosing checks, and rechecking results. If it adds work or misses the problem you care about, tell us. It does not find sources, assess whether a quotation is used in context, or judge whether a claim is true.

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

Read [public MCP setup](docs/MCP_BETA.md). The public endpoint uses no authentication; there is no separate API-key signup, automatic billing or production SLA. Do not paste credentials or private material into a GitHub Issue.

We are looking for the first **five people**, working individually or in a team, who already check AI-written articles, proposals, comparison tables or notes against public material. Try one real task, measure the whole workflow, and tell us whether you would use it on a different day. Use this repository's [beta feedback and bug report forms](https://github.com/norihisa5/ai-verify/issues) for information you can discuss publicly. You can also [contact @kinshicho555](https://x.com/kinshicho555?s=11) with your use case.

## Privacy

The browser demo has no analytics tag, input upload, or app-side persistent storage. The hosting provider still serves the page and may keep access logs. The public MCP beta processes requests on a server; its platform log retention has not been established. See [privacy and results](docs/PRIVACY.md).

## 日本語

**AIが作った引用文、原文と同じ？**

AIの下書きにある引用文が、公開記事の原文にあるか。出典ごとに最大12件の引用文をまとめて照合できます。言い換えでも不一致になり、意味が誤りだとは断定しません。AI VERIFYは、引用元の記事・ページの文章と、あなたが指定した数字・日付・引用が一致するかを確認するツールです。本文をコピーして貼り付け、確認したい項目を入力します。指定していない箇所や、内容の真偽は判定しません。

**[無料Web体験版はこちら](https://ai-verify-web-beta.pointypivot1024.chatgpt.site)**。ログイン不要でブラウザ内で処理し、入力原文をAI VERIFYサーバーへ送信しません。βでは公開資料・架空サンプルのみをお使いください。

PASSは原文との一致を表し、情報の真偽・意味・出典の真正性を保証しません。UNKNOWNは確認済みとして扱えません。数値には単位・通貨を含め、対象の直前・直後の文字列を指定します。URL・PDFからの原文取得や任意の単位換算は未対応です。

[使うAIを選ぶ・導入手順](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#downloads)から、ChatGPT・Claude・Claude Code・Copilot CLI・Gemini CLI向けの配布ファイルと接続方法を確認できます。ChatGPT用は手動追加βパッケージ、他のAI用は設定・手順ZIPです。ZIP取込や各AIでの実機導入・呼出は未確認で、公開ディレクトリ審査・掲載も未完了です。接続だけで全回答を自動検査するものではありません。

このリポジトリは導入文書と架空JSONの公開用です。公開MCPβは認証・APIキー・支払登録なしで、公開/架空の原文だけを受け付けます。接続版はサーバーで処理します。別の開発用本体と工程検査alphaは本人限定のままです。自動課金・SDKは提供していません。

**[AIエージェント向けの入口](docs/agents.md)**も用意しています。機械可読の案内・入力スキーマ・架空3例を公開し、対応ブラウザ向けにはWebMCPによるローカル照合を実験実装しています。ページを開いている間だけ利用でき、非対応環境では通常の画面から試せます。このブラウザ向け機能と、公開MCPβのサーバー処理は別です。

AIで記事・提案書・比較表・学習メモを作り、公開情報を見直している方を募集しています。個人・法人、職種は問いません。まず5名のいつもの作業で、入力準備・再確認まで含めて手間が減るか、別の日にも使いたいか、使いにくい点を確かめたいと考えています。[GitHubのβ参加・不具合報告フォーム](https://github.com/norihisa5/ai-verify/issues)で、公開できる用途や感想を受け付けています。[X @kinshicho555](https://x.com/kinshicho555?s=11)の募集投稿への返信、または利用可能なDMでも相談できます。原文や機密情報の送付は不要です。

AI INFRA LAB · Project 001 · Engine 0.4.3-beta


## Use an already connected AI / 接続済みのAIから依頼する

After adding the public connection in your client, ask:

> Use AI VERIFY to compare the explicit quotations in this draft with the supplied public source passage. Show matches, mismatches and unchecked scope. Recheck the revised draft after a correction.

The caller must obtain the actual source text. `verify_draft_quotes` prepares up to 12 explicitly quoted spans from one source and a draft; it does not verify attribution, unquoted claims or meaning. `verify_source_text` checks selected quotes and complete anchored numeric/date fields. Both public tools require `public_or_synthetic: true`.

接続済みのAIでは、サイトのフォームへ貼り直さず「この公開原文と回答案の引用を照合して。不一致と未確認の範囲も示して」と依頼します。原文取得・出典の選択・修正後の再確認は呼出側の作業です。原文が得られなければ未確認のままにします。入力はサーバーで処理するため、秘密や個人情報は送らないでください。


## Latest public beta updates / 更新履歴

[Latest public beta updates / 最新の更新内容](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#updates) — Web release 18 added unsigned check records to both remote tools: request fingerprint, source-text hash, counts and explicit zero-check outcomes. A check record is not proof of truth or source authenticity. No record lookup or storage is provided. 公開MCPの照合記録を追加しました。入力・原文のハッシュ、検査件数、未検査の区別を返します。署名付き証明ではありません。


**Web release 20 (2026-12-17):** Both public MCP tools may now return a `quote_repair` advisory for a failed quotation: an actual nearby text candidate and its source offsets, when a bounded lexical search finds a sufficiently distinct match. Ambiguous or weak matches are not suggested. The result remains FAIL; revise and recheck separately. This is not a semantic or factual check, and is not added to the browser-local demo. [Repair guide](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#repair).

公開MCP版20では、不一致の引用に対し、原文に実在する修正候補を返せるようになりました。曖昧な候補は出さず、判定はFAILのままです。修正・再照合は別操作です。ブラウザ内照合は従来どおりです。


## First connected task / 接続後の最初の1工程

**Web release 21 (2026-12-18):** [English practical guide](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/guides/check-ai-quotes.html) · [日本語の実用ガイド](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/guides/ai-quote-check-ja.html). Start with an included fictional source and draft, inspect a mismatch, revise the quotation and check again. The [connection page](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html) now offers copy buttons for the endpoint, Claude Code setup command and the workflow request. These are setup aids; installation and tool calls in each target AI client remain unverified. Public or fictional material only; remote checks run on a server.

公開原文の準備・引用の修正・再照合までを、普段使うAI内で試すための案内です。接続案内のコピー機能と、原文・回答案入りの架空例を追加しました。現在のFind/grep等と、導入・入力準備・修正後の確認を含む全工程で比べてください。時短・利用人数・競合優位は未測定です。
