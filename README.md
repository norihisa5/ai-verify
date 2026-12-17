# AI VERIFY

> **Public MCP beta — December 17, 2026:** [ChatGPT ZIP and setup](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/plugin.html) · [Download ai-verify-0.1.0.zip](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/plugins/ai-verify-0.1.0.zip) · [Processing and privacy](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/plugin-privacy.html). The public endpoint is `https://ai-verify-web-beta.pointypivot1024.chatgpt.site/api/mcp`, with no API key or payment signup. It exposes two read-only tools for public/fictional text: selected-field checks and quoted-span preparation. Remote inputs are processed on the server. Public-directory review/listing and ChatGPT ZIP-import verification are not complete. Earlier invitation-only references below describe the separate developer instance; its evidence-handoff alpha remains private.
>
> **公開MCPβを追加しました。** 上のZIPはChatGPTでの手動追加用です。公開ディレクトリ掲載・このブラウザでのZIP追加確認は未完了です。APIキー・支払登録は不要。原文と回答案をAIから渡す方式で、公開資料・架空例のみをサーバーで処理します。Webのブラウザ内処理とは区別してください。従来の招待制という記述は別の開発用インスタンスの説明です。


Deterministic checks for quotes, numeric fields, and dates against source text you provide.

Does a quotation in an AI-written draft actually occur in the source passage? Paste a public article and check up to 12 selected quotations together. You can also check full numeric fields and dates. These are workflows to test, not proven customer outcomes. A paraphrase can fail the literal check even when its meaning is similar.

**[Try the free browser demo](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/en/)** · **[For AI agents](docs/agents.md)** · **[Try from ChatGPT — invitation beta](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/en/#plugin)** · **[Beta feedback and questions](https://github.com/norihisa5/ai-verify/issues)** · [日本語の使い方](docs/getting-started-ja.md) · [日本語](#日本語)

The public demo runs in your browser. It does not send the source text you enter to the AI VERIFY server. Use public material or fictional examples for this beta.

This repository contains documentation and fictional request examples. The verification engine, an installable package, and an SDK are not distributed in this repository. Hosted MCP/API access is invitation-only; external client onboarding is being validated individually. The owner's connected ChatGPT environment has been tested.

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

Read [MCP beta access](docs/MCP_BETA.md). There is no general API-key signup, public hosted endpoint access, or production SLA. Do not paste a private credential into a GitHub Issue.

We are looking for the first **five people**, working individually or in a team, who already check AI-written articles, proposals, comparison tables or notes against public material. Try one real task, measure the whole workflow, and tell us whether you would use it on a different day. Use this repository's [beta feedback and bug report forms](https://github.com/norihisa5/ai-verify/issues) for information you can discuss publicly. You can also [contact @kinshicho555](https://x.com/kinshicho555?s=11) with your use case.

## Privacy

The browser demo has no analytics tag, input upload, or app-side persistent storage. The hosting provider still serves the page and may keep access logs. The hosted invitation beta processes requests on a server; its platform log retention has not been established. See [privacy and results](docs/PRIVACY.md).

## 日本語

**AIが作った引用文、原文と同じ？**

AIの下書きにある引用文が、公開記事の原文にあるか。出典ごとに最大12件の引用文をまとめて照合できます。言い換えでも不一致になり、意味が誤りだとは断定しません。AI VERIFYは、引用元の記事・ページの文章と、あなたが指定した数字・日付・引用が一致するかを確認するツールです。本文をコピーして貼り付け、確認したい項目を入力します。指定していない箇所や、内容の真偽は判定しません。

**[無料Web体験版はこちら](https://ai-verify-web-beta.pointypivot1024.chatgpt.site)**。ログイン不要でブラウザ内で処理し、入力原文をAI VERIFYサーバーへ送信しません。βでは公開資料・架空サンプルのみをお使いください。

PASSは原文との一致を表し、情報の真偽・意味・出典の真正性を保証しません。UNKNOWNは確認済みとして扱えません。数値には単位・通貨を含め、対象の直前・直後の文字列を指定します。URL・PDFからの原文取得や任意の単位換算は未対応です。

[ChatGPTからの試用相談・接続済みAIへの依頼文](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/#plugin)も公開しています。接続済みの本人環境で動作を確認していますが、外部は招待と環境ごとの確認が必要です。誰でも追加できる公開プラグインではなく、接続だけで全回答を自動検査するものではありません。

このリポジトリは導入文書と架空JSONの公開用です。MCP/APIの業務利用は招待制で、環境ごとに接続を確認します。汎用APIキー・自動課金・SDKはまだ提供していません。

**[AIエージェント向けの入口](docs/agents.md)**も用意しています。機械可読の案内・入力スキーマ・架空3例を公開し、対応ブラウザ向けにはWebMCPによるローカル照合を実験実装しています。ページを開いている間だけ利用でき、非対応環境では通常の画面から試せます。サーバー型MCP/APIの一般開放ではありません。

AIで記事・提案書・比較表・学習メモを作り、公開情報を見直している方を募集しています。個人・法人、職種は問いません。まず5名のいつもの作業で、入力準備・再確認まで含めて手間が減るか、別の日にも使いたいか、使いにくい点を確かめたいと考えています。[GitHubのβ参加・不具合報告フォーム](https://github.com/norihisa5/ai-verify/issues)で、公開できる用途や感想を受け付けています。[X @kinshicho555](https://x.com/kinshicho555?s=11)の募集投稿への返信、または利用可能なDMでも相談できます。原文や機密情報の送付は不要です。

AI INFRA LAB · Project 001 · Engine 0.4.3-beta


## Using connected ChatGPT / ChatGPT内からの利用

Once your invitation and connection have been confirmed, you can ask:

> Use AI VERIFY to compare the quotations and supported numeric/date fields in this draft with the original public source passages. Show what matches, what differs, and what remains unchecked.

The AI caller still has to obtain the source text and prepare the checks. You do not need to open the demo page to run a connected hosted tool. This is not automatic inspection of all conversations or every answer. Use public or fictional text only; the hosted tool processes supplied text on a server, unlike the browser-local demo.

接続済みのChatGPTでは、サイトを開かずに「この回答の引用・対応する数値と日付を、公開の原文とAI VERIFYで照合して。未確認も示して」と依頼できます。原文の取得と確認項目の準備は呼出側のAIが行い、原文が得られなければ確認できません。外部は招待と環境ごとの接続確認が必要です。公開資料・架空例のみを使い、サーバーで処理する接続版とブラウザ内で処理するWeb版を区別してください。
