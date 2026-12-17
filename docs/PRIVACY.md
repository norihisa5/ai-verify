# Privacy and interpreting results

| Path | Processing | Storage and access |
|---|---|---|
| Public browser demo | The downloaded JavaScript checks the text inside your browser. No input-upload operation or analytics tag is included. | No app-side persistent history. The hosting provider serves the page and may keep access logs. |
| Hosted invitation beta | Source text is sent to and checked by the hosted service. | No application history store has been implemented. Hosting request-log retention is not established; use public material only. |
| GitHub Issues | The contents of a public Issue are public. | Do not post personal data, private source text, credentials, or account email. Use a fictional reproduction. |

The browser build uses a restrictive content security policy, including `connect-src 'none'`. Development checks observed no new document resource requests during input and verification. That observation is not a packet capture or a guarantee about browser extensions, the operating system, or hosting infrastructure.

The experimental WebMCP browser tool calls the same local verification engine and updates the visible page. It requires acknowledgement that the source is public or synthetic. It adds no input-upload or persistence operation. The caller's AI agent, extension or browser provider may process tool inputs/results independently; review that provider's policy. Tools are available only in compatible environments while the verification page is open.

## What results cannot prove

A quote can appear inside a denial, a different context, or an untrusted document. Literal presence alone does not support the surrounding claim. Confirm the right entity, period, unit, and meaning yourself.

PASS does not establish truth, authenticity, provenance, or completeness. UNKNOWN means the requested check could not be completed under the supported rules. A verification ID is an identifier, not a cryptographic attestation or a server-side audit-log lookup. The normalized text hash does not authenticate a document.

Please report a reproducible problem with a short fictional example, the expected and actual status, and the engine version. Do not include sensitive data in a report.
