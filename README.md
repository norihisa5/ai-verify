# AI INFRA LAB / VERIFY

<img src="https://verify.aiinfralab.dev/assets/ai-verify-icon.png" alt="VERIFY logo" width="72" height="72">

Check AI-generated quotes, numbers and dates against the original text — before you publish or deliver your work.

[**Start Free**](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#try) · [**Use with your AI**](https://verify.aiinfralab.dev/en/use-ai.html?utm_source=github) · [Pricing](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans) · [Help](https://verify.aiinfralab.dev/en/support.html?utm_source=github) · [日本語](README.ja.md)

## Plans and pricing

**Free — Japan and international · ¥0 / US$0**

- Browser-local checks; no signup.
- Manual rechecks and local condition/result records.
- Separate free public MCP beta for compatible AI clients.

**Pro — Japan · JPY 2,178/month (tax included)**

- 2,000 checks per UTC calendar month.
- Account-based result history (time and verdict), with outcome filters.
- Manual rechecks using newly supplied source text.
- ChatGPT account required. Monthly subscription; cancel before renewal.

[Japan Pro — purchase terms (Japanese)](https://ai-verify-pro-isolated.pointypivot1024.chatgpt.site/pricing.html) · [Manage subscription](https://verify.aiinfralab.dev/en/support.html?utm_source=github#account)

**Pro — International**

- Not yet available. Price: to be announced.
- Target: March 2027, initially in selected markets, subject to payment, tax and contract checks. An earlier release is under review; timing and markets may change. [Request launch updates](https://verify.aiinfralab.dev/en/support.html?utm_source=github#international).

Expert, Team and paid API: not yet available; pricing and timing undecided.

## How to use

- [Try a fictional example](https://verify.aiinfralab.dev/en/?example=release-note&utm_source=github#try), or [check your own public source](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#try).
- [Use VERIFY with your AI, including mobile options](https://verify.aiinfralab.dev/en/use-ai.html?utm_source=github): compatible MCP connections, a copyable AI request and a no-connection JSON workflow. On phones, tap Paste source / Paste quote, or [Paste JSON](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#request-import). Normal paste remains available. Custom MCP setup in ChatGPT requires the web; public plugin distribution is not yet available. Client, plan and region requirements apply.
- [Repeat a check when a report changes](https://verify.aiinfralab.dev/review-set.html?utm_source=github).

## Connect an AI agent (MCP)

Remote, Streamable HTTP; no VERIFY API key or sign-in. Compatible client required.

```text
https://ai-verify-web-beta.pointypivot1024.chatgpt.site/api/mcp
```

- `verify_source_text` — selected quotations, complete numeric values and dates. Numeric/date fields require unique before/after anchors.
- `verify_draft_quotes` — extract and check explicit quoted spans in a supplied draft, not unquoted claims.

[Setup and protocol examples](docs/MCP_BETA.md) · [Client setup](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads) · [MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.norihisa5%2Fai-verify)

Example tool arguments (fictional):

```json
{
  "public_or_synthetic": true,
  "text": "Fictional release: 18 orders.",
  "checks": [
    {"type": "quote", "expected": "18 orders."}
  ]
}
```

Expected: PASS. Change only the expected quotation to "19 orders." to test FAIL.

## Results and safety

- **PASS** — selected text or field matches the supplied source.
- **FAIL** — mismatch; review and correct the draft.
- **UNKNOWN** — not verified. Do not treat as PASS.

Use only public or fictional material; never submit personal data, secrets or confidential documents. Browser checks run locally; remote MCP processes input on a server. Matching is not a truth, meaning or source-authenticity guarantee. The service does not automatically find sources or monitor changes. Pro does not automatically save original text or check conditions; no automatic alerts. For Pro, PASS/FAIL consume one check each; UNKNOWN and errors do not, and allowances do not roll over.

[Privacy and processing](https://verify.aiinfralab.dev/plugin-privacy.html) · [Security](SECURITY.md)

## Examples and developer resources

- [Research reports](docs/RESEARCH_REPORT_QA.md) · [SEO reports](docs/SEO_REPORT_QA.md) · [Publication QA](docs/PREPUBLICATION_QA.md)
- [Recurring Japanese reports](docs/JP_RECURRING_PUBLIC_REPORT_QA.md) · [Editorial review](docs/PLOS_EDITORIAL_QA.md) · [Localization](docs/LOCALIZATION_QA.md) · [Public document revisions](docs/GRANT_REVISION_QA.md)
- [CI quickstart](https://verify.aiinfralab.dev/guides/ci-gate.html) · [Public test fixtures](https://verify.aiinfralab.dev/guides/public-fixtures.html)
- [Optional independent assessment (limited fictional workflow)](https://verify.aiinfralab.dev/en/#independent-functional-assessment)
- [Beta feedback](https://github.com/norihisa5/ai-verify/issues/1) · [Updates & roadmap](https://verify.aiinfralab.dev/en/updates.html?utm_source=github) · [Technical release history](https://verify.aiinfralab.dev/connect.html#updates)

This repository contains public documentation and examples, not the private verification engine. Maintained by AI INFRA LAB · contact@aiinfralab.dev.
