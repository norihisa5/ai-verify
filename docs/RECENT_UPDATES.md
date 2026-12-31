# Recent updates / 更新履歴

These entries describe the status on the dates shown, not necessarily the current product. / 以下は記載当時の提供状況です。現在の提供条件とは異なる場合があります。

[Current README / 最新の提供状況](../README.md) · [日本語README](../README.ja.md)

## Bilingual historical entries / 日英の過去の更新記録

**2026-12-31 Pro repeat-report CSV / 次月・次回の条件再利用:** [Pro メールログイン](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/email-login) · [English](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/email-login/en). ブラウザのProでJSONを取り込んだ後、開いているページ内で項目番号・種類・アンカーを再利用し、新しい原文と全項目のCSV値を入力できます。空欄・重複・欠落を拒否し、取り込みのみでは照合枠を消費しません。アンカーを確認して1件ずつ照合。アカウント保存・自動一括実行・AI内直接Proの提供ではありません。 / After importing the request JSON in browser Pro, reuse item numbers, types and anchors within the open page with a fresh source and complete new CSV values. Blank, duplicate and missing values are rejected; loading does not consume credits. Review anchors and check one item at a time. Not account storage, automatic batch execution or direct Pro inside AI clients. No change to supported markets.

**2026-12-31 Free MCP result consistency / 接続テスト結果の整合性:** [日本語ガイド](https://verify.aiinfralab.dev/connect-ja.html?utm_source=github#connection-test) · [English guide](https://verify.aiinfralab.dev/connect.html?utm_source=github#connection-test). 架空接続テストの実際のJSON応答を任意で貼り付け、形式・入力指紋・判定の整合性を端末内で確認できます。署名付き実行証明ではなく、接続やIDの真正性を保証するものではありません。 / Optionally paste the actual fictional test JSON response to check format, input fingerprint and verdict consistency locally. This is unsigned and does not authenticate execution or the ID. No new charge or Pro release.

**2026-12-31 Free MCP connection test / 無料MCP接続の確認:** [日本語ガイド](https://verify.aiinfralab.dev/connect-ja.html#connection-test) · [English guide](https://verify.aiinfralab.dev/connect.html#connection-test). 接続URLと架空のテスト依頼文をコピーし、実際の照合IDと判定で接続可否を確認できます。コピーができない場合は手動コピー、接続できない場合は登録不要のWeb版へ。 / Copy the connection URL and a fictional test request; confirm the actual verification ID and verdicts. Manual copy and the no-setup browser route remain available. Copying does not run a check or charge you. This does not release direct Pro access or expand supported clients.

**2026-12-30 From sample to real work / 体験から実務への導線:** [Review set / 繰り返し検証](https://verify.aiinfralab.dev/review-set.html#quick-start). 架空レポートの修正版照合が完了すると、空欄の作業画面と所要時間の記録を別タブで開けます。元の架空例は保持し、自動送信・購入は行いません。 / After completing the corrected fictional report, open a blank review workspace or the timing record in a new tab without replacing the example. No automatic submission or purchase.

**2026-12-30 Changed-check count warning / 判定件数が同じ場合の差分表示:** [Review set](https://verify.aiinfralab.dev/review-set.html#selected-results). 同一原文・条件・確認モード・手動対応で比較可能な場合、個別判定の変化数、新たに未解決となった件数、今回PASSとなった件数を表示します。全判定の件数が同じでも個別判定が変わった場合は注意を表示。 / Eligible comparisons show changed checks, newly unresolved checks and checks now marked PASS. A warning appears even when aggregate status counts remain identical but individual checks change. Selected constraints only, not a semantic or overall verdict; browser-local display only.

**2026-12-30 Recurring report refresh / 月次レポートの再照合:** [Review set / 繰り返し検証](https://verify.aiinfralab.dev/review-set.html#current-report). 保存条件・必須文言は維持して、今回の下書きから手動で指定した値をCSV（item,value）で一括差し替え。旧原文・下書き・結果を消去し、確認後に再照合。同一原文・条件・確認モード・手動対応の前回比較では新たな未解決項目を先に表示し、指定した前後文言・必須文言を画面内だけに表示。 / Preview and replace manually selected draft values from a two-column CSV, keeping conditions and required wording; clear old source, draft and results before the new cycle. On eligible same-source, same-condition, same-mode, manually paired comparisons, newly unresolved checks appear before corrected ones, with reviewer-selected context visible locally (excluded from shareable summaries). Local browser-only, no automatic extraction, no source CSV mapping or period detection.

**2026-12-30 Visual Free demos / 用途別の無料体験:** [日本語](https://verify.aiinfralab.dev/?utm_source=github#use-cases) · [English](https://verify.aiinfralab.dev/en/?utm_source=github#use-cases). 記事の引用、月次レポートの数値、リリース情報の日付を、各カードのボタンですぐに照合できます。トップでAIの回答と原文の値を見比べ、AI連携ガイドでは実際の画面を拡大できます。利用シーンの写真はAI生成、照合例は架空資料です。 / Try three fictional verification examples directly: editorial quotes, monthly figures and release dates. Read the draft/source comparison and inspect actual screenshots; use-case scene photos are AI-generated.

**2026-12-30 Pro clipboard feedback / スマホのコピー操作:** 指示文・単独の結果・一括結果のコピー状態を表示し、ブラウザが応答しない場合は長押しでの手動コピーを案内します。ログアウト後の遅延応答は画面に反映しません。 / Prompt, single-result and batch-result copy provide feedback and a manual-copy fallback when the browser does not respond. No credit consumption or automatic transfer; native Pro AI access remains unreleased.

**2026-12-30 Pro mobile paste / スマホでのJSON貼り付け:** 対応ブラウザでは「JSONを貼り付け」でコピー済みの依頼を入力欄へ移せます。許可されない場合は通常の長押し貼り付けを案内します。既存入力の置き換え前に確認し、貼り付けだけでは読み込み・照合・利用枠消費は発生しません。 / In supported browsers, Paste JSON fills the request field from the clipboard. If unavailable, use manual paste; replacing existing input requires confirmation. Pasting does not load, check or consume credits. Browser workflow only; native Pro AI access remains unreleased.

**2026-12-30 Pro result handoff / Pro結果の一括コピー:** 今回取り込んだ複数項目の判定・対象値・確認できた値をまとめてコピーし、いつものAIへ貼り付けられます。未実行・結果未確認を区別し、コピーで利用枠を消費しません。原文全文の自動送信なし。 / Copy a summary of the latest imported checks, including expected and confirmed observed values, into your usual AI. Not-run and unconfirmed items stay distinct. Copying uses no checks; no automatic source transfer. Browser-only; native Pro AI access remains unreleased.

**2026-12-30 Dedicated Pro AI preparation / Pro専用AI依頼文:** [日本語](https://verify.aiinfralab.dev/use-ai.html?utm_source=github#pro-handoff) · [English](https://verify.aiinfralab.dev/en/use-ai.html?utm_source=github#pro-handoff). 無料MCPを呼び出さず、Proへ手動で取り込むJSONだけを準備します。ChatGPT・Claude・Geminiを別タブで開けます。JSONをコピーしてこの案内に戻り、既存契約でログインし、確認後に実行してください。 / Prepare JSON only, without invoking Free MCP. Open ChatGPT, Claude or Gemini in a separate tab; copy the JSON, return to this guide, then sign in to your existing Pro email workspace and review before checking. Native Pro AI access remains unreleased.

**2026-12-30 Pro imported check progress / 取り込み項目の進捗表示:** 読み込んだ照合依頼の項目別に実行結果（PASS・FAIL・UNKNOWN／要確認）を確認し、次の未実行項目を反映できます。結果が不明な項目の再実行には注意を表示します。自動実行はなく、ページを閉じると進捗表示は消えます。 / Track results per imported check, fill the next unattempted item and confirm before attempting a previously run item again. No automatic verification; progress labels are local to the open page.

**2026-12-30 Pro mobile AI handoff / スマホでのAI連携改善:** AIの回答からJSON全体または単一のJSONコードブロックをコピーしてProへ読み込めます。形式や不足項目のエラーを具体的に表示し、編集中の内容は保持します。照合は内容の確認後に手動実行するため、貼り付けのみで利用枠は消費されません。 / Paste a complete raw JSON request or a single fenced JSON block from your AI into Pro. Specific input errors are shown without clearing your current work. Import alone does not consume checks; review and run manually. Native Pro in AI clients is not yet generally available.

**2026-12-30 Pro AI workflow / AI連携の操作改善:** 国内Proのメールログイン後、照合作業画面からAI向けの指示文を直接コピーできます。いつものAIで照合依頼JSONを作り、同じPro画面に貼り付けて確認・照合してください。AI内でのPro直接実行ではなく、原文の自動送信・自動照合はありません。 / In the Japan Pro email workspace, copy the built-in prompt, prepare a verification request JSON in your usual AI chat, and import it back into Pro for review and checking. This is a manual browser workflow, not native Pro execution in the AI; no automatic source transfer. 

**2026-12-30 Japan Pro general email purchasing / 国内Proメール購入一般公開:** 新規3アカウントの先行枠を解除。日本国内の方はChatGPTアカウント不要でメール認証から購入できます。 / The three-account pilot cap is removed, and Japan customers can start Pro with email. ¥2,178/month including tax; browser-only. Existing ChatGPT subscriptions are not automatically linked. Singapore and Australia are still in preparation. [日英の更新情報 / Updates](https://verify.aiinfralab.dev/en/updates.html).

**2026-12-29 Free → Pro handoff:** 無料照合の結果で「照合条件をAI・Proへ引き継ぐ」を開き、JSONをコピーして対象者向け国内Proへメールログイン（別タブ）。同じ条件を手動で読み込めます。原文の自動転送はありません。 / From a completed Free check, open “Reuse these checks with AI or Pro,” copy the JSON, and open the eligible Japan Pro email workspace in a new tab. Import the same checks manually; no automatic source transfer. [日英更新履歴 / Updates](https://verify.aiinfralab.dev/en/updates.html).

**2026-12-28 update:** See an actual verification screen (fictional input) directly on the [Japanese homepage](https://verify.aiinfralab.dev/?utm_source=github#actual-example) or [English homepage](https://verify.aiinfralab.dev/en/?utm_source=github#actual-example). Images can be enlarged. [日英更新履歴 / Release notes](https://verify.aiinfralab.dev/en/updates.html?utm_source=github).

**2026-12-28 Pro link fix:** [Pro pricing](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pricing.html) and [account management](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/account) now open correctly when ChatGPT adds a source tracking tag. Purchase and access requirements are unchanged. / ChatGPT内で開いた際のProリンクの表示不具合を修正しました。購入・利用条件は変更していません。

**2026-12-28 Pro workspace usability:** clearer input steps, remaining monthly checks, PASS/FAIL/UNKNOWN explanations, expected-versus-observed values when available, and a more direct manual recheck action. No change to verification logic, credits, or purchase terms.

**2026-12-29 workflow update / 操作体験改善:** Free の照合結果から公開・架空原文を含む照合依頼JSONを手動コピーでき、メールログインの限定検証中のPro作業画面で読み込み、1件ずつ選択して照合できます。Proの履歴・利用枠更新で編集中の入力を保持し、結果をコピー可能にしました。 / Free can copy a request JSON (including public or fictional source text). The limited email-login Pro workspace imports it, lets you choose one check at a time, preserves draft input on history/credit refresh and supports result copying. No automatic submission or native AI Pro access. At the time of that update, unrestricted email sales and overseas Pro had not yet launched; Japan email sales opened on December 30.

**2026-12-29 sign-in journey update / メールログイン導線改善:** 日英トップと無料照合後の案内から国内Proのメールログインに直接進めるようにしました。認証コード送信・確認中の表示、送信結果が不明でも受信したコードを入力できる動線を追加しました。 / The bilingual homepage and Free results now link directly to the Japan email pilot. Sign-in shows progress and lets users enter a received code even when delivery could not be confirmed. [困ったとき (JA)](https://verify.aiinfralab.dev/support.html#account) · [Account troubleshooting (EN)](https://verify.aiinfralab.dev/en/support.html#account). General availability, international sales, and Pro native AI access remain unchanged.

**2026-12-29 resend and overseas interest / 認証コード再送・海外公開案内:** 再送までの待ち時間を秒単位で表示し、待機中も受信済みコードを入力できます。先行枠満了時の問い合わせと、シンガポール・オーストラリア向けの公開案内希望リンクを追加しました（登録・決済なし）。 / The sign-in page shows the resend countdown while accepting a code already received. A contact link for full pilot capacity and separate Singapore/Australia launch-update links are available without registration or payment. Overseas Pro remains unreleased. [JA](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/email-login) · [EN](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/email-login/en).

**2026-12-30 Free MCP consent recovery / 無料AI連携の確認エラー改善:** 確認項目が不足した場合、AIに公開・架空資料かつ送信可能かを利用者へ質問する案内を返します。明示的に同意し適格な原文がある場合のみ再照合を案内し、いいえ・不明・機密なら未照合のままです。入力スキーマ・安全条件・判定は変更しません。 / Missing acknowledgement now returns guidance to ask for explicit confirmation in the user's language. Retry is offered only after explicit confirmation and an eligible source; false, unsafe or uncertain input remains unchecked. No schema, security gate or verdict change.

## 日本語READMEの過去の更新記録

**2026-12-28 更新：** 架空の数値不一致例を、拡大できる実画面とともに[公式トップ](https://verify.aiinfralab.dev/?utm_source=github#actual-example)に掲載。 [更新履歴](https://verify.aiinfralab.dev/updates.html?utm_source=github)。

**2026-12-28 Proリンク修正：** ChatGPT内から開いた際に付加される参照元タグでエラーが発生する不具合を修正しました。[Pro専用サイト](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pricing.html)・[契約管理](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pro/account)。購入・利用条件は変更していません。

**2026-12-28 Pro利用画面改善：** 照合の入力手順、月間残枠、PASS・FAIL・UNKNOWNの説明、照合対象と原文内の値（取得できる場合）の比較、手動再照合への動線を改善しました。判定処理・利用枠・購入条件は変更していません。
