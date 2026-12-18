# 公開前に、AIの引用を原文の言葉と照合

2026年12月19日 / AI VERIFY 0.4.4 beta

記事・レポートの直接引用に言い換えが紛れていないか、公開前に確認します。手元の公開原文と最大12件の指定引用をまとめて照合し、引用側を直して同じ原文で再確認できます。まずは[接続不要の引用ガイド](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/guides/ai-quote-check-ja.html)から試せます。原典の探索・参考文献管理・意味や帰属の判断は、既存のリサーチ工程で行ってください。

**[無料Web体験版](https://ai-verify-web-beta.pointypivot1024.chatgpt.site)** はログイン不要です。入力した原文はブラウザ内で処理し、AI VERIFYのサーバーへ送信しません。βでは公開資料・架空サンプルのみを使ってください。

## 普段のAIから使う

[使うAIを選ぶ・導入手順](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#downloads)でChatGPT・Claude・Claude Code・Copilot CLI・Gemini CLI向けの案内を確認できます。ChatGPT用は手動追加βパッケージ、他のAI用は設定・手順ZIPです。ZIP取込・会話内実呼出は未確認です。[Claude Codeの限定接続確認とtimeout診断](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#claude-status)を参照してください。AIAnytime・Better Than HTML・Sitecube・mcptest.ioへの掲載は確認済み、公式MCP Registryは未登録、他の申請は審査待ちです。掲載は実務利用の証明ではありません。

公開MCPβは認証・APIキー・支払登録なしで接続を試せます。接続版はサーバーで処理するため、公開・架空資料のみを渡してください。原文と引用を含む回答案があれば、verify_draft_quotesで最大12の明示引用候補を準備できます。接続だけで全回答を自動検査する機能ではありません。

## まず、架空のレポートで試す

次の原文をWeb体験版に貼り付けます。実在する会社の業績ではありません。

```text
Sample Company
売上高：500百万円。公表日：2026年12月17日。
```

確認するのは、引用「Sample Company」、売上高「500百万円」、公表日「2026-12-17」の3項目です。

数値には通貨・単位を含めます。数値・日付は対象を特定するため、原文の直前と直後の文字列も指定します。

| 種類 | 確認する内容 | 直前の文字列 | 直後の文字列 |
|---|---|---|---|
| 引用 | Sample Company | 指定不要 | 指定不要 |
| 数値・単位 | 500百万円 | 売上高： | 。公表日： |
| 日付 | 2026-12-17 | 公表日： | 。 |

この3項目は、0.4.4 betaでPASSになります。開発者向けには次の入力形式です。Webでは上の表に従って各欄へ入力してください。

```json
{
  "public_or_synthetic": true,
  "text": "Sample Company\n売上高：500百万円。公表日：2026年12月17日。",
  "checks": [
    {"type": "quote", "expected": "Sample Company"},
    {"type": "number", "expected": "500百万円", "before": "売上高：", "after": "。公表日："},
    {"type": "date", "expected": "2026-12-17", "before": "公表日：", "after": "。"}
  ]
}
```

## 金額を変えるとFAIL

数値の確認内容を「600百万円」に変えて実行します。対象の原文は「500百万円」なので、この項目と総合結果はFAILになります。元資料と回答のどちらを直す必要があるかを、人が確認します。

## 単位を外すとUNKNOWN

数値の確認内容を「500」、直後の文字列を「百万円。公表日：」にするとUNKNOWNになります。「百万円」を照合する値の外へ移してしまうと、単位を含む値の確認にはならないためです。原文を書き換えず、確認内容に「500百万円」全体を含めてください。

0.4.4では「百万円」「千円」を含む値をそのまま照合できます。単位換算はしません。「500千円」と「0.5百万円」が同じ金額でも、その関係を自動計算してPASSにする機能ではありません。

単位のない数字に文章が続く場合も、値の範囲を確定できずUNKNOWNになることがあります。対象・単位・期間が分かる原文を保ち、必要なら人が確認してください。未対応の単位を入力した場合は、入力エラーになることもあります。

## PASSで確認できる範囲

PASSは、指定した引用または対象の値が、渡された原文と対応するという結果です。原文の情報が事実か、引用が回答の主張を裏付けるか、出典が本物かは判定しません。

例えば、否定文の中にある語句でも、指定した文字列が実在すれば引用はPASSになる場合があります。原文の意味・対象企業・対象期間・出典は別途確認が必要です。UNKNOWNは確認済みとして扱えません。

現時点ではURL・PDFからの原文取得に対応していません。公開資料を自分で開いて本文を用意します。原文は1回60,000文字、確認項目は12個までです。

## いつもの作業で、公開原文1件を試す

架空サンプルを確認したら、普段使っている公開資料1件で試してください。時間計測・項目数・別日利用は参加条件にしません。次の点を教えていただけると、改善と提供方法の判断に使えます。

- どんな資料・AI出力を確認しているか。
- 入力準備と再確認を含めた時間が、従来の確認時間と比べてどう変わったか。
- 確認できなかった項目や、別の日にも使いたい作業があるか。

開発者・リサーチ担当者を最初の5名募集しています。[GitHubのβ参加・感想フォーム](https://github.com/norihisa5/ai-verify/issues/new/choose)へ、公開できる用途や感想をお知らせください。記入内容は公開されます。個人情報・機密資料・認証情報を書かないでください。

Web体験版と公開MCPβは無料です。公開MCPβも公開/架空資料だけが対象で、接続版はサーバーで処理します。別の開発用本体と工程検査alphaは本人限定です。SDK・自動課金は提供していません。[MCPの利用条件](MCP_BETA.md)と[データ処理の説明](PRIVACY.md)も参照できます。



## 下書きから引用を選ぶ（Web版29）

[下書きから引用を選ぶ](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/#draft-quotes)で、公開・架空の下書きにある明示引用を候補表示し、貼った原文に対する項目だけ選べます。別途照合を実行するまでは未照合です。タイトル・会話例などが含まれるため、人が選択します。引用符のない文章・意味・帰属は対象外。

## Source context and corrected rechecks / 原文の前後と修正再照合

**Web releases 26–29:** Browser-local results show surrounding source text. Failed quotations may show a bounded advisory candidate from the supplied source. Review the context, explicitly select a candidate or manually edit the quotation, then run a new check. An edited quotation is unchecked until a separate run; the previous verdict and ID are reference-only. Source/structure changes clear the reference. No persistent storage or input transmission was added. Weak or ambiguous candidates abstain. Meaning and attribution require human review.

**Listing update:** [mcptest.io](https://mcptest.io/servers/ai-verify/) also lists AI VERIFY after [PR 877](https://github.com/integry/mcptest/pull/877) merged. Four independent media confirmed; listings are not proof of installation or real usage.

## Web releases 30–32 / 最新更新

Web30: Browser shows explicit draft quotation candidates, selected and unchecked candidates, and includes the scope in a recheck request. See [mixed verification workflow](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/examples/agent-review-workflow.json).

Web31 (engine 0.4.4-beta): Select a full source value to prepare surrounding number/date anchors without changing the expected value. Check separately. Numeric fragments cut after a grouping or decimal separator return UNKNOWN. The 422-case internal regression corpus is not a production accuracy score.

Web32: [Historical public earnings example](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/guides/check-financial-figures.html) and [machine-readable input](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/examples/public-financial-figure.json). Load intentionally mixed checks in the browser or use the JSON with the existing public MCP tool. Selected-field agreement only; no source authentication, metric calculation, conversion or investment advice. Two public remote tools and five existing ZIPs unchanged.

Web26–29は引用の前後・原文候補・手動修正後の別照合を追加。候補だけでFAILを変更せず、編集後は未照合。Web30は明示引用候補の選択・未照合の内訳。Web31は原文中の完全値選択から前後を補助入力（AIの値は不変）、分割値はUNKNOWN。Web32は過去の公開決算資料の抜粋を用いた数値照合例。原文取得・真偽・意味・換算・計算は対象外。実務の利用・時短は未測定。


## Web33 — shareable selected-check summary / 原文を含まない照合記録

After an actual browser-local check, choose **Copy check summary without source text**. The Markdown summary contains the current verification ID, engine, UTC timestamp, normalized supplied-text SHA-256 (Unicode NFC and normalized whitespace), selected counts and each item's type/status/reason. Raw source, expected/observed values, anchors and excerpts are omitted. Input edits invalidate it until a fresh check. The hash can correlate a known normalized passage; this record is unsigned, not proof of authenticity, truth, meaning or independent verification. Retain original input separately to reproduce. Review before sharing in a note, PR or agent log. No new network request, persistent storage or tracking. Hosted MCP tools, the existing JSON output and five setup ZIPs are unchanged.

原文・値・抜粋を含めず、現在の照合判定・件数・理由・ID・時刻・エンジン・正規化原文のSHA-256をMarkdownでコピーできます。入力を編集すると旧記録は無効となり、再照合が必要です。署名なし、出典真正性・真偽・意味の証明ではありません。再現には元入力が別途必要です。ハッシュで既知の原文と照合可能なため共有前に内容を確認してください。入力送信・永続保存・追跡の追加なし。実務での利用・継続への効果は未確認です。

[Shareable check summary guide / 共有用照合記録の説明](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#share-record).
