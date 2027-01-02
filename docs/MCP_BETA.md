# Check AI quotes before publishing / 公開前の引用照合

[日本語](#日本語) · [English](#english)

## 日本語

公開原文の引用・数値・日付を照合します。無料Web版は登録不要。対応するAIの公開MCP βも無料で、日本・海外で利用できます。

- [無料で始める](https://verify.aiinfralab.dev/?mode=own&utm_source=github#try) · [いつものAIで使う（スマホの手順を含む）](https://verify.aiinfralab.dev/use-ai.html?utm_source=github)
- AIがMCPに直接接続できない場合は、手順ページの依頼文をコピーし、AIが返したJSONをWeb版に読み込んで照合します。一般公開プラグインは未公開、ChatGPTのカスタムMCP追加は対応アカウントのWeb版からです。
- **国内Pro：月額2,178円（税込）**。月2,000照合枠（UTC暦月）、アカウントの結果履歴（時刻・判定のみ）、手動再照合。Proは現在ブラウザ専用。メールだけで登録・購入する国内向け一般提供もあります（ChatGPTアカウント不要）。[メールで国内Proを始める](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/email-login) · [従来のChatGPT契約経路](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pricing.html)
- **海外Pro：月額US$12.99（税別・予定）**。現在未提供。シンガポール・オーストラリアを初期候補に、2027年1月中旬の開始を予定。決済・税務・契約・動作確認の完了が条件で、時期・地域は変更となる場合があります。[料金・提供範囲](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans)
- [実務での使い方](https://verify.aiinfralab.dev/guides/ai-quote-check-ja.html?utm_source=github) · [ヘルプ・お問い合わせ](https://verify.aiinfralab.dev/support.html?utm_source=github) · [メール](mailto:contact@aiinfralab.dev)

初めての方は[AI連携の選び方（日本語）](https://verify.aiinfralab.dev/connect.html?utm_source=github#ja)へ。設定なしのWeb利用と、対応環境での手動MCP接続を区別しています。MCP接続の技術情報は以下の日英ガイドを参照してください。公開・架空資料のみ。真偽や意味、原文の真正性は保証しません。UNKNOWNは未確認です。

## English

**Start Free: [English](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#try) · [日本語](https://verify.aiinfralab.dev/?mode=own&utm_source=github#try)** — no signup. Free browser checks and the separate public MCP beta are available in Japan and internationally.

**Use with your AI (including phones): [English](https://verify.aiinfralab.dev/en/use-ai.html?utm_source=github) · [日本語](https://verify.aiinfralab.dev/use-ai.html?utm_source=github).** If your AI cannot connect to MCP, copy the request from that guide, then paste its JSON into VERIFY and run the check yourself. This works without installing a custom connector. Custom MCP setup in ChatGPT requires the web; general plugin distribution is not yet available.

**Pro (Japan only): JPY 2,178/month (tax included).** Hosted checks, 2,000 checks per UTC calendar month, account-based result history (time and verdict), and manual rechecks. Pro international: not yet available; planned price US$12.99/month (before applicable tax); target launch mid-January 2027, initially considering Singapore and Australia, subject to payment, tax, contract and end-to-end checks; timing and markets may change. [English pricing](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans) · [日本語の料金・購入条件](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans). The public MCP beta remains free; paid API access is not included in Pro, and native Pro tools and credits in AI clients are not yet generally available. Pro is currently browser-only. [Japan Pro email sign-in and purchase (no ChatGPT account required)](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/email-login/en) · [Original ChatGPT-account purchase route (Japanese)](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pricing.html) · [Help and contact](https://verify.aiinfralab.dev/en/support.html?utm_source=github).

**Email sign-in or purchase trouble / メール認証・購入で困ったら:** Open the email sign-in link in Safari or Chrome if you are using an in-app browser. Complete the anti-abuse check as shown. If it stalls, check the connection and use the displayed retry control once if available. If the code is missing, check the address and spam folder, wait briefly and resend only when the screen allows. Enter the code on the login screen only. Existing ChatGPT subscriptions do not automatically link to an independent email account. Do **not** purchase again if you already paid or are unsure; use the original account route or [billing support](https://verify.aiinfralab.dev/en/support.html?utm_source=github#account). [日本語の切り分け手順](getting-started-ja.md). These are troubleshooting steps, not a guarantee of device compatibility or successful checkout.

Start with public or fictional source text already in hand. Check the selected quote, number or date, correct the draft where appropriate, and recheck. Source discovery, reference management and judgement of meaning stay in your existing research workflow.

[Advanced setup: choose your AI and download its setup kit](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads). ChatGPT has a manual beta plugin package; Claude, Claude Code, GitHub Copilot CLI and Gemini CLI have client-specific setup kits. The guides are published, but ZIP import and calls in those target clients remain unverified. Independent listings at AIAnytime, Better Than HTML, Sitecube, mcptest.io and [Glama](https://glama.ai/mcp/connectors/io.github.norihisa5/ai-verify) are confirmed. The [official MCP Registry entry](https://registry.modelcontextprotocol.io/?q=io.github.norihisa5%2Fai-verify) is Active under `io.github.norihisa5/ai-verify` (registered metadata version 0.4.4-beta, checked Dec 25, 2026). The same published remote remains in use; registry metadata version is not the current runtime engine version. Listing does not establish usage or endorsement. See [the limited Claude Code connection status](https://verify.aiinfralab.dev/connect.html?utm_source=github#claude-status).

## Connection

- Endpoint: `https://ai-verify-web-beta.pointypivot1024.chatgpt.site/api/mcp`
- Transport: Streamable HTTP
- Authentication: none; no AI VERIFY API key or payment signup
- Tools: `verify_draft_quotes`, `verify_source_text` (read-only)
- Input: public or fictional source text only; no personal, confidential or credential data

Configure this exact endpoint using your client's [setup steps](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads). Preserve existing settings and normal tool approvals. Your AI provider's own plan, permissions and organization policy still apply. A configuration file alone does not confirm a working connection.

### Connection troubleshooting / 接続の切り分け

Opening the MCP URL in a browser sends a GET request. This beta returns HTTP 405 for that request because it does not offer a standalone SSE stream; 405 alone does not mean the MCP service is unavailable. This is permitted by the [MCP 2025-11-25 transport specification](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports).

- To check basic availability, open the [public health endpoint](https://verify.aiinfralab.dev/api/health). A healthy response is not an end-to-end client test.
- In an MCP client, select Streamable HTTP and use the exact endpoint above. Let the client initialize, discover tools and request approval for a fictional test. A POST initialization and tools/list should return the two named tools. No bearer token or OAuth login for AI VERIFY is required; your AI client may have its own login requirements.
- An OAuth-discovery or legacy plugin-manifest URL returning 404 is not evidence that this public no-auth MCP endpoint is broken. Do not substitute an arbitrary manifest, enter a secret, or switch to a legacy SSE-only transport.
- If the client cannot discover or invoke the tools, [use the connection guide](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads) or [try the free browser checker](https://verify.aiinfralab.dev/en/?utm_source=github#try). Report just the client name, HTTP status and connection step, not request headers, tokens or source material.

日本語：MCP URLをブラウザで開くGETは405が正常な場合があります。このβは単独SSEストリームを提供せず、Streamable HTTPのPOSTで接続・ツール一覧を確認します。ヘルス確認だけでは実機接続を証明できません。OAuthや旧プラグインの探索用URLは対応しない場合があり、秘密情報を入力しないでください。

**Before any remote example or real check / リモート照合前の必須確認:** Confirm that every submitted passage is eligible public or fictional material, with no personal, confidential or credential data, and obtain the user's explicit permission to send the actual text. Set the JSON boolean `public_or_synthetic` to `true` only after both confirmations and only when the discovered schema supports it. Otherwise do not call the remote tool. / 公開・架空資料で個人情報・機密・認証情報を含まないことと、実際の入力を送信する本人の明示許可を確認してください。両方と対応ツール定義が揃った場合だけ `public_or_synthetic: true` を指定し、未確認・未対応ならリモート呼出をしません。

## One fictional check

### Check three fields and recheck the mismatch / 3項目の照合と修正再照合

After discovery and permission checks in a connected AI, use `verify_source_text` with this fictional source and selected checks:

```json
{
  "public_or_synthetic": true,
  "text": "Fictional public report. Orders: 48 tickets; Updated: 2026-12-24; Status: Final.",
  "checks": [
    {"type":"number","before":"Orders: ","expected":"48 tickets","after":"; Updated:"},
    {"type":"date","before":"Updated: ","expected":"2026-12-25","after":"; Status:"},
    {"type":"quote","expected":"Status: Final."}
  ]
}
```

Expected: PASS (orders), FAIL (date; observed 2026-12-24), PASS (quote). 日本語：架空の原文に対し、件数は一致・日付は不一致・引用は一致。原文を正としてAIが書いた日付を確認し、必要なら2026-12-24に直して別の照合を実行します。原文を書き換えてPASSにしないでください。 Review the original source and the intended date. If the draft date should be 2026-12-24, change only that selected value and separately check it again against the unchanged source. Do not edit the source to obtain PASS.

On Dec 26, 2026 JST, the connected public-beta tool in this ChatGPT session actually returned 2 PASS and 1 FAIL; the corrected date separately returned PASS (hosted engine 0.4.7-beta). This was operator QA using fictional text, not mobile or third-party client validation, a customer trial or evidence of time savings. If not connected, use the [browser workflow](https://verify.aiinfralab.dev/en/use-ai.html?utm_source=github#without-connection). / 未接続なら[日本語の手順](https://verify.aiinfralab.dev/use-ai.html?utm_source=github#without-connection)から無料Web版へ。実機の接続・利用実績を示す試験ではありません。

**Fixed fictional QA reporting (Web260):** When running fixed synthetic smoke or CI examples, set `params._meta["ai-verify/qa"] = true` on JSON-RPC `tools/call` (outside `arguments`). Omit the marker for real work; the reusable caller defaults to unclassified. This field is self-reported, cannot retrospectively classify old calls and does not establish unique users or external use. [Updated client and QA examples](https://verify.aiinfralab.dev/connect.html#updates).

日本語：固定架空例の動作確認は `tools/call` の `params._meta["ai-verify/qa"] = true` を指定して自己申告QAとして区分します（`arguments` 外）。実務利用では指定せず、過去の呼出は遡って分類できません。呼出回数は実利用者数の証明ではありません。

### Check an explicit quotation / 明示引用を照合

After tool discovery, call `verify_draft_quotes` with:

```json
{
  "public_or_synthetic": true,
  "source_text": "The fictional plan costs 3000 yen.",
  "draft": "The page says “The fictional plan costs 30000 yen.”"
}
```

Expected: `status: "fail"`, one quoted candidate and one checked quotation. It does not check the truth or meaning of the whole draft. If the client cannot call the tool, report that limitation rather than claiming a verification.

For `verify_source_text`, pass one request from [examples/requests.json](../examples/requests.json): use its `request` value, including `public_or_synthetic: true`, as the tool arguments. This file is an example catalog, not a JSON-RPC message. On the wire an MCP call uses `method: "tools/call"` and `params: {"name": "verify_source_text", "arguments": ...}` after the client's normal initialization and discovery.

`verify_draft_quotes` prepares at most 12 explicitly double-quoted spans. No quoted spans, unbalanced delimiters or overflow return UNKNOWN with zero checks. Quoted titles/examples/code strings are also candidates. It does not choose which source a quotation belongs to.

### Recover from a first-call error or zero checked items / 初回のエラー・未照合から再試行

For the fictional source `Fictional memo: April orders: 48 tickets.`, the unquoted draft `April orders were 48.` is not a quote-extraction task. `verify_draft_quotes` returns UNKNOWN with zero checks, not PASS. Ask which field the user intends to verify, then use `verify_source_text` with the actual selected value and its complete unit:

```json
{"public_or_synthetic":true,"text":"Fictional memo: April orders: 48 tickets.","checks":[{"type":"number","before":"April orders: ","after":".","expected":"48 tickets"}]}
```

If the intended selected value is instead `84 tickets`, keep the source and anchors unchanged and use that value; the result should be FAIL. This is a selected field check, not a verification of the full unquoted draft.

| What happened | Next action |
|---|---|
| Tool error: public/fictional attestation missing | Before any remote call, confirm that every passage is public or fictional and safe to share, and obtain the user's explicit permission to send it. Only then, if the discovered tool schema supports `public_or_synthetic`, use JSON boolean `true`. Without both conditions, or if the field is missing, false or uncertain, do not call or retry. Never send confidential, personal or secret data. |
| The connected client does not expose `public_or_synthetic` | Do not call the tool or manufacture permission. Refresh tool discovery using the client's supported procedure and check the schema again; if still unsupported, use a supported local workflow instead. |
| Tool error: required input missing (for example the after anchor) | Supply both unique numeric/date anchors and a complete expected value. Do not send a private source to obtain a retry. |
| `no_checks` / UNKNOWN from quote extraction | Inspect the draft for explicit quote delimiters. Use selected-field verification for an unquoted number or date; do not add fake quotation marks or interpret UNKNOWN as PASS. |

All five cases above (two tool errors, UNKNOWN, PASS and FAIL) were reproduced using the local released-engine 0.4.7-beta Worker; they are not external-user evidence or a live-client test. A tool error may be returned inside HTTP 200; inspect the tool result, not HTTP status alone. [Try a free monthly browser example](https://verify.aiinfralab.dev/en/?example=monthly&utm_source=github#try), then give [optional usage feedback](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github). No purchase or personal information is required.

日本語：引用符なしの数値を引用抽出で確認すると未照合になることがあります。明示した数値・単位・前後アンカーを使い、指定項目照合へ切り替えてください。許可未確認・必須引数不足のエラーをPASSにしないでください。

日本語：リモート呼出前に全入力が公開・架空資料で共有可能であることと、実際の送信について利用者本人の明示許可を確認し、両方が揃った場合だけ対応するツール定義に `public_or_synthetic: true`（JSONの真偽値）を指定します。機密・個人情報・秘密は送信しません。許可がない、不明、false、またはツール定義に項目がない場合は呼出・再試行しません。項目がない接続済みクライアントは、そのクライアントの正式手順でツール検出を更新して再確認し、未対応なら対応するローカル手順を利用してください。

## First numeric check: do not split the unit / 数値と単位は一緒に指定

Try this fictional example with `verify_source_text` after normal client discovery and permission checks:

```json
{
  "public_or_synthetic": true,
  "text": "Fictional report. January: 14 tickets. February: 41 tickets.",
  "checks": [
    {"type": "number", "before": "February:", "after": ".", "expected": "14 tickets"}
  ]
}
```

The same source contains both values. Three separate calls, keeping the source unchanged, illustrate the difference:

| Check | expected | after | Expected result |
|---|---|---|---|
| Unit placed in the anchor | `14` | ` tickets.` | UNKNOWN — `anchor_splits_numeric_field` |
| Complete wrong value | `14 tickets` | `.` | FAIL — observed `41 tickets` |
| Complete corrected value | `41 tickets` | `.` | PASS — evidence `February: 41 tickets.` |

Keep `before: "February:"` in each call. If a number is split from its unit, fix the check definition before interpreting the result; never coerce UNKNOWN to PASS or edit the original source. These results were reproduced locally against the released 0.4.7-beta Worker, not a live client or an external-user conversion claim.

[Try the free browser monthly example](https://verify.aiinfralab.dev/en/?example=monthly&utm_source=github#try), then repeat on a later public or fictional report. [Tell us whether you would reuse saved review conditions](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github#workflow-note) (optional; no purchase or confidential input).

日本語：同じ原文に14件と41件が含まれていても、2月の値を確認するには一意の前後アンカーと単位込みの数値が必要です。単位を後方アンカーに含めるとUNKNOWN、誤った完全値はFAIL、修正値はPASSになる架空例です。[無料の月次検証例](https://verify.aiinfralab.dev/?example=monthly&utm_source=github#try)で試し、[次回の利用意向](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github#workflow-note)を任意で教えてください。

## Limits and processing

One source per call; 60,000 source Unicode code points; 1–12 selected checks; draft up to 20,000 code points; HTTP body up to 260,000 bytes. Quote checks are limited to 1,000 code points, numeric/date values and each anchor to 120. Complete units/currency and unique before/after anchors are required for numeric/date fields. UNKNOWN is unverified.

Remote tools process text on the server and return `execution_mode: "hosted"`. App code does not persist inputs; hosting-log retention is not established. The separate [browser demo](https://verify.aiinfralab.dev/en/?utm_source=github) processes inputs locally. See [privacy and result interpretation](PRIVACY.md).

No source fetching, semantic support, truth, source authenticity, automatic billing, SDK or production SLA is provided. The separate owner-only development instance and evidence-handoff alpha are outside this public setup; their access is unchanged.

## Feedback / 利用した結果

[Open a public feedback Issue](https://github.com/norihisa5/ai-verify/issues/new?template=beta_feedback.yml). Share the AI/client, whether setup and a tool call succeeded, the kind of public-material task, preparation/rechecking effort and any task you might use it for again. Timings and return visits are optional. No source documents, account email or credentials are needed. A feedback Issue does not grant access or certify a client integration.

公開MCPβは招待やAPIキーの申請なしで接続を試せます。公開資料・架空例のみが対象です。各AIの実際の追加・呼出は、配布済みの設定例とは別に確認してください。秘密は送らず、未接続・UNKNOWNを確認済みにしないでください。


## Check, revise and recheck in the same conversation / 同じ会話で修正・再照合

Use the [reusable caller request and UNKNOWN next steps](https://verify.aiinfralab.dev/connect.html?utm_source=github#workflow) after connecting. Reuse the available source/draft and ask only for missing inputs. Report the actual returned verification ID, candidate and checked counts, unchecked scope and draft hash when returned; do not fabricate an execution. Keep UNKNOWN unverified. Never edit the source to obtain PASS. Check an accepted revision as new input and distinguish its result from the original. This is caller guidance, not a new engine capability or proof of a target-client installation.

接続後はリンク先の日英依頼文を使えます。会話内の公開原文と回答案を再利用し、不足分だけ確認します。実行できなければ未実行と伝え、修正後は別入力で再照合します。原文や秘密を公開Issueへ貼らず、現在の方法と準備・確認・再確認を含む負担を比べてください。


## Check records / 照合記録

Both public MCP tools now include `receipt` (`ai-verify-receipt/1`) containing the request fingerprint, raw supplied-source SHA-256, tool and engine version, outcome, and PASS/FAIL/UNKNOWN counts. A repeated identical input has the same fingerprint; a revised draft has a distinct fingerprint. `no_checks` means nothing was checked, and `mismatch` may coexist with unknown checks. The record is unsigned and does not prove source authenticity or truth. No stored receipt lookup or new source retrieval is available. See the [check-record guidance](https://verify.aiinfralab.dev/connect.html?utm_source=github#workflow).

公開MCPの2ツールで、検査0件・不一致・未確認の件数と入力ハッシュを確認できます。修正案は別入力で照合してください。署名付き証明や真偽判定ではなく、記録保存・取得機能も追加していません。


## Quote repair advisory (Web release 20) / 引用の修正候補

Both public MCP tools may include `quote_repair` on a failed quotation. A bounded lexical search over source sentences, lines and adjacent pairs returns an actual contiguous source snippet and zero-based, end-exclusive Unicode code-point offsets when a sufficiently distinct candidate is found. Queries and candidates are bounded to 8–1,000 code points. Weak, insufficient or ambiguous matches do not return a proposed snippet. The overlap score is not confidence in factual correctness. This search is not exhaustive. A FAIL remains FAIL; the caller may propose a correction separately and recheck it, without changing the original source. At release 20, the existing engine and numeric/date checks were unchanged. Browser advisory candidates and source context were added in release 26.

公開MCPの引用FAILに限り、原文中の実在する候補と位置を返す補助です。曖昧な場合は候補を出しません。類似度は事実の確信度ではなく、最も近い全ての部分文字列を探索するものでもありません。原文は変更せず、修正案を再照合してください。ブラウザには版26で限定候補と原文前後の表示を追加しました。

[Repair guide / 修正手順](https://verify.aiinfralab.dev/connect.html?utm_source=github#repair) · [Release history / 更新履歴](https://verify.aiinfralab.dev/connect.html?utm_source=github#updates)


## First task guide (Web release 21) / 最初の1工程

[English quote-checking workflow](https://verify.aiinfralab.dev/guides/check-ai-quotes.html?utm_source=github) · [日本語の実用ガイド](https://verify.aiinfralab.dev/guides/ai-quote-check-ja.html?utm_source=github) · [Fictional tool arguments](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/guides/first-check.json). The guides include a source passage and draft so the first check does not require source retrieval. Inspect the mismatch, revise the draft and recheck the revised input. Compare setup, source preparation, correction and rechecking with your current Find/grep or AI workflow.

The [connection page](https://verify.aiinfralab.dev/connect.html?utm_source=github) provides copy buttons for the endpoint, Claude Code command and reusable workflow request. Run setup only with your normal client approvals and preserve existing settings. These are instructions, not verified installations in each target AI. Public or fictional text only; remote processing and the existing beta limits still apply.

原文・回答案を含む架空例から、不一致の確認・修正・再照合を試せます。接続URL・Claude Code用コマンド・日英の依頼文をコピーできます。対象AIでの実機導入、実務時短、利用者数や競合優位は未確認です。


## Source context and corrected rechecks / 原文の前後と修正再照合

**Web releases 26–29:** Browser-local results show surrounding source text. Failed quotations may show a bounded advisory candidate from the supplied source. Review the context, explicitly select a candidate or manually edit the quotation, then run a new check. An edited quotation is unchecked until a separate run; the previous verdict and ID are reference-only. Source/structure changes clear the reference. No persistent storage or input transmission was added. Weak or ambiguous candidates abstain. Meaning and attribution require human review.

**Listing update:** [mcptest.io](https://mcptest.io/servers/ai-verify/) also lists AI VERIFY after [PR 877](https://github.com/integry/mcptest/pull/877) merged. Four independent media confirmed; listings are not proof of installation or real usage.

## Web releases 30–32 / 最新更新

Web30: Browser shows explicit draft quotation candidates, selected and unchecked candidates, and includes the scope in a recheck request. See [mixed verification workflow](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/examples/agent-review-workflow.json).

Web31 (engine 0.4.4-beta): Select a full source value to prepare surrounding number/date anchors without changing the expected value. Check separately. Numeric fragments cut after a grouping or decimal separator return UNKNOWN. The 422-case internal regression corpus is not a production accuracy score.

Web32: [Historical public earnings example](https://verify.aiinfralab.dev/guides/check-financial-figures.html?utm_source=github) and [machine-readable input](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/examples/public-financial-figure.json). Load intentionally mixed checks in the browser or use the JSON with the existing public MCP tool. Selected-field agreement only; no source authentication, metric calculation, conversion or investment advice. Two public remote tools and five existing ZIPs unchanged.

Web26–29は引用の前後・原文候補・手動修正後の別照合を追加。候補だけでFAILを変更せず、編集後は未照合。Web30は明示引用候補の選択・未照合の内訳。Web31は原文中の完全値選択から前後を補助入力（AIの値は不変）、分割値はUNKNOWN。Web32は過去の公開決算資料の抜粋を用いた数値照合例。原文取得・真偽・意味・換算・計算は対象外。実務の利用・時短は未測定。
