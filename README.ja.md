# AI INFRA LAB / VERIFY

AIが作成した記事・レポートの引用・数値・日付を、手元の公開原文と照合するツールです。

[**手元の公開原文で無料照合（登録不要）**](https://verify.aiinfralab.dev/?mode=own&utm_source=github#source) · [入力済みサンプルを試す](https://verify.aiinfralab.dev/?example=outcomes&utm_source=github#quick-start) · [**いつものAIで使う**](https://verify.aiinfralab.dev/use-ai.html?utm_source=github#without-connection) · [料金](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans) · [ヘルプ](https://verify.aiinfralab.dev/support.html?utm_source=github) · [English](README.md#english)

架空のサンプルはリンクを開き「サンプルで試す」を1回押すだけ。登録・インストールは不要です。結果の上部から、自分の原文用の空欄フォームを別タブで開けます。

依頼文をコピー → ChatGPT・Claudeなどに貼り付け → 未接続なら返されたJSONをVERIFYで読み込んで照合。自動送信なし。

[練習用JSONで試す](https://verify.aiinfralab.dev/?mode=own&practice=ai&utm_source=github#request-import) — AIアカウント不要。架空の照合依頼を反映し、内容を確認して実際の照合を試せます。

[ChatGPTの実際の利用画面を見る（接続設定なしの使い方）](https://verify.aiinfralab.dev/use-ai.html?utm_source=github#chatgpt-example)

<a href="https://verify.aiinfralab.dev/use-ai.html?utm_source=github#chatgpt-example"><img src="https://verify.aiinfralab.dev/assets/verify-mismatch-ja-20261228.jpg" width="540" alt="実際の照合結果：指定210人、原文120人。不一致（FAIL）"></a>

**2026-12-28 更新：** 架空の数値不一致例を、拡大できる実画面とともに[公式トップ](https://verify.aiinfralab.dev/?utm_source=github#actual-example)に掲載。 [更新履歴](https://verify.aiinfralab.dev/updates.html?utm_source=github)。

**2026-12-28 Proリンク修正：** ChatGPT内から開いた際に付加される参照元タグでエラーが発生する不具合を修正しました。[Pro専用サイト](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pricing.html)・[契約管理](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/account)。購入・利用条件は変更していません。

**2026-12-28 Pro利用画面改善：** 照合の入力手順、月間残枠、PASS・FAIL・UNKNOWNの説明、照合対象と原文内の値（取得できる場合）の比較、手動再照合への動線を改善しました。判定処理・利用枠・購入条件は変更していません。

[公式X (@AIInfraLab_)](https://x.com/AIInfraLab_)

**第三者による無料版の実使用レビュー：** [AI Hustle World（英語）](<https://aihustleworld.com/2026/07/a-practical-framework-for-checking-whether-ai-information-is-accurate.html#ai-verify-hands-on-test>) · [指摘への対応・改善内容（日本語）](https://verify.aiinfralab.dev/updates.html#external-review)

**用途から選ぶ：** [AI下書きの引用・数値・日付候補（β）](https://verify.aiinfralab.dev/?mode=own&utm_source=github#draft-quotes) · [PDF・CSVの原文](https://verify.aiinfralab.dev/?mode=own&utm_source=github#source-file-panel) · [繰り返しレポート](https://verify.aiinfralab.dev/review-set.html?utm_source=github#quick-start) · [複数資料](https://verify.aiinfralab.dev/source-pack.html?utm_source=github) · [AIの照合JSON](https://verify.aiinfralab.dev/?mode=own&utm_source=github#request-import)

[普段の確認方法と無料版を同じ資料で比較する](docs/WORKFLOW_COMPARISON.md#日本語)

## 第三者レビュー・掲載実績

- [AI Hustle World の実使用レビュー（英語）](https://aihustleworld.com/2026/07/a-practical-framework-for-checking-whether-ai-information-is-accurate.html#ai-verify-hands-on-test) — 無料版を4回・30項目で試用。誤った金額・日付・架空の引用の検出に加え、引用の文脈と入力形式の課題も報告。
- [レビューへの対応・外部掲載一覧](https://verify.aiinfralab.dev/updates.html#external-review) — 改善内容と外部掲載先を確認できます。

レビュー公開後のリンク依頼に応じて掲載。報酬・アフィリエイト契約なし。架空資料を使った限定的な試用で、Proは未検証です。

## 料金

**Free — 日本向け・海外向け（¥0 / US$0）**

- 登録不要。端末内で照合、手動再照合、条件・履歴の手動ローカル保存。
- 対応するAI向けに無料公開MCP βも利用可能。

**Pro — 日本向け（月額2,178円・税込）**

繰り返し記事・公開レポートを確認する方向け。

- 月2,000照合枠（UTC暦月）。
- 本人アカウントの結果履歴（時刻・判定）と絞り込み。 表示中の履歴（時刻・判定のみ）をCSV形式でコピーできます。
- 直前の結果画面から照合条件を引き継ぎ、新しい原文を入力して手動再照合。条件と判定の記録を手元にコピーし、次回読み込んで同一条件の判定を比較できます（持ち込み記録は確認済み履歴ではありません。アカウントへの条件保存・自動監視は未提供）。ChatGPTアカウントが必要。
- 新旧原文を各8,000文字・200行まで入力して変更行を比較・コピー（照合枠消費なし、原文は履歴に保存しません）。
- 毎月自動更新、次回更新前に解約可能。

[**Proを始める（購入条件を確認）**](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pricing.html) · [契約・請求の管理](https://verify.aiinfralab.dev/support.html?utm_source=github#account)

**ChatGPTアカウントをお持ちでない方へ：** [無料版は登録なしで使えます](https://verify.aiinfralab.dev/?mode=own&utm_source=github#source)。Proは現在ChatGPTアカウントが必要です。[希望するログイン方法を教えてください（任意）](mailto:contact@aiinfralab.dev?subject=VERIFY%20Pro%20%E3%83%AD%E3%82%B0%E3%82%A4%E3%83%B3%E6%96%B9%E6%B3%95%E3%81%AE%E5%B8%8C%E6%9C%9B&body=%E5%B8%8C%E6%9C%9B%E3%81%99%E3%82%8B%E3%83%AD%E3%82%B0%E3%82%A4%E3%83%B3%E6%96%B9%E6%B3%95%EF%BC%88%E3%83%A1%E3%83%BC%E3%83%AB%EF%BC%8FGoogle%EF%BC%8FApple%EF%BC%8FMicrosoft%EF%BC%8F%E3%81%9D%E3%81%AE%E4%BB%96%EF%BC%89%EF%BC%9A%0A%E5%88%A9%E7%94%A8%E3%81%97%E3%81%9F%E3%81%84%E7%94%A8%E9%80%94%EF%BC%88%E4%BB%BB%E6%84%8F%EF%BC%89%EF%BC%9A%0A%E2%80%BB%E3%83%91%E3%82%B9%E3%83%AF%E3%83%BC%E3%83%89%E3%83%BB%E8%AA%8D%E8%A8%BC%E3%82%B3%E3%83%BC%E3%83%89%E3%83%BB%E5%80%8B%E4%BA%BA%E6%83%85%E5%A0%B1%E3%83%BB%E6%A9%9F%E5%AF%86%E8%B3%87%E6%96%99%E3%81%AF%E8%A8%98%E8%BC%89%E3%81%97%E3%81%AA%E3%81%84%E3%81%A7%E3%81%8F%E3%81%A0%E3%81%95%E3%81%84%E3%80%82)。メールでの契約状況確認には対応していますが、メールによるProの購入・利用権限連携はまだ未提供です。[詳細](https://verify.aiinfralab.dev/support.html#account)。

**Pro — 海外向け：月額US$12.99（税別・予定）**

現在未提供。シンガポール・オーストラリアを初期候補に、2027年1月中旬の開始を予定しています。決済・税務・契約・動作確認の完了が条件で、時期・地域は変更となる場合があります。 [海外Proの案内を希望](https://verify.aiinfralab.dev/support.html?utm_source=github#international)。

Expert、Team、有料APIは未提供。料金・時期は未定です。

## 使い方

[**よくある3つの間違いを試す（価格・数値・日付）**](docs/QUICK_CHECKS.md)

[初めての方向けの日本語ガイド](docs/getting-started-ja.md)

1. 無料版を開き、公開原文を貼ります。
2. 確認したい引用・数値・日付を入力するか、下書きから対応形式の確認候補を抽出して選びます（β）。数値・日付は原文の前後の言葉も指定します。候補は全項目を網羅せず、選ぶだけでは未照合です。「指定した項目をチェック」を押して照合します。
3. 照合結果を確認し、必要なら修正して再照合します。 結果の件数カードをタップすると判定別に絞り込めます。指定した内容と原文の値（特定できた場合）を比較し、要確認項目から修正欄へ移動できます。全項目一致なら別タブから次の原稿を照合できます。 選択した照合項目の種類・判定・定型理由を表計算用にコピーできます（原文・照合値は含みません）。 [公開原文で練習](https://verify.aiinfralab.dev/guides/public-source-pilot.html?utm_source=github)。

- [入力済みの架空例で試す](https://verify.aiinfralab.dev/?example=outcomes&utm_source=github#quick-start) — **「サンプルで試す」**を1回押すだけ。日本語の受注レポートで3種類の判定（各1件）を確認できます。
- [手元の公開原文で照合](https://verify.aiinfralab.dev/?mode=own&utm_source=github#source)
- [ChatGPT・Claude・Geminiなどで使う](https://verify.aiinfralab.dev/use-ai.html?utm_source=github#without-connection) — 対応AIの接続方法、接続不要の依頼文・JSON読み込みを案内。スマホでは原文・引用の貼り付けボタン、または[JSON貼り付け](https://verify.aiinfralab.dev/?mode=own&utm_source=github#request-import)を使えます。通常の貼り付けも可能。ChatGPTのカスタムMCP追加はWeb版限定、一般公開プラグインは未公開。環境によって接続可否が異なります。
- [繰り返しのレポートを照合](https://verify.aiinfralab.dev/review-set.html?utm_source=github#quick-start) — 架空初稿を1回押して照合、修正版をもう1回押して判定比較。原文を含まない概要をテキスト保存できます。

利用改善への協力は任意です。[任意の利用計測設定](https://verify.aiinfralab.dev/?mode=own&utm_source=github#browser-usage)（初期オフ。許可後の照合のみを日別に集計します。人数・再訪人数ではありません。原文や照合結果の内容は送信しません）。協力しなくても無料版は同じように使えます。

照合後は結果画面の「今回の照合は実務で使いましたか？」から、架空例・実務での初回・別日の再利用・役に立たなかった、を匿名で1回報告できます（任意・メールアドレス不要）。ブラウザの任意計測とは別です。

さらに、[簡単な感想を送る（メール・任意）](mailto:contact@aiinfralab.dev?subject=VERIFY%20%E7%84%A1%E6%96%99%E7%89%88%E3%81%AE%E6%84%9F%E6%83%B3&body=%E7%85%A7%E5%90%88%E3%81%AF%E5%BD%B9%E7%AB%8B%E3%81%A1%E3%81%BE%E3%81%97%E3%81%9F%E3%81%8B%EF%BC%9A%E3%81%AF%E3%81%84%EF%BC%8F%E3%81%84%E3%81%84%E3%81%88%0A%E3%81%BE%E3%81%9F%E4%BD%BF%E3%81%84%E3%81%9F%E3%81%84%E3%81%A7%E3%81%99%E3%81%8B%EF%BC%9A%E3%81%AF%E3%81%84%EF%BC%8F%E3%81%84%E3%81%84%E3%81%88%0A%E6%94%B9%E5%96%84%E3%81%97%E3%81%A6%E3%81%BB%E3%81%97%E3%81%84%E7%82%B9%EF%BC%88%E4%BB%BB%E6%84%8F%EF%BC%89%EF%BC%9A%0A%E2%80%BB%E5%8E%9F%E6%96%87%E3%83%BB%E7%85%A7%E5%90%88%E7%B5%90%E6%9E%9C%E3%83%BB%E5%80%8B%E4%BA%BA%E6%83%85%E5%A0%B1%E3%83%BB%E6%A9%9F%E5%AF%86%E3%81%AF%E8%A8%98%E8%BC%89%E3%81%97%E3%81%AA%E3%81%84%E3%81%A7%E3%81%8F%E3%81%A0%E3%81%95%E3%81%84%E3%80%82)。「役立ったか」「また使いたいか」「改善してほしい点」をお聞かせください。原文や照合結果は送らないでください。

### 開発者向け MCP

無料の公開MCP β（Streamable HTTP、VERIFY APIキー不要）。

**接続できても照合エラーになる場合：** 公開または架空の原文であることを確認し、`public_or_synthetic: true`（JSONの真偽値）をツール引数に含めてください。原文が未取得・機密の場合は呼び出さず、[無料Web版で安全な資料を試す](https://verify.aiinfralab.dev/?mode=own&utm_source=github#source)を選べます。

固定の架空動作確認はJSON-RPC `tools/call` の `params._meta["ai-verify/qa"] = true` で自己申告のQAとして区分します（ツール引数には入れません）。実務利用では指定しません。呼出回数は利用人数ではありません。 [動作確認の更新情報](https://verify.aiinfralab.dev/connect.html#updates)。

```text
https://ai-verify-web-beta.pointypivot1024.chatgpt.site/api/mcp
```

[接続しなくても使える手順](https://verify.aiinfralab.dev/use-ai.html?utm_source=github#without-connection) · [AI連携の選び方](https://verify.aiinfralab.dev/connect-ja.html?utm_source=github) · [開発者向け・AI別の接続設定](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads) · [MCP仕様](docs/MCP_BETA.md) · [MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.norihisa5%2Fai-verify)

## 照合の範囲

PASS＝指定項目の原文との一致、FAIL＝不一致、UNKNOWN＝未確認。真偽・意味・資料の真正性や回答全体を保証しません。公開・架空資料のみ。個人情報・機密は送信しないでください。無料Webは端末内処理、MCPはサーバー処理。Proは原文や照合条件の自動保存、自動監視・通知を含みません。Proの枠はPASS・FAIL各1枠、UNKNOWN・処理エラーは消費なし、繰越なし。

[プライバシー](https://verify.aiinfralab.dev/plugin-privacy.html) · [セキュリティ](SECURITY.md) · [更新情報・開発予定](https://verify.aiinfralab.dev/updates.html?utm_source=github) · [月次・週次の公開レポートの実務例](docs/JP_RECURRING_PUBLIC_REPORT_QA.md) · [その他の実務例・開発者資料（英語中心）](README.md#examples-and-developer-resources)

運営：AI INFRA LAB · [お問い合わせメール](mailto:contact@aiinfralab.dev)
