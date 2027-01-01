# AI VERIFYを無料で始める：日本語ガイド

2026年12月29日更新（公開照合エンジン 0.4.7-beta）

[**無料で始める（登録不要）**](https://verify.aiinfralab.dev/?mode=own&utm_source=github#try) · [いつものAIで使う](https://verify.aiinfralab.dev/use-ai.html?utm_source=github) · [料金](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans) · [ヘルプ・お問い合わせ](https://verify.aiinfralab.dev/support.html?utm_source=github) · [English](../README.md#english)

記事・レポートの直接引用に言い換えが紛れていないか、公開前に確認します。手元の公開原文と最大12件の指定引用をまとめて照合し、引用側を直して同じ原文で再確認できます。まずは[接続不要の引用ガイド](https://verify.aiinfralab.dev/guides/ai-quote-check-ja.html?utm_source=github)から試せます。原典の探索・参考文献管理・意味や帰属の判断は、既存のリサーチ工程で行ってください。

**[無料Web版](https://verify.aiinfralab.dev/?mode=own&utm_source=github#try)** はログイン不要です。入力した原文はブラウザ内で処理し、AI VERIFYのサーバーへ送信しません。βでは公開資料・架空サンプルのみを使ってください。

## 普段のAIから使う

[スマホ・ChatGPT・Claude・Geminiでの使い方](https://verify.aiinfralab.dev/use-ai.html?utm_source=github)を確認してください。直接接続できない環境でも、依頼文をAIに渡し、返されたJSONを[無料Web版で読み込む](https://verify.aiinfralab.dev/?mode=own&utm_source=github#request-import)方法があります。スマホでは原文・引用の貼り付けボタンも利用できます。

直接接続は環境・アカウント・地域・各AIのプランにより異なります。ChatGPTのカスタムMCP追加は対象アカウントのWeb版から。一般公開プラグインは未公開です。公開MCPの接続済みChatGPTで実ツール呼び出しを確認済みですが、各AIのスマホ実機・ZIP導入は未確認です。[AI連携の選び方](https://verify.aiinfralab.dev/connect.html?utm_source=github#ja)・[開発者向け設定](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads)・[MCP Registry](https://registry.modelcontextprotocol.io/?q=io.github.norihisa5%2Fai-verify)（登録済みのメタデータ版は0.4.4-beta、現在のエンジン版とは別です）。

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

2026年12月26日、接続済みChatGPTの公開MCP（0.4.7-beta）でこの架空例を実行し、3項目ともPASSを確認しました。開発者向けには次の入力形式です。Webでは上の表に従って各欄へ入力してください。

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

数値の確認内容を「600百万円」に変えて実行します。対象の原文は「500百万円」なので、この項目と総合結果はFAILになります（同日の1項目の架空試験で確認）。元資料を変えずに、回答の内容・修正の必要性を人が確認します。

## 単位を外すとUNKNOWN

数値の確認内容を「500」、直後の文字列を「百万円。公表日：」にするとUNKNOWNになります。同日の架空試験でUNKNOWNを確認しました。「百万円」を照合する値の外へ移してしまうと、単位を含む値の確認にはならないためです。原文を書き換えず、確認内容に「500百万円」全体を含めてください。

「百万円」「千円」などの対応する単位を含む値は、そのまま照合します。単位換算はしません。「500千円」と「0.5百万円」が同じ金額でも、その関係を自動計算してPASSにする機能ではありません。

単位のない数字に文章が続く場合も、値の範囲を確定できずUNKNOWNになることがあります。対象・単位・期間が分かる原文を保ち、必要なら人が確認してください。未対応の単位を入力した場合は、入力エラーになることもあります。

## PASSで確認できる範囲

PASSは、指定した引用または対象の値が、渡された原文と対応するという結果です。原文の情報が事実か、引用が回答の主張を裏付けるか、出典が本物かは判定しません。

例えば、否定文の中にある語句でも、指定した文字列が実在すれば引用はPASSになる場合があります。原文の意味・対象企業・対象期間・出典は別途確認が必要です。UNKNOWNは確認済みとして扱えません。

URLからの自動取得は行いません。公開資料を自分で開いて本文を用意します。無料Web版では文字情報のある公開PDFの1ページ、TXT・MD・CSV・TSVを端末内に読み込む機能（β）もあります。スキャン画像のOCRや原文の真正性判断は行いません。[ファイル読み込み](https://verify.aiinfralab.dev/?utm_source=github#source-file-panel)を確認してください。原文は1回60,000文字、確認項目は12個までです。

## いつもの作業で、公開原文1件を試す

架空サンプルを確認したら、普段使っている公開資料1件で試してください。時間計測・項目数・別日利用は参加条件にしません。次の点を教えていただけると、改善と提供方法の判断に使えます。

- どんな資料・AI出力を確認しているか。
- 入力準備と再確認を含めた時間が、従来の確認時間と比べてどう変わったか。
- 確認できなかった項目や、別の日にも使いたい作業があるか。

任意の[使い方・不便な点を伝える](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github#workflow-note)、[問い合わせ](https://verify.aiinfralab.dev/support.html?utm_source=github)、または[GitHub公開フォーム](https://github.com/norihisa5/ai-verify/issues/new/choose)をご利用ください。GitHubへ記入した内容は公開されます。個人情報・機密資料・認証情報は書かないでください。

## 料金と契約について

- **Free（日本・海外）**：¥0 / US$0。登録不要、端末内照合、手動再照合。反復レポートでは確認条件や履歴を明示的にローカルファイルに保存できます。公開MCP βも無料。
- **Pro（日本向け）**：月額2,178円（税込）、月2,000照合枠（UTC暦月）、本人アカウントの結果履歴（時刻・判定のみ、絞り込み可）、原文再入力による手動再照合。従来のChatGPT契約経路に加え、メールだけで登録・購入できる国内向け一般提供があります（ChatGPTアカウント不要）。Proは現在ブラウザ専用で、ChatGPT・Claude内のPro利用枠は一般提供していません。月次自動更新、次回の更新前に解約可能。PASS・FAIL各1枠、UNKNOWN・処理エラーは消費なし、繰越なし。原文や条件の自動保存、監視・通知は含みません。
- **Pro（海外向け）**：月額US$12.99（税別・予定）。現在未提供。シンガポール・オーストラリアを初期候補に、2027年1月中旬の開始を予定。決済・税務・契約・動作確認の完了が条件で、時期・地域は変更となる場合があります。Expert・Team・有料APIも未提供。

[**メールで国内Proを始める**](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/email-login) · [従来のChatGPT契約経路](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pricing.html) · [国内外の料金](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans) · [契約・請求・解約の管理](https://verify.aiinfralab.dev/support.html?utm_source=github#account) · [海外Proの案内を希望](https://verify.aiinfralab.dev/support.html?utm_source=github#international)

### メールログイン・購入で困ったとき

1. [メールログイン](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/email-login)を通常のSafariやChromeで開きます。不正利用防止の確認が表示されたら、画面の案内に沿って完了します。
2. 確認が進まない、または「認証コードを送る」が押せない場合は、エラー表示と通信状態を確認し、ページの再試行ボタンがあれば1回試してください。アプリ内ブラウザで開いている場合は通常のブラウザで開き直せます。確認を無効にする必要はありません。
3. 認証コードが届かない場合は入力したアドレス、迷惑メールフォルダを確認し、少し待ってから画面で可能な場合に限り再送します。届いたコードはログイン画面にのみ入力してください。
4. 既存のChatGPT経由の契約は別アカウントに自動連携されません。購入済み・決済状況不明の場合は二重購入を避け、元のログイン経路で契約状態を確認するか、[請求サポート](https://verify.aiinfralab.dev/support.html?utm_source=github#account)へ。再購入しないでください。

解決しない場合は、[お問い合わせ](https://verify.aiinfralab.dev/support.html?utm_source=github)に端末・ブラウザ名、発生した操作、表示されたエラー（認証コード、カード情報、個人情報を除く）をお知らせください。上記は一般的な切り分けで、各端末での復旧・購入完走を保証するものではありません。

公開MCP βはサーバー処理です。[MCPの接続方法](MCP_BETA.md)・[データ処理の説明](PRIVACY.md)・[更新情報と今後の予定](https://verify.aiinfralab.dev/updates.html?utm_source=github)を参照してください。



## 下書きから引用を選ぶ（Web版29）

[下書きから引用を選ぶ](https://verify.aiinfralab.dev/?utm_source=github#draft-quotes)で、公開・架空の下書きにある明示引用を候補表示し、貼った原文に対する項目だけ選べます。別途照合を実行するまでは未照合です。タイトル・会話例などが含まれるため、人が選択します。引用符のない文章・意味・帰属は対象外。

## 原文の前後と修正再照合

不一致の引用は原文の前後や修正候補（曖昧な場合は出ません）を確認します。入力を修正しただけでは未照合です。別途照合して初めて新しい結果となります。

照合後は、原文全文や値・抜粋を含まない記録をコピーできます。ハッシュは既知の原文との照合に使えるため、共有前に内容を確認してください。署名や原文真正性の証明ではありません。

[照合記録の説明（日英）](https://verify.aiinfralab.dev/connect.html?utm_source=github#share-record) · [過去の技術更新履歴（日英）](https://verify.aiinfralab.dev/connect.html?utm_source=github#updates)
