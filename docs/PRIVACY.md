# Privacy and interpreting results / データ取扱いと照合結果

日本語：無料Webの照合は端末内で処理し、自動的に原文・照合結果をサーバーへ保存しません。反復レポートでは利用者が明示的に条件・履歴ファイルを端末へ保存できます。公開MCPは渡された原文をサーバーで照合し、アプリは入力を永続保存しませんが、基盤ログの保持期間は未確認です。任意の利用計測は初期オフです。国内Proは本人アカウントに結果時刻・判定等を保存します。詳細は購入前の契約条件・プライバシー説明をご確認ください。

[公式のデータ取扱い（日英）](https://verify.aiinfralab.dev/plugin-privacy.html) · [日本語のヘルプ](https://verify.aiinfralab.dev/support.html?utm_source=github) · [English help](https://verify.aiinfralab.dev/en/support.html?utm_source=github) · [国内Pro購入条件（日本語）](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pricing.html)

## Optional browser measurement (Web96) / 任意のブラウザ利用計測

[Consent controls](https://verify.aiinfralab.dev/en/#browser-usage) · [日本語](https://verify.aiinfralab.dev/#browser-usage). Off by default. After explicit consent, the browser stores a randomly generated ID locally and sends only the ID, a fixed coarse channel category, and visit or completed-check event to the same site. The application stores a hashed ID, UTC day, coarse channel and daily completed-check count (bounded at 500); no source text, values, verification results, names, emails, IP addresses, user agents, fingerprint or full URL are stored in its measurement tables. Normal hosting/access logs are separate. No third-party analytics or advertising tag is used. The recurring report page also offers optional consent-based measurement. New consent distinguishes built-in examples from other supplied sources; older consent remains unclassified until renewed. Measurement is not linked to paid accounts. Remote MCP has separate aggregates.

You may stop measurement and request deletion using the same controls. A temporary hashed revocation marker prevents late events. Records outside the latest 35 UTC dates are removed when a subsequent valid measurement request is processed; without traffic, deletion may occur later. Failed deletion requests are surfaced for retry. Counts estimate consenting browser instances, not people or customers. Multiple devices, cleared storage, bots and non-consent affect interpretation. Provider QA is separately marked and excluded. Declining does not affect free verification.

初期設定はオフ。同意したブラウザだけが乱数ID・流入区分・訪問/照合完了を同一サイトへ送信します。照合原文・値・結果・氏名・メールは送信しません。ハッシュ化IDとUTC日別回数を保存します。停止時は計測記録の削除を要求し、停止ハッシュは遅延イベント防止のため同じ期限で保持します。35日範囲外は次の計測処理で削除。計測は同意ブラウザの推計であり、実人数ではありません。拒否しても無料照合は利用できます。

## Optional usage feedback (Web44) / 任意の利用報告

The browser checker still processes verification inputs and results locally. After a single-source check, the optional feedback link opens a separate page. Only when you explicitly submit a response does that page send one of four fixed response categories and one broad channel label. The application stores aggregate counts by UTC day, category and channel; it does not store source text, expected values, verification results, names, emails, user IDs, IP addresses or click IDs in the feedback table. No advertising pixel or cookie is used by the feedback form. Normal platform/access logging remains separate. Responses are self-reported and not unique-user counts or verified retention. You may skip feedback without affecting verification.

照合入力・結果は引き続きブラウザ内処理です。別ページの任意報告を送信した場合のみ、用途の選択肢と流入元分類を送り、UTC日別の件数を集計します。原文、値、結果、名前、メール、個人識別子は集計表に保存しません。広告追跡タグは使用せず、報告を省略しても照合に影響しません。通常のホスティングログは別です。

| Path | Processing | Storage and access |
|---|---|---|
| Public browser demo | The downloaded JavaScript checks the text inside your browser. No input-upload operation or analytics tag is included. | No automatic server-side verification input or result history. In the recurring report workflow, explicit downloads of local conditions/history files are available; the user manages these files. Optional browser measurement is off by default (see above). The hosting provider serves the page and may keep access logs. |
| Public MCP beta | Source text is sent to and checked by the hosted service. | No application history store for these public tools. Daily aggregate tool-call counts record tool name, completion category, optional QA flag and broad error stage, not input or per-check verdicts; normal platform logs are separate and retention is not established. Use public or fictional material only. |
| Japan Pro (separate paid service) | Hosted selected-field checks for signed-in subscribers. | Account-based result history shows time and verdict only. Original source and check conditions are not automatically saved in history. See the Japanese purchase terms for account, payment and privacy details. |
| GitHub Issues | The contents of a public Issue are public. | Do not post personal data, private source text, credentials, or account email. Use a fictional reproduction. |

The browser build uses a restrictive content security policy, including `connect-src 'self'` on the main demo since Web96. The explicit measurement endpoint is same-origin only. Prior development checks observed no new document resource requests during input and verification with measurement disabled. Provider QA for Web96 confirmed no measurement row before consent, one QA browser with two checks after consent and zero measurement rows after withdrawal. That observation is not a packet capture or a guarantee about browser extensions, the operating system, or hosting infrastructure.

The experimental WebMCP browser tool calls the same local verification engine and updates the visible page. It requires acknowledgement that the source is public or synthetic. It adds no verification input-upload or input/result persistence; an explicitly consented main-demo browser may record a check-completion event. The caller's AI agent, extension or browser provider may process tool inputs/results independently; review that provider's policy. Tools are available only in compatible environments while the verification page is open.

The public endpoint is `https://ai-verify-web-beta.pointypivot1024.chatgpt.site/api/mcp` and uses no AI VERIFY authentication. The two tools require `public_or_synthetic: true`. Your AI/client provider may process tool inputs separately. Client setup files and ZIPs contain settings/instructions, not credentials or verification-engine source. See [client setup (English/Japanese)](https://verify.aiinfralab.dev/connect.html#downloads).

The separate owner-only development instance and evidence-handoff alpha are outside the public beta; publishing the public endpoint does not open those private resources.

## What results cannot prove

A quote can appear inside a denial, a different context, or an untrusted document. Literal presence alone does not support the surrounding claim. Confirm the right entity, period, unit, and meaning yourself.

PASS does not establish truth, authenticity, provenance, or completeness. UNKNOWN means the requested check could not be completed under the supported rules. A verification ID is an identifier, not a cryptographic attestation or a server-side audit-log lookup. The normalized text hash does not authenticate a document.

Please report a reproducible problem with a short fictional example, the expected and actual status, and the engine version. Do not include sensitive data in a report.


## Anonymous daily HTML delivery count (Web112) / 匿名の日別HTML配信数

Separately from optional browser measurement, the Worker counts successful HTML GET deliveries by UTC day. The table stores only the date and count; no browser ID, IP address, user agent, referrer, URL/query, input or cookie is stored in this aggregate. There is no additional client analytics request. Reloads, bots and operator QA may be included, and cached visits may be missed. This is an operational delivery count, not measured human PV, unique visitors, check completions or customer usage. Normal hosting/access logs remain separate. Missing aggregate rows are not evidence of zero traffic.

任意同意のブラウザ計測とは別に、Workerが正常返却したHTMLのGET配信数をUTC日別に集計します。日付と件数だけを保存し、ブラウザID・IP・UA・参照元・URL/クエリ・入力内容・Cookieはこの集計に保存しません。追加のブラウザ計測通信なし。再読込・ボット・運営確認が含まれ、キャッシュ経由を取りこぼす場合があります。人のPV・人数・照合完了・顧客利用ではありません。ホスティングの通常ログは別です。欠落行を0アクセスと見なしません。


## Fixed media-category HTML delivery counts (Web113) / 固定媒体カテゴリ別HTML配信数

Separately from the original daily total, links with the exact allowlisted `utm_source` categories `mcp-directory`, `ai-lounge`, `github`, `tool-directory`, and `community` are counted by UTC day and fixed category. Missing, duplicate or unrecognized tags count as `unknown`. No raw URL, query, referrer, IP address, browser identifier, user-agent, input or cookie is stored in the aggregate. Counts describe tagged HTML deliveries, including bots, reloads and operator QA, not verified sources, people, or conversions; cached deliveries may be missed. Category totals start at deployment, without historical backfill. No extra browser analytics request; optional consent-based measurement remains separate.

従来の日別合計とは別に、紹介リンクの固定媒体カテゴリのみをUTC日別に集計します。タグなし・重複・許可外は不明。URL/クエリ原文・参照元・IP・ブラウザID・UA・入力・Cookieは集計に保存しません。タグ付きHTML配信の参考値であり、ボット・再読込・運営確認を含み、キャッシュ経由を取りこぼす場合があります。実際の参照元・人数・成約ではなく、過去分の遡及なし。追加ブラウザ通信なし、任意同意の利用計測とは別です。
