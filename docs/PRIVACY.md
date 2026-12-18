# Privacy and interpreting results

## Optional usage feedback (Web44) / 任意の利用報告

The browser checker still processes verification inputs and results locally. After a single-source check, the optional feedback link opens a separate page. Only when you explicitly submit a response does that page send one of four fixed response categories and one broad channel label. The application stores aggregate counts by UTC day, category and channel; it does not store source text, expected values, verification results, names, emails, user IDs, IP addresses or click IDs in the feedback table. No advertising pixel or cookie is used by the feedback form. Normal platform/access logging remains separate. Responses are self-reported and not unique-user counts or verified retention. You may skip feedback without affecting verification.

照合入力・結果は引き続きブラウザ内処理です。別ページの任意報告を送信した場合のみ、用途の選択肢と流入元分類を送り、UTC日別の件数を集計します。原文、値、結果、名前、メール、個人識別子は集計表に保存しません。広告追跡タグは使用せず、報告を省略しても照合に影響しません。通常のホスティングログは別です。

| Path | Processing | Storage and access |
|---|---|---|
| Public browser demo | The downloaded JavaScript checks the text inside your browser. No input-upload operation or analytics tag is included. | No app-side persistent history. The hosting provider serves the page and may keep access logs. |
| Public MCP beta | Source text is sent to and checked by the hosted service. | No application history store has been implemented. Hosting request-log retention is not established; use public or fictional material only. |
| GitHub Issues | The contents of a public Issue are public. | Do not post personal data, private source text, credentials, or account email. Use a fictional reproduction. |

The browser build uses a restrictive content security policy, including `connect-src 'none'`. Development checks observed no new document resource requests during input and verification. That observation is not a packet capture or a guarantee about browser extensions, the operating system, or hosting infrastructure.

The experimental WebMCP browser tool calls the same local verification engine and updates the visible page. It requires acknowledgement that the source is public or synthetic. It adds no input-upload or persistence operation. The caller's AI agent, extension or browser provider may process tool inputs/results independently; review that provider's policy. Tools are available only in compatible environments while the verification page is open.

The public endpoint is `https://ai-verify-web-beta.pointypivot1024.chatgpt.site/api/mcp` and uses no AI VERIFY authentication. The two tools require `public_or_synthetic: true`. Your AI/client provider may process tool inputs separately. Client setup files and ZIPs contain settings/instructions, not credentials or verification-engine source. See [client setup](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#downloads).

The separate owner-only development instance and evidence-handoff alpha are outside the public beta; publishing the public endpoint does not open those private resources.

## What results cannot prove

A quote can appear inside a denial, a different context, or an untrusted document. Literal presence alone does not support the surrounding claim. Confirm the right entity, period, unit, and meaning yourself.

PASS does not establish truth, authenticity, provenance, or completeness. UNKNOWN means the requested check could not be completed under the supported rules. A verification ID is an identifier, not a cryptographic attestation or a server-side audit-log lookup. The normalized text hash does not authenticate a document.

Please report a reproducible problem with a short fictional example, the expected and actual status, and the engine version. Do not include sensitive data in a report.

