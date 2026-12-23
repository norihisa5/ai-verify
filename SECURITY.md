# Security reporting / セキュリティ報告

AI VERIFY is a public beta that checks selected literal quotes, anchored numbers and dates against supplied source text. PASS means agreement with that source within the supported check, not truth, authenticity, security certification or completeness.

## Report a vulnerability privately

Email [contact@aiinfralab.dev](mailto:contact@aiinfralab.dev) with subject `AI VERIFY security report`. Please describe the affected component (browser, public MCP, or integration), observed behavior, expected behavior, and minimal reproducible steps using synthetic or public data. Do not open a public issue containing an exploitable vulnerability, account information, credentials, tokens, personal data or confidential documents. Do not send real customer data, secrets, payment details or production logs. If a screenshot is necessary, redact sensitive information.

Do not test against other users' accounts, attempt to access private information, disrupt the service, or perform destructive testing. No bug bounty or response-time guarantee is offered by this notice.

## Current scope

The free web verifier processes the supplied text locally in the browser; the public MCP service receives supplied input to execute checks. Use public or fictional source material only. Optional measurement and feedback are separate from the verification input. The current data handling description is available at [privacy information](https://verify.aiinfralab.dev/plugin-privacy.html). Paid-plan availability and eligibility are described on the [pricing page](https://verify.aiinfralab.dev/pricing.html).

For ordinary verification issues that can safely be reproduced with fictional input, use the [repository issues](https://github.com/norihisa5/ai-verify/issues). Include the engine version and expected/actual status without sensitive input.

## 日本語

脆弱性が疑われる場合は、上記の事業用メールへ非公開でご連絡ください。公開・架空データのみで再現手順と影響範囲を伝え、秘密鍵・個人情報・機密資料・決済情報は含めないでください。第三者アカウントへのアクセスやサービスを妨げる検証は行わないでください。通常の公開・架空サンプルで再現できる照合上の不具合はIssueへ。照合結果は提供原文との一致を示すもので、真正性・真偽やセキュリティの保証ではありません。
