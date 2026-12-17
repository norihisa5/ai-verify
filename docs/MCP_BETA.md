# Hosted MCP/API beta access

The public browser demo is available without an invitation:
https://ai-verify-web-beta.pointypivot1024.chatgpt.site

The hosted Web/MCP/API service is a separate invitation-only beta. The owner has used it from connected ChatGPT and the hosted Web UI. Access from a new external account or an independent server must be checked before any integration is promised.

## Request a small pilot

Open a beta feedback Issue at https://github.com/norihisa5/ai-verify/issues with information you can discuss publicly, or contact https://x.com/kinshicho555?s=11. Include:

- Your workflow: what public source and AI output you compare.
- Your intended environment: browser / ChatGPT MCP / another client or server.
- What happened when you tried one public document in the browser demo.
- The recurring task you would use it for on a different day.

Do not include source text, account email, access tokens, or confidential material in a public Issue. If hosted access is suitable, we will agree on an appropriate way to confirm the actual account and connection before an invitation is granted.

## Connection details for invited users

Hosted beta: https://ai-verify-lab-001.pointypivot1024.chatgpt.site

MCP endpoint: `https://ai-verify-lab-001.pointypivot1024.chatgpt.site/mcp`

Tool name: `verify_source_text`

REST route: `POST /api/v1/verify/text` on the hosted beta.

The URL alone does not grant access. There is no generic API key available. We have not established a universal authentication recipe for arbitrary external servers; there is no supported unauthenticated curl quickstart. Do not use the browser demo URL as an MCP endpoint.

Requests use the shape shown in [examples/requests.json](../examples/requests.json). A single request is one object's `request` value, not the surrounding example catalog. REST JSON bodies are limited to 260,000 bytes. Result data includes status, per-check reasons/evidence, engine version, verification ID, timestamp, normalized text hash, and `execution_mode: "hosted"`.

Hosted beta log retention, customer-level volume management, paid service terms, and external client setup must be resolved before a paid integration. No availability or verification-accuracy SLA is offered in this beta.
