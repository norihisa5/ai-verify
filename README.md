# AI INFRA LAB / VERIFY

<img src="https://verify.aiinfralab.dev/assets/ai-verify-icon.png" alt="AI INFRA LAB / VERIFY logo" width="80" height="80">

**Source-text verification by AI INFRA LAB · Project 001**

Previously listed as AI VERIFY. The existing repository, website, MCP endpoint and tool identifiers are unchanged. / 旧表記はAI VERIFY。既存のURL・MCP接続先・ツール識別子は変更していません。

**Check AI-generated reports against the source text you already have.** Select a quote, number or date, then see PASS, FAIL or UNKNOWN. Reuse saved conditions for manual rechecks when the source changes.

**AIが書いたレポートを、手元の原文と照合。** 引用・数値・日付を指定してPASS／FAIL／UNKNOWNを確認し、原文が更新されたら保存した条件で手動再照合できます。

- [Try a prefilled example / 入力済みの例を試す](https://verify.aiinfralab.dev/en/?example=release-note&utm_source=github#try) · [日本語](https://verify.aiinfralab.dev/?example=release-note&utm_source=github#try) — no signup; check, correct and recheck.
- [Use your own public source / 手元の公開原文で照合](https://verify.aiinfralab.dev/en/?utm_source=github#try) · [日本語](https://verify.aiinfralab.dev/?utm_source=github#try)
- [Try repeated report QA / 繰り返しレポートの検証](https://verify.aiinfralab.dev/review-set.html?utm_source=github) · [Reproducible SEO example / SEO検証例](docs/SEO_REPORT_QA.md)
- [Pre-publication QA for newsletters and articles / 記事公開前の照合例](docs/PREPUBLICATION_QA.md)
- [Real open-access editorial recheck / 公開論文の原文照合・再検証例](docs/PLOS_EDITORIAL_QA.md)
- [Translation and localization QA / 翻訳資料の件数・日付・金額照合例](docs/LOCALIZATION_QA.md)
- [Public-notice revision QA / 公開資料の改訂・金額と日付の再照合例](docs/GRANT_REVISION_QA.md)
- [Connect your AI agent / MCP接続](https://verify.aiinfralab.dev/connect.html?utm_source=github#tool-choice) · [Tell us what would make recurring checks useful / 利用意向・改善点](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github#workflow-note) · [日本語](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github#workflow-note)

### Start with one recurring report / 週次・月次レポートを検証する方へ

**For analysts, consultants, SEO teams and editorial teams:** keep the claims you need to verify each week, such as a quoted sentence, a published price, or a reporting date. When an updated public source is supplied, run the same selected checks again. Review changed outcomes and leave UNKNOWN unresolved.

**調査・コンサル・SEO・編集担当者へ：** 毎回同じ数値・引用・日付を原文で確認する作業を、照合条件と再照合の流れにまとめます。

1. [Try a fictional pricing revision / 価格改定の架空例で再照合](https://verify.aiinfralab.dev/guides/pricing-recheck.html?utm_source=github#run-pricing) — compare the previous and revised source.
2. [Reuse a local review set / 無料の手動再照合・履歴](https://verify.aiinfralab.dev/review-set.html?utm_source=github#history) — try again with a public source you already use.
3. [Share feedback / 実務で使った感想を伝える](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github#workflow-note) · [日本語](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github#workflow-note). If this saves you work, [get the Pro launch notice / Pro提供開始の案内](https://verify.aiinfralab.dev/pro-start?utm_source=github). Pro is not for sale yet.

The free workflow is manual and uses supplied text, not automatic monitoring. It checks selected source fields, not the truth of every claim. Please use public or fictional material only.

**First MCP call:** use `verify_source_text` for selected quotes, complete numbers or dates; use `verify_draft_quotes` only for explicit double-quoted spans. Confirm that every submitted passage is public or fictional and safe to share before including `public_or_synthetic: true` (boolean). Without a source or permission, do not call. Unchecked items and UNKNOWN are not PASS.

**MCPの初回利用：** 指定済みの引用・数値・日付は `verify_source_text`、明示的な二重引用符の抽出は `verify_draft_quotes`。提出する文章すべてが公開・架空で共有可能と確認した場合だけ `public_or_synthetic: true`（真偽値）を指定。原文や許可がなければ呼び出さず、未照合・UNKNOWNをPASSと扱わない。

Free browser-local checks and a separate public MCP beta are available for public or fictional text. A match is not a verdict on truth, meaning or authenticity. No automatic source discovery or monitoring. Pro is not yet available for purchase.

無料ブラウザ内照合と公開MCPβは公開・架空資料向け。原文一致は真偽・意味・真正性の保証ではありません。原文の自動探索・監視なし。Proは未販売。

**Help us improve Free:** after a real source check, choose one optional anonymous response in the results — example, first real use, repeat use on another day, or not useful. Only the selected category and broad channel are counted; the source and verification result are not sent. [Security reporting / 脆弱性報告](SECURITY.md).

**無料版を一緒に改善：** 照合結果から実務での初回利用・別日の再利用・架空例・役に立たなかったを任意で1タップ報告できます。原文・結果・ユーザーIDは送りません。

> **Independent functional assessment / 限定的な独立機能評価 — 8/8 selected outcomes matched expectations.**
> BeyondGlobal / 0XCON, 20 Dec 2026, engine v0.4.6-beta; one fictional browser workflow. Not certification, a comprehensive accuracy assessment, or proof of production readiness. [Assessment and scope / 評価内容・範囲](https://verify.aiinfralab.dev/?utm_source=github#independent-functional-assessment).

## Development roadmap / 開発ロードマップ

Updated 2026-12-25 (JST). Targets, not guaranteed release dates. Free web and MCP beta remain available.

| Target | Planned milestone / 開発目標 | Status / 状況 |
|---|---|---|
| Late Dec 2026 / 2026年12月末 | Japan-first Pro early access: account-saved checks, manual rechecks and outcome history / 国内Pro先行提供：照合条件保存・手動再照合・履歴 | Preparing, sales OFF / 販売準備中 |
| Early–mid Jan 2027 / 2027年1月上〜中旬 | Limited beta for scheduled rechecks, public-source change detection and notifications / 公開原文の定期再照合・変更検知・通知の限定β | In development / 開発対象 |
| Late Jan 2027 onward / 2027年1月下旬以降 | Expand Pro monitoring and evaluate Expert workflows / Pro監視の拡張とExpert機能の検証 | Planned / 構想 |

Japan Pro is planned at ¥2,178/month including tax. Launch requires successful production billing, access and cancellation verification. Automated monitoring is not included in the first-release commitment. Dates and scope may change based on safety and feedback.

国内Proは月額2,178円（税込）を予定。本番決済・利用権限・解約の確認後に販売開始します。自動監視は初回提供を約束するものではありません。検証と利用者の要望に応じ、日程・機能を見直します。

## Plans and pricing / 無料・有料プラン

**Free: verify a report today. Pro target: resume recurring reviews without rebuilding your work.**

**Free：今日のレポートを照合。Proの目標：前回の作業から再開し、継続レビューの手戻りを減らす。**

[**Try Free now / 無料で試す**](https://verify.aiinfralab.dev/en/?utm_source=github#try) · [日本語](https://verify.aiinfralab.dev/?utm_source=github#try) · [**Compare plans / 料金比較**](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans)

| | Free — US$0 / ¥0, available now | Pro — US$12.99/month (before tax; not for sale); Japan planned monthly total ¥2,178 (not for sale) |
|---|---|---|
| Selected quotes, numbers and dates | Browser-local checks; public MCP beta | Same verification quality intended |
| Recurring review | Manual multi-item checks; local condition/history export and restore | Proposed account workspace: reusable conditions, persistent history and unresolved items across devices |
| Source updates | Manually compare supplied text and paired records | Proposed previous/current review with unresolved items and formerly passing claims affected by revisions |
| Rechecks | Free manual multi-item reviews remain available | Initial target: reuse up to 10 saved conditions against one supplied updated source; batch size alone is not the paid benefit |
| Automation and integration | Public MCP beta; no automatic monitoring | Later candidates: scheduled public-source monitoring, alerts, hosted API and usage management; not launch promises |

**First Pro release direction (not publicly available):** reduce repeat-review setup and missed follow-ups with an account-bound workspace. Reuse saved conditions against an updated supplied public or fictional source, retain previous results and unresolved items, and review changes with evidence where available. Up to 10 stored checks per recheck is the initial target, not a higher limit than Free. Data minimization and account isolation are design priorities; no confidential sources. These are proposed product requirements, not a claim that all features are implemented. Automatic monitoring is a later candidate.

**Free is available now.** [Try recurring QA and local history](https://verify.aiinfralab.dev/review-set.html?utm_source=github#history) with public or fictional material. Pro features are proposals for reducing repeated work and avoiding missed follow-up checks, not features currently available. The separate international USD catalog price is US$12.99/month before applicable tax (fixed, not an exchange-rate conversion). Japan's planned customer-facing monthly total is ¥2,178. The Japan invoice preview confirms ¥1,980 net plus ¥198 consumption tax; production billing and access verification remain pending. International country eligibility, final billing verification and sale availability are pending. No public checkout, subscription, charge, order or contract is available. No automatic monitoring is provided by the current beta. Verification is limited to agreement with supplied source text, not truth or authenticity.

**日本語：無料と有料の違い**

- **Free：US$0／0円（提供中）** — 引用・数値・日付の原文照合、公開MCPβ、手動再検証、条件・照合履歴の端末内保存、手動の原文更新確認。
- **Pro：海外向け月額US$12.99（税別・独立固定価格）、国内向け予定月額総額2,178円（未提供）** — アカウントに紐付いた照合条件・前回結果・未確認項目を保存し、端末をまたいで再開できる継続レビューを目指します。更新後の結果と前回PASSから変化した項目を把握し、確認漏れと再設定の手間を減らす構想です。

初回Proの提供目標：更新された公開・架空原文に保存済みの最大10件の条件を再利用し、結果・根拠・未解決項目を確認する設計です。一括件数だけが有料の価値ではなく、Freeの複数項目照合は維持します。保存データの最小化とアカウント分離は設計上の優先事項です。これらは提供目標であり、全機能の実装済み宣言ではありません。公開原文の定期監視・変更通知、API・利用量管理は後続候補です。

国内向け予定価格は月額総額2,178円です。国内の請求プレビューでは税抜1,980円・消費税198円を確認済みです。本番決済と利用権限の検証は継続中です。海外向けは月額US$12.99（税別）で、対象国・決済検証・販売開始を確認中。ドル表記は円からの為替換算ではありません。無料βは公開・架空資料のみ。Proは未提供で、一般ユーザーの購入・契約・課金・カード登録はありません。Team等の検討案は[料金ページ](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans)へ。検証品質は無料と有料で差を設けない方針です。

**Expert — proposed at approximately ¥9,800/month (illustrative USD equivalent: about US$60.59/month; tax treatment undecided), not available or for sale.** Research for individual power users: mapped downstream claims, source-backed correction candidates, literal rechecks and reviewer handoff. [Try the fixed fictional workflow](https://verify.aiinfralab.dev/guides/pricing-recheck.html?utm_source=github#impact-review). Mappings and candidate values are pre-authored for the demo; no automatic document discovery, edits, monitoring, or publication. Unknown evidence remains unresolved. No actual customer use, contract or payment.

**Expert：個人の高度な利用を想定した月額約9,800円（参考換算約US$60.59/月、税の扱い未確定、未提供・未販売）**。紐付け済み影響先、原文根拠のある修正候補の再照合、担当者への確認結果の引継ぎを研究中。[固定架空デモ](https://verify.aiinfralab.dev/guides/pricing-recheck.html?utm_source=github#impact-review)。事前設定済みの紐付け・候補のみ。自動探索・監視・編集・公開なし、根拠不足は未確認のまま。契約・課金・実顧客実績なし。Teamとは別の研究案。

**Team:** proposed from ¥9,800/month (illustrative equivalent from about US$60.59/month; not for sale, tax treatment undecided). **Team：月額9,800円〜（参考換算約US$60.59〜、未販売・税の扱い未確定）**。

**Expert is the highest individual tier; Team is a separate organizational plan, not an Expert upgrade.** Team research: shared review workspace, role-based access, reviewer assignment and approvals, audit exports, and organization billing. Seats, allowances, pricing and availability are not finalized. [Discuss team needs](https://verify.aiinfralab.dev/pricing.html?utm_source=github#team-research) (optional email draft, no purchase or contract; please share no confidential documents).

**Expertは個人向け最上位、Teamは法人・チーム向けの別プラン。** 共有ワークスペース・権限管理・確認担当と承認・監査用出力・組織請求を検討中。席数・利用枠・最終料金・提供時期は未確定。[チーム利用を相談](https://verify.aiinfralab.dev/pricing.html?utm_source=github#team-research)（任意メール下書き、購入・契約なし、機密資料不要）。

Expert/Team USD illustrations use the [Bank of Japan quotation, 21 Dec 2026, 17:00 JST](https://www.boj.or.jp/en/statistics/market/forex/fxdaily/fxlist/fx261221.pdf), midpoint ¥161.74 per US$1 (historical reference; not live rates or USD prices). See [pricing](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans) for the dated reference used on the site. Expert・Teamは日銀2026年12月21日17:00 JST公表値の仲値161.74円/USDで参考換算したもので、固定USD価格・請求額ではありません。Proのみ独立固定価格です。

**What would make Pro worth paying for? / 月額で使うなら何が必要ですか？** [利用意向を伝える](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github#workflow-note) · [English feedback](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github#workflow-note). No automatic submission, confidential source text or payment.

**Recurring SEO, market research or client reports?** Try two revisions of the same public/fictional report using the [SEO example](docs/SEO_REPORT_QA.md) or [research report QA guide](docs/RESEARCH_REPORT_QA.md). Tell us which follow-up you repeat and whether saved cross-device history or an unresolved queue would make the proposed monthly plan worthwhile. [Optional beta feedback](https://github.com/norihisa5/ai-verify/issues/1). [Plan the next review in the optional 14-day diary](https://verify.aiinfralab.dev/trial.html?lang=en&utm_source=github) ([日本語](https://verify.aiinfralab.dev/trial.html?utm_source=github)): download a generic calendar event and import it yourself; no automatic reminder or submission. No purchase or commitment.

**SEO・市場調査・顧客向けレポートを繰り返し作る方へ：**同じ公開・架空資料の2版で試し、前回から繰り返す作業と、履歴・未確認項目の保存が月額利用の理由になるかを教えてください。購入・契約は不要です。

## Pricing-update handoff (Web137, 2026-12-21)

[Try the fictional pricing-update workflow](https://verify.aiinfralab.dev/guides/pricing-recheck.html?utm_source=github). Run the same four selected checks against two supplied fictional source versions: two previous PASS results become FAIL, one stays PASS, and one is UNKNOWN. Download a local TXT handoff containing only mismatches and unresolved claims, evidence from both versions when available, next action, and reviewer fields. This is a fixed fictional example, not automatic monitoring or a real customer result. No input upload, purchase, or automatic correction. Verification is limited to supplied source agreement. Provider tests: 473/473; not an independent evaluation.

[価格改定後の再照合と引継ぎ（架空デモ）](https://verify.aiinfralab.dev/guides/pricing-recheck.html?utm_source=github#ja)。不一致2件・未確認1件の根拠と対応候補を端末にTXT保存できます。自動監視・実顧客実績・課金ではありません。継続利用への価値を[任意で教える](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github#workflow-note)。


## Optional draft-value cross-check (Web117, 2026-12-21)

[Recurring report QA (free browser-local beta)](https://verify.aiinfralab.dev/review-set.html?utm_source=github) now offers an optional, independent check of manually selected quotes, numbers and dates against the draft using the same anchors as the source check. A source PASS does not establish that the selected value occurs at the intended draft field. Different or ambiguous draft anchors can return UNKNOWN; quotes check literal presence only. Reported calculation results are still manually entered, not matched to the draft. The fictional wrong-selection example illustrates source PASS and draft FAIL; corrected values can be rechecked in the same mode. No automatic extraction, semantic completeness, or overall approval; no new MCP/API, file schema or billing. Browser-local, public or fictional data only. Provider regression: 403/403; not independently assessed.

[下書きの指定値を追加照合（無料Web β）](https://verify.aiinfralab.dev/review-set.html?utm_source=github)。原文照合とは独立して、同じアンカーで手動指定した引用・数値・日付が下書きにあるか任意確認できます。原文PASSでも下書きFAILとなる架空例を用意。下書きのアンカーが異なる・曖昧な場合はUNKNOWNとなり得ます。引用は文字列の存在確認のみ、計算の報告値は手入力で下書きとは照合しません。自動抽出・意味の保証・全体承認なし。MCP/API・条件ファイル仕様・課金は変更なし。公開・架空資料のみ。自社テスト403/403で、追加機能の第三者評価は未実施です。

## Recurring report QA (Web116, 2026-12-21)

**SEO reporting QA example:** [Run the fictional month-by-month SEO report checks](docs/SEO_REPORT_QA.md). Check selected values and reporting dates against supplied source text, correct the mismatches, and recheck the revision. This is a provider-authored synthetic example, not a customer result or an assessment of SEO recommendations. / [架空SEOレポートの照合例](docs/SEO_REPORT_QA.md)。月別の数値・報告日を指定して照合し、修正後に再確認する手順です。実顧客実績・SEO施策の妥当性評価ではありません。

[Try the free browser-local repeatable review set](https://verify.aiinfralab.dev/review-set.html?utm_source=github). Check selected quotes, numbers and dates, exact required wording and an optional two-number calculation together; explicitly download and restore a conditions JSON file, then rerun and compare manually paired items on the same source and conditions. The file includes literal anchors and required wording, not the full source/draft or selected draft values. Results remain in browser memory; no input transmission or automatic save. Public or fictional data only. No automatic extraction, semantic completeness, overall approval, or new MCP tool. Provider regression: 393/393; fictional correction and new calculation mismatch reproduced in preview. This addition has not been independently assessed.

[繰り返しレポート検証（無料Web β）](https://verify.aiinfralab.dev/review-set.html?utm_source=github)。指定した引用・数値・日付、必須文言、任意の2値計算をまとめて確認し、条件JSONを明示的に保存・読込。同じ原文・条件・手動対応の項目を再検証し比較します。条件ファイルにはアンカー断片・必須文言が含まれ、原文全文・下書き全文・指定下書き値は含みません。ブラウザ内処理・自動保存なし、公開・架空のみ。自動抽出、意味・網羅性、総合承認、新しいMCPツールは対象外。追加機能の第三者評価・顧客導入実績は未確認です。

## Report number & arithmetic check (Web114, 2026-12-21)

[Try the free browser-local report checker](https://verify.aiinfralab.dev/report-arithmetic.html?utm_source=github). Select two draft numbers in the same unit and scale; independently check a reported total, difference, percentage change or share, optionally matching both operands to supplied source text with unique anchors. Source match and arithmetic are separate verdicts. No automatic extraction, source fetching, accounting assurance, semantic or truth checking, or new MCP tool. Public or fictional inputs only, browser-local. Provider regression: 375/375; fictional browser correction/recheck confirmed. This addition has not been independently assessed.

[AIレポートの数値・計算検証（無料Web β）](https://verify.aiinfralab.dev/report-arithmetic.html?utm_source=github)。同一単位・スケールの2つの指定値から合計・差・増減率・構成比を検算し、任意で原文照合。原文一致と計算整合を別々に判定します。公開・架空資料のみ、ブラウザ内処理。自動抽出・単位換算・真偽・意味・会計監査・新しいMCPツールは対象外。追加機能の第三者評価・顧客導入実績は未確認です。

## Independent functional assessment / 独立機能評価

Independent functional assessment by BeyondGlobal / 0XCON (20 December 2026; AI VERIFY engine v0.4.6-beta). In one fictional browser workflow, all eight finalized selected-field outcomes matched the expected outcomes, with zero false PASS and zero false FAIL in that limited set. An ambiguous date remained UNKNOWN. This was a limited functional evaluation, not a security audit, certification, comprehensive accuracy assessment, or evidence of production readiness or time savings.

BeyondGlobal / 0XCONによる独立機能評価（2026年12月20日、AI VERIFYエンジンv0.4.6-beta）。架空資料を用いた1つのブラウザ内の作業で、確定した選択項目の判定8件すべてが期待結果と一致し、この限定範囲の誤PASS・誤FAILは各0件でした。曖昧な日付はUNKNOWNのままでした。限定的な機能評価であり、セキュリティ監査・認証・包括的な精度評価・本番利用の準備状況や時短効果の証明ではありません。

## Start here — browser, agents and recurring checks (Web111)

**Web111 (2026-12-20):** [Choose the MCP tool by input](https://verify.aiinfralab.dev/connect.html?utm_source=github#tool-choice). `verify_draft_quotes` scans explicit outer double-quoted spans in a supplied draft against supplied source text (maximum 12); it does not inspect unquoted numbers or dates. `verify_source_text` checks 1–12 explicitly selected fields, including complete numeric fields or dates with both required anchors. Missing required fields are invalid input; supported, well-formed but ambiguous checks may return UNKNOWN. No call without source text and permission; do not check the same item twice or send secrets. Use a selected-field call if all intended items, including quotes, are explicitly selected. Existing tool names, input schemas, annotations and engine are unchanged. Provider regression: 319/319; autonomous tool choice by external agents has not been independently verified.

日本語：原文と引用符付きの下書きから引用候補を自動抽出する場合は `verify_draft_quotes`、明示した引用・数値・日付を1〜12件照合する場合は `verify_source_text`（数値・日付には前後のアンカー必須）を使用します。原文や利用許可がなければ呼び出さず、同じ項目の二重照合や秘密情報の送信は避けます。既存のツール名・入力仕様・注釈・エンジンは変更なし。独立したエージェントの自動選択の正しさは未確認です。

**Listing update:** [Glama](https://glama.ai/mcp/connectors/io.github.norihisa5/ai-verify) was confirmed as a public connector listing on December 20. Listing is not certification or external usage. / Glamaの公開掲載を確認しました。安全性認証・利用実績の証明ではありません。

**Web110 (2026-12-20):** [Compare two result records](https://verify.aiinfralab.dev/revision-compare.html?utm_source=github), then optionally open the existing English/Japanese workflow feedback note in a separate tab. Fixed choices include internal document-handling restrictions, unsupported formats/check types, and the need for independent review. The link carries no comparison data. All responses are optional; no automatic submission, new tracking, payment or offer of independent assessment. Provider automated regression: 308/308.

日本語：比較完了後、利用頻度・課題・仮料金への意向を任意で記録できます。社内資料の取扱い制約、未対応形式・項目、独立評価の必要性を選択可能。比較結果を送信せず、任意の共有のみです。提供・契約・課金を約束するものではありません。

**Web109 (2026-12-20):** [Next-review checklist](https://verify.aiinfralab.dev/revision-compare.html?utm_source=github). After manually confirming same-item pairing, generate an optional local Markdown checklist: previously PASS items now FAIL or UNKNOWN first, then remaining unresolved items with fixed suggestions. No raw text, checked values, IDs, hashes or recorded timestamps. Unsigned records only; not a new verification, audit or release decision. Provider regression: 305/305.

日本語：旧PASSがFAIL・UNKNOWNに変化した項目を優先する端末内チェックリストを作成できます。原文・署名・自動承認なし。

**Web108 (2026-12-20):** [Fictional investment research review practice](https://verify.aiinfralab.dev/guides/research-review.html?utm_source=github). Practice checking, correcting and rechecking selected quotes, numeric fields and dates; unresolved items remain UNKNOWN. Provider-authored fictional example, not investment advice, independent evaluation or evidence of customer use.

**Web107 (2026-12-20):** [Optional workflow feedback](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github) / [日本語](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github). Review and copy the local fixed-field note, or explicitly open an optional email draft addressed to the business contact. The site does not send the email; review before manually sending. Do not include confidential source material. No new tracking or billing; anonymous count-only reporting remains separate.

**Web105 (2026-12-20):** [Review changes after a correction](https://verify.aiinfralab.dev/revision-compare.html?utm_source=github). Load the fictional pair, confirm the same intended items and compare. Previously PASS items that become FAIL or UNKNOWN are highlighted separately from remaining unresolved items; a repaired item does not imply the revision is clean. This is a browser-local comparison of unsigned records, not a new verification, whole-document verdict or release authorization. Status-only JSON v1 and pairing requirements remain unchanged. Provider regression: 296/296.

日本語：修正前PASSからFAIL・UNKNOWNへ変化した項目を強調し、未解決項目を明示します。架空例で修正と別項目の悪化を確認できます。新規照合・文書全体の承認ではありません。

**Web104 (2026-12-20):** [Run and save the fixed fictional test results](https://verify.aiinfralab.dev/guides/public-fixtures.html?utm_source=github). Download an unsigned machine-readable self-run record after executing the 24 provider-authored cases locally. It includes target and actual outcomes, reason codes, dataset/engine versions and hashes. The two known target differences remain visible (22/24 target agreement, 2 differences, 0 execution errors in provider QA). No source text, verification IDs, timestamps, personal identifiers, new telemetry or automatic submission. Not an independent evaluation, security certification or production readiness claim. Provider regression: 293/293.

日本語：固定24件の結果を端末内でJSON保存できます。目標・実測・理由・版・ハッシュを含み、既知の2差分も隠しません。署名なしの自己実行記録であり独立評価・認証ではありません。

**Web103 (2026-12-20):** [Optional workflow feedback](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github) / [日本語](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github). The local-only optional note now includes expected work frequency and whether the then-proposed Pro plan at ¥1,980/month would be worthwhile (historical wording; see current pricing above), including conditions, no interest and unsure. At Web103, review and copy only; since Web107 an optional email draft is also available for manual review and sending. No automatic send, storage, new tracking, order, contract or charge. Anonymous count-only reporting remains separate. Provider regression: 291/291. No paid plan is available.

日本語：任意の利用メモに今後の実務利用頻度と仮料金への意向を追加。Web103時点はコピーのみ、Web107以降は任意のメール下書きも作成可能。自動送信・記録・課金なし。未提供の料金案への参考意向です。

**Web102 (2026-12-20):** Earlier numeric/date anchor guidance explains the unique before-marker and unique after-marker within 100 characters, and narrowing ambiguous markers without changing the source or splitting the complete field. Conservative UNKNOWN behavior and tool contracts remain unchanged. Provider regression: 290/290.

**Web101 (2026-12-20):** [Try all three outcomes](https://verify.aiinfralab.dev/en/?utm_source=github#try) / [日本語](https://verify.aiinfralab.dev/?utm_source=github#try). After checking a public or fictional passage, open “Share only test outcomes (optional)” to preview and copy a minimal summary with selected counts, check types, reason codes and engine version. No source text, values, excerpts, source hash, verification ID or timestamp; nothing is submitted automatically. Existing detailed records remain available separately. Editing clears the current summary until a fresh check. Provider regression: 289/289; provider browser QA tested both languages and production English. Not evidence of independent usage.

日本語：照合後の任意の簡易共有で判定・件数・種類・理由・エンジン版のみをコピーできます。原文・ハッシュ・ID・時刻なし、自動送信なし。

**Web100 (2026-12-20):** [Optional 14-day trial diary](https://verify.aiinfralab.dev/trial.html?lang=en&utm_source=github) / [日本語](https://verify.aiinfralab.dev/trial.html?utm_source=github). Download the existing v1 diary JSON locally and restore it explicitly next time (8 KiB max, validation before replacement). Compare measured time for the same review scope, including preparation, checking, correction and recheck. Practice and actual work stay separate; timing differences are not proof of productivity or adoption. No diary submission, automatic persistence, tracking additions, billing or engine/MCP changes. Provider regression: 285/285; provider browser QA confirmed local download and restore, and production restore.

日本語：14日間の任意試用記録を端末内で保存・復元し、同じ確認対象で準備から再照合までの実測時間を比較できます。送信・課金はありません。

**Web99 (2026-12-20):** [Discuss a recurring paid pilot](https://verify.aiinfralab.dev/pricing.html?utm_source=github#pilot). The optional inquiry asks for workflow, frequency, current method and whether the then-proposed Pro at ¥1,980/month would be worthwhile (historical wording; see current pricing above) (yes, conditional, no or unsure). Not a purchase, contract or charge; no confidential source text. Provider regression: 281/281 passed. No new engine, billing or tracking changes.

**Web98:** [One AI INFRA LAB / VERIFY service](https://verify.aiinfralab.dev/pricing.html?utm_source=github#one-service) from AI INFRA LAB. Future rechecking and arithmetic verification are feature candidates within a common plan and allowance, not separate subscriptions. Neither planned features nor paid subscriptions are available to purchase.

日本語：AI INFRA LAB / VERIFYはひとつのサービス。再照合・計算検証等は追加機能候補です。当時の月額1,980円の仮案への反応は任意で（現在の料金は冒頭参照）、購入・契約・請求ではありません。

[Try free, no signup](https://verify.aiinfralab.dev/en/?utm_source=github#try) · [日本語](https://verify.aiinfralab.dev/?utm_source=github#try) · [Client setup](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads) · [Latest changes](https://verify.aiinfralab.dev/connect.html?utm_source=github#updates) · [Planned paid pilot](https://verify.aiinfralab.dev/pricing.html?utm_source=github#pilot).

AI INFRA LAB / VERIFY compares selected quotes, complete numeric fields (including units), and dates against source text you already have. A number anywhere in a source is not enough: select the intended field with its surrounding anchors. This is useful when a current month's report accidentally repeats another month's figure. Compare, correct the draft, and recheck separately. [Fictional monthly CSV example](https://verify.aiinfralab.dev/guides/csv-monthly-check.html?utm_source=github) · [Manual GitHub Actions gate, provider-tested](https://verify.aiinfralab.dev/guides/ci-gate.html?utm_source=github#github-action). No source fetching, truth or whole-answer guarantees. The browser processes inputs locally; remote MCP processes public/fictional inputs on the server.

**Web97 (2026-12-20):** recurring public-source workflow and [paid-pilot interest inquiry](https://verify.aiinfralab.dev/pricing.html?utm_source=github#pilot). Historical proposal: Pro ¥1,980/month, Team ¥9,800/month from; see current pricing above. Availability and final terms were undecided. Inquiry is neither a purchase, contract nor charge. 280/280 provider automated tests passed. No confirmed paid customers or independent real-work adoption claimed.

**Web96:** [Optional usage measurement](https://verify.aiinfralab.dev/en/?utm_source=github#browser-usage) / [日本語](https://verify.aiinfralab.dev/?utm_source=github#browser-usage), off by default. Consenting browsers send only a random ID, broad channel and visit/check completion; hashed daily counts, withdrawal/delete controls, lazy 35-UTC-date retention and QA separation. No input or verification result is transmitted. Production provider QA: no measurement row before consent, 1 QA browser with 2 checks after consent, no measurement rows after withdrawal. These are not user counts or external adoption. [Privacy](docs/PRIVACY.md).

**Web94–95:** addressed stale UI states and scrolling after an independent fictional-sample feedback report. The revised input is unchecked until a new result; the prior verdict is reference only. Provider production QA completed eight consecutive English edit-and-recheck runs; not proof for every browser or external real-work adoption. **Web93:** aligned the agent and Markdown/discovery documentation with Web92 PDF import. Engine and remote tool contracts unchanged.

日本語：対象期間や項目の取り違えも、原文の前後・単位を指定して確認できます。継続業務の無料試用と、有料パイロットの利用意向を募集しています（請求・購入・契約なし）。

## Remote MCP server — quick setup

AI INFRA LAB / VERIFY is a hosted Model Context Protocol (MCP) server. No local build or API key is required for its free public beta. This repository is its public documentation and examples, not the private engine source.

- **MCP endpoint:** `https://ai-verify-web-beta.pointypivot1024.chatgpt.site/api/mcp`
- **Transport:** Streamable HTTP; authentication: none.
- **Read-only tools:** `verify_source_text`, `verify_draft_quotes`.
- **Install/connect:** Add the endpoint in your MCP-compatible client as a remote HTTP server. For Claude Code: `claude mcp add --transport http ai-verify https://ai-verify-web-beta.pointypivot1024.chatgpt.site/api/mcp`, then `claude mcp list`.
- **Test:** Call `verify_source_text` with `{"public_or_synthetic":true,"text":"The fictional plan costs 3000 yen.","checks":[{"type":"quote","expected":"The fictional plan costs 3000 yen."}]}`. Expect PASS. Changing only the expected quote to 30000 yen gives FAIL. Our hosted beta QA on 2026-12-20 returned 1 PASS and 1 FAIL for these two selected variants (engine 0.4.6-beta).
- **Full setup and protocol examples:** [MCP quickstart](docs/MCP_BETA.md) · [client setup](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads) · [official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.norihisa5%2Fai-verify).

Use public or fictional input only. The remote server processes submitted text; selected-field agreement is not source authenticity, truth or whole-document verification. No third-party adoption is claimed.


**Web92 — PDF page import and FAQ sync (2026-12-20).** [Import a public PDF or text file](https://verify.aiinfralab.dev/en/?utm_source=github#source-file-panel) · [日本語](https://verify.aiinfralab.dev/?utm_source=github#source-file-panel). Import one selected text-bearing page of a public or fictional PDF (8 MiB max) in the browser, review extracted text, then explicitly apply it to the source field. UTF-8 TXT/MD/CSV/TSV are also supported. No OCR, scanned-only or encrypted PDF support, automatic URL fetching, or MCP/API file ingestion. Use the separate [URL preparation prompt](https://verify.aiinfralab.dev/en/?utm_source=github#url-guide) with your browsing-enabled AI and review its retrieved source. Provider QA: 267 automated tests passed; Chrome extracted a fictional Japanese PDF in preview and production, verified the selected quote in preview (PASS), and rejected an empty PDF without overwriting the source. Not external adoption. No engine, billing, or remote tool changes. 日本語FAQ・英語FAQ・導入ガイドを実際の機能に合わせて更新しました。

**Web91 — long draft quotation selection (2026-12-20).** [Browser demo](https://verify.aiinfralab.dev/en/?utm_source=github#draft-quotes) · [日本語](https://verify.aiinfralab.dev/?utm_source=github#draft-quotes). Preview up to 200 explicit quotations, suggest up to 12 with digits or currency signs first, and review the remaining unchecked candidates. A provider-operated browser test with 15 fictional candidates checked 12 and left 3 unchecked. A possible quotation-mark, ligature or soft-hyphen difference is an advisory on a returned source candidate; FAIL remains FAIL. The engine and remote MCP limits are unchanged. Not evidence of an external user or PDF ingestion.

**GitHub Actions — reusable selected-source gate (experimental, 2026-12-20).** Add this step *after* checkout and Node.js 22+ setup in a manually triggered workflow on a trusted branch, after reviewing both the action and your request JSON. Pin the reviewed commit:

```yaml
- uses: norihisa5/ai-verify@49168cee9cced3baa066a06f0fafb6a0231af0b1
  with:
    request-file: verification/request.json
    required-count: "1"
    public-only: "true"
```

Save this fictional example as `verification/request.json` to start:

```json
{"public_or_synthetic":true,"text":"Fictional release: 18 orders.","checks":[{"type":"quote","expected":"Fictional release: 18 orders."}]}
```

[Review the action source](https://github.com/norihisa5/ai-verify/blob/49168cee9cced3baa066a06f0fafb6a0231af0b1/action.yml). It sends only the explicitly chosen public/fictional JSON to the hosted beta, compares the selected checks and returns exit 0 for PASS, 1 for FAIL, 2 for UNKNOWN, 3 for unchecked scope, 4 for errors. Do not use for secrets, personal/private material, untrusted PRs or as automatic publication approval. Sixteen provider-local tests passed. [GitHub-hosted run](https://github.com/norihisa5/ai-verify/actions/runs/50585991754) (2026-12-20 JST, 13 seconds) also completed: initial 2 PASS + 1 FAIL (exit 1); after changing only the expected number, 3 PASS (exit 0). [Manual synthetic workflow](https://github.com/norihisa5/ai-verify/blob/279400f8e04b8a00c0188664fe3cc895dc9f103d/.github/workflows/public-action-smoke.yml) uses a pinned action, read-only permissions, no secrets and a standard runner. These are provider QA results; third-party adoption remains unverified. No engine source, new tracking or billing. [Optional beta feedback](https://github.com/norihisa5/ai-verify/issues/1). 日本語：公開・架空原文の指定項目を手動実行する試験的なGitHub Actionを公開しました。ローカル16試験に加え、GitHub標準ランナー実機で数値の不一致（終了1）→修正→全3項目一致（終了0）を確認しました。運営による架空例の検証であり、第三者導入や原文の真偽の証明ではありません。

**RAG citation binding — tested two-source fixture (2026-12-20).** Resolve each citation ID to the specific retrieved source/chunk before calling `verify_source_text`. A quote found in another source does not validate attribution. This is a caller-side pattern, not an installed or tested R2R adapter.

Fictional request A:

```json
{"public_or_synthetic":true,"text":"Release A\nRetry window: 30 seconds.\n","checks":[{"type":"quote","expected":"Retry window: 60 seconds."},{"type":"number","before":"Retry window:","after":".","expected":"60 seconds"}]}
```

Fictional request B:

```json
{"public_or_synthetic":true,"text":"Release B\nRetry window: 60 seconds.\n","checks":[{"type":"quote","expected":"Retry window: 60 seconds."},{"type":"number","before":"Retry window:","after":".","expected":"60 seconds"}]}
```

Observed hosted Web beta v0.4.6-beta: A FAIL/FAIL, B PASS/PASS; a separate 30-second quote check against A passed. Provider-run synthetic tests, not external usage. Keep caller-owned source ID, revision/content hash, quote and verified location together (B starts at Unicode code-point offset 10, exclusive end 35). Missing source: UNKNOWN at the caller; do not substitute another source. Repeated matches need span disambiguation. Check literal fields only, not entailment, source authenticity, freshness or correct ID mapping. Public/fictional inputs only. [Try in the browser](https://verify.aiinfralab.dev/en/?utm_source=github#try).

日本語：引用元を固定して別々に照合する架空例。引用元の取得・IDの対応確認・表示位置の管理は呼出側で実施。外部RAG連携済みではありません。

**Web89 — [Public-source CI quickstart ZIP / 公開原文CI導入キット](https://verify.aiinfralab.dev/guides/ci-gate.html?utm_source=github#quickstart).** Two fictional before/after requests, an explicit public-only reusable Node.js CLI, and a manual GitHub Actions template. Verified against the provider-local Worker in a fresh test repository: initial exit 1; revised exit 0. No secrets, automatic publication or billing. The ZIP template itself has not been run on a GitHub-hosted runner; the separate pinned composite Action above has passed provider-hosted GitHub QA. Third-party adoption remains unverified.

**Web88 — [Try a release-note check directly](https://verify.aiinfralab.dev/en/?example=release-note&utm_source=github#try) / [日本語](https://verify.aiinfralab.dev/?example=release-note&utm_source=github#try).** No signup or MCP setup. Run the prefilled fictional example to see two mismatches and one unverified date, then try a public source from your own next release. Feedback is optional. Selected-field matching only; no new tracking, production billing or remote-tool change.


**Web87 — [Public regression fixtures v1.0.0 / 公開テストセット](https://verify.aiinfralab.dev/guides/public-fixtures.html?utm_source=github).** 24 provider-authored fictional target checks (6 quotes, 10 numeric fields, 8 dates), browser-local replay and downloadable JSON for manual MCP replay. Observed 22/24 target agreement; two sign/unit cases are UNKNOWN instead of target FAIL. No independent accuracy, customer data, automatic CI, or tool contract change.


**Web86 — [CSV monthly report check / CSV月次報告の照合](https://verify.aiinfralab.dev/guides/csv-monthly-check.html?utm_source=github).** Try a fixed fictional CSV with an incorrect month-specific number, revise the expected value, and recheck against the same source. Download the initial and revised requests for manual replay. Literal anchored comparison only; not a spreadsheet parser, formula engine, automated CI integration, or whole-report guarantee. Public MCP tools are unchanged.


**Web85 — [Source preparation links](https://verify.aiinfralab.dev/en/?utm_source=github#url-guide) / [日本語](https://verify.aiinfralab.dev/?utm_source=github#url-guide) (2026-12-20):** Direct links open the optional public-URL prompt and [text/CSV/TSV reader](https://verify.aiinfralab.dev/en/?utm_source=github#source-file-panel). See the [release history](https://verify.aiinfralab.dev/connect.html?utm_source=github#updates). The browser does not fetch URLs itself. No change to the two remote MCP tools or billing.

**Web84 — Easier source preparation:** Optionally include the original AI answer or draft (up to 20,000 characters) in a prompt for a browsing-enabled AI in a separate conversation. Import public or fictional UTF-8 TXT/MD/CSV/TSV as literal text, preserving delimiters; no table interpretation or formula execution. Review retrieved text and original claims before checking. At Web84, AI INFRA LAB / VERIFY did not fetch URLs or parse PDFs; browser inputs were not sent or saved. See Web92 for local PDF import.

**Web83 — [Optional 14-day trial notes](https://verify.aiinfralab.dev/trial.html?lang=en&utm_source=github) / [日本語](https://verify.aiinfralab.dev/trial.html?utm_source=github):** Record preparation/checking time and friction on day 0, around days 3–7 and around day 14. Distinguish real work from practice and no use. Local manual records and optional sharing only, no automatic submission or customer adoption claim.

## Hosted MCP server — setup / 接続手順

AI INFRA LAB / VERIFY is a remote Model Context Protocol (MCP) server for read-only deterministic checks of selected quotes, full numeric fields and dates against supplied public source text. The server is already hosted; this repository contains documentation and examples, not the private server implementation. No local server build is needed.

- **Endpoint:** `https://ai-verify-web-beta.pointypivot1024.chatgpt.site/api/mcp`
- **Transport:** Streamable HTTP (remote, not stdio).
- **Authentication:** none for the public beta; no AI INFRA LAB / VERIFY API key or payment signup.
- **Tools:** `verify_source_text` and `verify_draft_quotes`.
- **Setup:** [client instructions](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads) · [MCP protocol examples](docs/MCP_BETA.md) · [public privacy notice](https://verify.aiinfralab.dev/plugin-privacy.html).
- **Registry:** [official MCP Registry entry](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.norihisa5%2Fai-verify).

Add the endpoint as a remote HTTP MCP server in a compatible client, connect, and inspect the discovered tools. For Claude Code (review under your usual approvals):

```sh
claude mcp add --transport http ai-verify https://ai-verify-web-beta.pointypivot1024.chatgpt.site/api/mcp
claude mcp list
```

Call `verify_source_text` with these fictional tool arguments:

```json
{
  "public_or_synthetic": true,
  "text": "The fictional plan costs 3000 yen.",
  "checks": [{"type":"quote","expected":"The fictional plan costs 3000 yen."}]
}
```

Expected: PASS for the selected quote. Change 3000 to 30000 in the expected quotation to exercise FAIL. Inspect actual tool output; setup instructions and listings alone do not prove client integration or customer adoption. Public/fictional inputs only; remote calls send them to the server. No URL retrieval, truth, meaning, attribution or source-authenticity guarantee; UNKNOWN is unverified. No production SLA or billing.

[Browser-local free beta](https://verify.aiinfralab.dev/en/?utm_source=github#try) · [Public-source workflow](https://verify.aiinfralab.dev/guides/public-source-pilot.html?utm_source=github) · [Optional 14-day trial notes](https://verify.aiinfralab.dev/trial.html?lang=en&utm_source=github) (no automatic submission).

日本語：AI INFRA LAB / VERIFYは公開原文と指定した引用・数値・日付を照合するホスト型MCPサーバーです。対応クライアントに上記URLをリモートHTTPとして登録します。実装本体は非公開、文書リポジトリから自前で起動する必要はありません。公開資料・架空例のみ。真偽や意味は保証しません。

---


**Web75 — [Public-source review trial](https://verify.aiinfralab.dev/guides/public-source-pilot.html?utm_source=github):** Engine 0.4.5-beta adds bounded complete abbreviated English dates and four exact multiword units (no conversion; cross-format abbreviated dates remain UNKNOWN). Try a provider-authored public NASA excerpt: revise one wrong distance and keep an unsupported date UNKNOWN. No customer adoption or truth guarantee.

**Web74 — [Optional workflow feedback note](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&via=github&utm_source=github):** After trying one public-source task, describe the use case, friction, comparison with your normal process, and potential reuse. The optional note is assembled locally, can be copied after review, and is not submitted automatically. The existing anonymous category-only report stays separate.

**Web73/72 — [Browser-first CI guide and fictional two-gate cases](https://verify.aiinfralab.dev/guides/ci-gate.html?utm_source=github):** No-install starting point for three source-check outcomes plus five illustrative evidence/action-policy cases. Policy outcomes are mock values, not external integration or action authorization. No actions are executed.

**Web71 — [Proposed hosted credit calculation](https://verify.aiinfralab.dev/pricing.html?utm_source=github):** Reserve selected items; the illustrative proposal consumes PASS and FAIL, releases UNKNOWN, and considers a hard cap instead of automatic overages. Current free beta unchanged. No purchases, production metering or billing.

**Web70 — [Selected-field CI gate example](https://verify.aiinfralab.dev/guides/ci-gate.html?utm_source=github):** Download a Node.js example with five exit codes: PASS 0, FAIL 1, UNKNOWN 2, missing required scope 3, error 4. Offline simulation, or explicit calls to public MCP with fixed fictional input; no credentials. Tested against the provider-local Worker; no production CI integration or whole-answer guarantee. 固定架空例で開発工程の判定ゲートを試せます。

**Web69 — [Try PASS, FAIL and UNKNOWN together](https://verify.aiinfralab.dev/en/?example=outcomes&utm_source=github#try):** Run three selected checks on one fictional report, then try your own public source, connect MCP, or report usage voluntarily. Browser-local, explicit execution; no new telemetry. [Planned pricing and interest](https://verify.aiinfralab.dev/pricing.html?utm_source=github): Free beta unchanged; Pro/Team/API tiers are proposals only. No purchases or billing.

**Web68 — [Export a status-only revision summary](https://verify.aiinfralab.dev/revision-compare.html?utm_source=github):** Download a summary of manually paired results without source, values, excerpts, source fingerprint, IDs or timestamps; unsigned, not new verification.

**Web66 — [Compare verification revisions](https://verify.aiinfralab.dev/revision-compare.html?utm_source=github):** Compare two separate, unsigned AI INFRA LAB / VERIFY result JSON records with the same normalized source fingerprint and engine version. Confirm the same intended item order manually. See newly passing, no longer passing, changed and unresolved selected items. Browser-local comparison only; no new verification, authenticity or truth guarantee, no input upload or new MCP tool. 修正前後の記録を比較できます。同じ対象・順番は手動確認が必要です。

**Web65 — [12 agent tool-choice and abstention probes](https://verify.aiinfralab.dev/guides/agent-choice-eval.html?utm_source=github):** Copy fictional tasks into a permitted connected AI without naming a tool; inspect actual calls, item statuses and unchecked scope. The eight prescribed calls passed provider-local Worker tests; four no-call boundary scenarios are authored expectations, not model results. Download the [structured cases](https://verify.aiinfralab.dev/guides/agent-choice-eval.json). AIの照合呼出・見送りを12の架空課題で確認するガイドです。実際のモデルの自動呼出率は未測定。

**Web64 — [Check required warning wording](https://verify.aiinfralab.dev/required-text.html?utm_source=github):** A separate browser-local helper compares 1–12 human-selected exact warnings against a supplied source and draft. It distinguishes literal presence, missing in the draft and missing in the source. Edit and run again. No guarantee of context, completeness, paraphrase or truth; no new MCP tool or input transmission. 原文から選んだ重要な注意文が下書きにそのまま存在するかを確認します。意味・網羅性は保証しません。

**Web63 — Identify ambiguous numeric/date anchors:** The browser now shows up to four candidate positions from normalized source text when a selected field has a missing or repeated anchor. Candidates remain unverified; narrow the source boundary and run a separate check. [Guide](https://verify.aiinfralab.dev/connect.html?utm_source=github#anchor-diagnostics). 数値・日付の前後指定が曖昧な場合、候補位置をブラウザ内で表示し、手動で絞り込んで再照合します。候補は未照合です。

**Directory update:** [mcpHQ](https://mcphq.org/) accepted AI VERIFY ([catalog entry](https://github.com/mcpHQ/awesome-mcp-servers/blob/main/catalog/ai-agents-and-memory.md)). Listing is not certification, installation or evidence of production use.

**Web62 — Recheck revised numeric and date values:** In the monthly example below, revise the April value to 18 orders and run again. The browser displays the previous FAIL, revised value marked unchecked until a new run, and the new PASS with a separate verification ID. Reference comparison requires identical supplied source, item order and anchors; changing the source or check structure clears it. No persistent history or new transmission. 数値・日付の修正前後の判定を表示します。原文・対象指定が同じ場合のみ。実際の成果物の修正や真偽を保証しません。

**Web61: Try the wrong-month example:** [English](https://verify.aiinfralab.dev/en/?example=monthly&utm_source=github#try) · [日本語](https://verify.aiinfralab.dev/?example=monthly&utm_source=github#try). Opens a prepared fictional report; run the check to see April fail (81 vs 18) and May pass (81 vs 81). No signup, verification-input transmission or automatic verification. 月別の数値取り違えをすぐ体験できます。リンクは架空例を入力するだけで、照合は明示操作です。

**Check quotes, numbers and dates before delivering AI work.**

**New: reproducible monthly-field check (Web60) / 月別数値の照合例.** Try this fictional source in the [browser](https://verify.aiinfralab.dev/en/?utm_source=github#try) or send the JSON below as the arguments of `verify_source_text` after connecting ([MCP quickstart](https://verify.aiinfralab.dev/connect.html?utm_source=github#curl-quickstart)). No signup for the browser; remote MCP sends the public/fictional input to the server.

```json
{
  "public_or_synthetic": true,
  "text": "April: 18 orders.\nMay: 81 orders.",
  "checks": [
    {"type":"number","expected":"18 orders","before":"May:","after":"."},
    {"type":"number","expected":"81 orders","before":"May:","after":"."},
    {"type":"number","expected":"81","before":"May:","after":"orders."}
  ]
}
```

Provider-side hosted test (2026-12-19, engine 0.4.4-beta): FAIL / PASS / UNKNOWN. Both complete-field checks point to `May: 81 orders.`; the third splits off the unit. Adding another `May: 18 orders.` makes the original May boundary ambiguous and returns UNKNOWN. Check the actual `checks` array and evidence; the overall result is not a whole-report verdict. These are fictional test results, not customer usage.

Web60: after completing a browser check, explicitly choose the MCP replay option to preview/copy the same request JSON; review it and save it as `request.json` before running the documented curl command. No automatic sending. Public/fictional only.

架空資料で4月18件・5月81件を照合。5月18件はFAIL、5月81件はPASS、単位を外した数値はUNKNOWN。月の前後指定が重複すればUNKNOWNです。原文を変えず下書きを直して再照合してください。Web60ではブラウザの結果から同じMCP依頼JSONを明示的にコピーできます。真偽や意味は保証しません。

**AI INFRA LAB · Project 001 | CEO: Sakamoto Norihisa.**

**Business inquiries / お問い合わせ:** [contact@aiinfralab.dev](mailto:contact@aiinfralab.dev). Please do not send confidential material, source text, or credentials.

We build tools for trustworthy AI workflows, starting with deterministic checks against supplied source text.

**Official website / 公式サイト:** [English](https://verify.aiinfralab.dev/en/?utm_source=github#try) · [日本語](https://verify.aiinfralab.dev/?utm_source=github#try). The existing site and MCP endpoint remain available; use the current connection guide for MCP. 既存の接続先は変更していません。

**Web49 — input-format recovery:** The browser form identifies invalid check item numbers and leaves the batch unchecked. Lower bounds, approximations and ranges (e.g. `44,900+`) are not supported numeric fields. Keep the complete expression as a quotation for literal agreement only, or review manually. The engine and public MCP contract are unchanged.

**Web49更新：** 非対応の数値表記を含む入力の問題項目番号を表示し、未照合を明示。下限・近似・範囲は記号を削らず、引用として文字列を照合するか手動で確認してください。意味・大小関係は保証しません。

[Try one real task and share feedback / 実務1件のβ募集](https://github.com/norihisa5/ai-verify/issues/1)

For AI-written articles, reports and release notes, use AI INFRA LAB / VERIFY as a small source-check step immediately before publishing or delivering each revision. Compare up to 12 selected quotations or complete anchored numeric/date fields against supplied public or fictional source text. Review mismatches and unknowns, revise the draft rather than the source, and run a separate check.

**[Try in your browser](https://verify.aiinfralab.dev/en/?utm_source=github#try)** · [日本語](https://verify.aiinfralab.dev/?utm_source=github#try) · [When should an AI call it?](https://verify.aiinfralab.dev/agents.html?utm_source=github#when-to-call)

**公開・提出前の原文照合。** AIが作った記事・レポート・リリースノートの指定引用・数値・日付を、取得済みの公開原文と照合。不一致・未確認は文脈を見て成果物を修正し、別の照合で再確認します。

Free public beta. No signup or AI connection for the browser check; verification inputs are processed in the page. Use public or fictional text only. Remote MCP tools process inputs on a server. Literal matching normalizes whitespace and Unicode NFC; it does not verify truth, meaning, attribution or source authenticity. No automatic URL fetching; the browser supports local import of one text-bearing PDF page, while remote MCP requires supplied source text. Connecting a tool does not automatically check every answer.

[Check, correct and recheck a quotation](https://verify.aiinfralab.dev/guides/check-ai-quotes.html?utm_source=github) · [Try a release-note review](https://verify.aiinfralab.dev/guides/release-note-check.html?utm_source=github) · [Optional AI setup](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads)

This public repository contains documentation and fictional examples. The verification engine is private; this is not an open-source engine release. Real-work savings and repeat use remain unverified.

**Community beta / コミュニティでのβ募集:** [AI VERIFY on AI Lounge](https://ai.lounge.ai/@aiinfralab/ai-verify) · [Try one task and volunteer feedback](https://ai.lounge.ai/beta?tab=submit#b-a82ae9b8-4d0f-49ef-9dce-ffb4db58cb21). Try one public-source or fictional workflow; no confidential material. Participation is voluntary and listing does not demonstrate actual usage. 無料βの実務フィードバック募集を公開しました。掲載・募集通知は実利用の証拠ではありません。

## Choose your AI

| AI client | Available setup |
|---|---|
| ChatGPT | [Manual beta plugin ZIP and steps](https://verify.aiinfralab.dev/plugin.html?utm_source=github) |
| Claude / Claude Desktop | [Remote-connector URL and setup ZIP](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads) |
| Claude Code | [Project settings entry and setup ZIP](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads) |
| GitHub Copilot CLI | [CLI settings entry and setup ZIP](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads) |
| Gemini CLI | [Streamable HTTP settings entry and setup ZIP](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads) |

The guides and downloads are published. ZIP import and chat-driven calls remain unverified; an available guide is not a tested integration. The limited Claude Code connection status and independent listing status are described below. Follow the client-specific steps, preserve existing settings, and check actual tool output. This describes Gemini CLI, not the consumer Gemini chat app. Copilot CLI settings are separate from VS Code settings.

Public MCP endpoint: `https://ai-verify-web-beta.pointypivot1024.chatgpt.site/api/mcp`. Tools: `verify_source_text` and `verify_draft_quotes`. See [connection details and examples](docs/MCP_BETA.md) and [processing/privacy](docs/PRIVACY.md).

## What a result means

| Result | Meaning |
|---|---|
| PASS | The specified quote or selected field matches the supplied text under the supported rules. |
| FAIL | The quote is absent, or the selected supported value differs. |
| UNKNOWN | The field is ambiguous, unsupported, or cannot be checked with the supplied boundaries. |

PASS does not establish that the information is true, that a source is authentic, or that a quote supports an answer's meaning. UNKNOWN must not be treated as verified. The JSON `status` uses lowercase values: `pass`, `fail`, or `unknown`.

## Try one task

1. Open the [browser demo](https://verify.aiinfralab.dev/en/?utm_source=github). No sign-in or card is required.
2. Try the matching, mismatching, and unknown examples.
3. Choose the option to start with your own text, then paste a short excerpt from a public article, price page or announcement you use. A URL alone is not fetched.
4. Add a quote, number including its unit/currency, or a complete date. Numbers and dates require the literal text immediately before and after the target.
5. Compare the result with the original. Include input preparation and rechecking when judging whether it saves time.

For the fictional source `Revenue: 500万円。`, use these public MCP `verify_source_text` arguments:

```json
{
  "public_or_synthetic": true,
  "text": "Revenue: 500万円。",
  "checks": [
    {
      "type": "number",
      "expected": "500万円",
      "before": "Revenue:",
      "after": "。"
    }
  ]
}
```

This returns PASS. Changing the expected value to `600万円` returns FAIL. Moving `万円` into `after` and checking only `500` returns UNKNOWN: that omits part of the value. See [three complete requests](examples/requests.json).

## Several quotations from one source

Open [Add multiple quotations](https://verify.aiinfralab.dev/en/?utm_source=github#quotes), paste one quotation per line without outer quotation marks, then choose **Set these quotations as checks**. This replaces the current checks. Use one source passage at a time, confirm it is public or fictional, and run the check. Up to 12 quotations, each up to 1,000 Unicode code points.

Compare the full task with your current method: browser Find, your existing assertions or trace, or the AI’s own citation/grounding checks. Include finding and pasting the source, choosing checks, and rechecking results. If it adds work or misses the problem you care about, tell us. It does not find sources, assess whether a quotation is used in context, or judge whether a claim is true.

## Scope and limits

- Source text: up to 60,000 Unicode code points; 1–12 checks per request.
- Quotes: NFC and whitespace normalization; up to 1,000 characters. No paraphrase or meaning check.
- Numeric/date fields: uniquely identifying surrounding text; each expected value and boundary up to 120 characters.
- Include units, currency, signs, and scale in the value. Arbitrary unit conversion is not supported.
- Dates require year, month, and day. Missing years are not inferred.
- Automatic URL fetching, OCR, remote MCP PDF ingestion, source authenticity, and semantic fact checking are not supported. The browser demo supports selected-page local PDF import.

The browser demo uses `execution_mode: "browser_local"`. Hosted results use `"hosted"`. A local browser result does not show that a hosted API request was made. Verification IDs and hashes are not evidence that a source is authentic.

## MCP and API beta

Browser agents can start with the [agent guide](docs/agents.md), [llms.txt](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/llms.txt), and [input schemas](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/schemas/browser-tool-input.schema.json). Compatible browsers may discover the experimental `ai_verify_check_text` WebMCP tool while the demo page is open. It uses the same local engine and displays the result in the page. Incompatible browsers can use the form. This is separate from a hosted MCP server; browser-agent compatibility must be checked before integration.

Read [public MCP setup](docs/MCP_BETA.md). The public endpoint uses no authentication; there is no separate API-key signup, automatic billing or production SLA. Do not paste credentials or private material into a GitHub Issue.

We are looking for the first **five people**, working individually or in a team, who already check AI-written articles, proposals, comparison tables or notes against public material. Start with one task using a public source. Tell us, in your own words, how preparation, correction and rechecking compare with Find/grep or your usual AI. Timings and a return visit are optional. Use this repository's [beta feedback and bug report forms](https://github.com/norihisa5/ai-verify/issues) for information you can discuss publicly. For a non-public workflow note, [use the optional English feedback form](https://verify.aiinfralab.dev/usage-feedback.html?lang=en&utm_source=github#workflow-note). Try the same public-source task again on another day using the [14-day trial diary](https://verify.aiinfralab.dev/trial.html?lang=en&utm_source=github); tell us whether saved conditions and history would be useful. No purchase commitment or confidential material.

## Privacy

The browser demo has no third-party analytics tag or verification input upload/persistent verification history. Web96 adds off-by-default browser measurement with a local random ID, coarse channel, and visit/completed-check signals after consent; see the privacy document. The hosting provider still serves the page and may keep access logs. The public MCP beta processes requests on a server; its platform log retention has not been established. See [privacy and results](docs/PRIVACY.md).

## 日本語

**公開前に、AIの引用を原文の言葉と照合。**

記事・レポートの直接引用に言い換えが紛れていないか、公開前に確認。手元の公開原文と最大12件の引用文をまとめて照合し、引用側を直して再確認できます。言い換えでも不一致になり、意味の誤りは判定しません。AI INFRA LAB / VERIFYは、引用元の記事・ページの文章と、あなたが指定した数字・日付・引用が一致するかを確認するツールです。本文をコピーして貼り付け、確認したい項目を入力します。指定していない箇所や、内容の真偽は判定しません。

**[無料Web体験版はこちら](https://ai-verify-web-beta.pointypivot1024.chatgpt.site)**。ログイン不要でブラウザ内で処理し、入力原文をAI INFRA LAB / VERIFYサーバーへ送信しません。βでは公開資料・架空サンプルのみをお使いください。

PASSは原文との一致を表し、情報の真偽・意味・出典の真正性を保証しません。UNKNOWNは確認済みとして扱えません。数値には単位・通貨を含め、対象の直前・直後の文字列を指定します。URLからの自動取得、OCR、MCPでのPDF読み込み、任意の単位換算は未対応です。Web体験版では文字情報がある公開PDFの指定1ページを端末内で読み込めます（8 MiBまで）。

[使うAIを選ぶ・導入手順](https://verify.aiinfralab.dev/connect.html?utm_source=github#downloads)から、ChatGPT・Claude・Claude Code・Copilot CLI・Gemini CLI向けの配布ファイルと接続方法を確認できます。ChatGPT用は手動追加βパッケージ、他のAI用は設定・手順ZIPです。ZIP取込や会話内実呼出は未確認です。限定的なClaude Code接続確認と掲載状況は下記を参照してください。接続だけで全回答を自動検査するものではありません。

このリポジトリは導入文書と架空JSONの公開用です。公開MCPβは認証・APIキー・支払登録なしで、公開/架空の原文だけを受け付けます。接続版はサーバーで処理します。別の開発用本体と工程検査alphaは本人限定のままです。自動課金・SDKは提供していません。

**[AIエージェント向けの入口](docs/agents.md)**も用意しています。機械可読の案内・入力スキーマ・架空3例を公開し、対応ブラウザ向けにはWebMCPによるローカル照合を実験実装しています。ページを開いている間だけ利用でき、非対応環境では通常の画面から試せます。このブラウザ向け機能と、公開MCPβのサーバー処理は別です。

AIで記事・提案書・比較表・学習メモを作り、公開情報を見直している方を募集しています。個人・法人、職種は問いません。まず5名のいつもの作業で、入力準備・再確認まで含めて手間が減るか、別の日にも使いたいか、使いにくい点を確かめたいと考えています。[GitHubのβ参加・不具合報告フォーム](https://github.com/norihisa5/ai-verify/issues)で、公開できる用途や感想を受け付けています。[任意の利用意向・改善点フォーム](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja&utm_source=github#workflow-note)でも非公開のワークフロー相談用メモを作成できます。[14日間の試用日誌](https://verify.aiinfralab.dev/trial.html?utm_source=github)を使って別の日に同じ公開資料の照合を試し、条件や履歴の保存が継続利用に役立つか教えてください。購入の約束や原文・機密情報の送付は不要です。

AI INFRA LAB · Project 001 · Engine 0.4.6-beta


## Use an already connected AI / 接続済みのAIから依頼する

After adding the public connection in your client, ask:

> Use AI VERIFY to compare the explicit quotations in this draft with the supplied public source passage. Show matches, mismatches and unchecked scope. Recheck the revised draft after a correction.

The caller must obtain the actual source text. `verify_draft_quotes` prepares up to 12 explicitly quoted spans from one source and a draft; it does not verify attribution, unquoted claims or meaning. `verify_source_text` checks selected quotes and complete anchored numeric/date fields. Both public tools require `public_or_synthetic: true`.

接続済みのAIでは、サイトのフォームへ貼り直さず「この公開原文と回答案の引用を照合して。不一致と未確認の範囲も示して」と依頼します。原文取得・出典の選択・修正後の再確認は呼出側の作業です。原文が得られなければ未確認のままにします。入力はサーバーで処理するため、秘密や個人情報は送らないでください。


## Latest public beta updates / 更新履歴

**Web48:** The bilingual homepage, README and machine-readable description now describe a repeatable pre-delivery source check for selected quotes, anchored numbers and dates. The underlying engine, tools, limits, data handling and client ZIPs are unchanged. This is a positioning hypothesis, not evidence of measured retention. 公開・提出前の照合に導線を整理しました。

**Agent tool selection probe / AI自身の呼出テスト (Web47):** [Try three fictional tasks without naming the tool](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/guides/agent-selection-probe.html). Inspect actual tool traces: quotation agreement, numeric mismatch, and absent source (unchecked/no call). The provider explicitly selected the connected public beta in ChatGPT and obtained PASS and FAIL, not unprompted selection or independent adoption. 原文未取得時は未照合。実呼出をAIの自己申告と区別。任意報告のみ、新規追跡なし。

**Release-note review for agent developers / 開発者向け公開前照合 (Web46):** [Try a fictional changelog-to-release-note review](https://verify.aiinfralab.dev/guides/release-note-check.html?utm_source=github). Connect to the registered public MCP, check a changed quotation, wrong batch limit and ambiguous date, review the revision, then recheck. The provider obtained the expected FAIL/FAIL/UNKNOWN and then three PASS through the public endpoint with the original source unchanged. This is a synthetic API check, not evidence of chat-driven or third-party use. 公開変更履歴から生成したリリースノートを照合する日英レシピ。判定は指定箇所の表記一致のみ。機密を送らず、人が修正内容を確認してから再照合してください。

**Optional usage feedback / 任意の利用報告 (Web44):** [Try AI INFRA LAB / VERIFY in your browser](https://verify.aiinfralab.dev/en/?utm_source=github) · [日本語](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/?utm_source=github). After a completed single-source check, a separate optional form lets you report sample use, first real-work use, repeat use on another day, or lack of usefulness. Only the selected category and broad channel are sent and counted by day; no source, results, user identifier or advertising tag. Counts are voluntary responses, not unique users or measured retention. Verification inputs remain browser-local. The previous no-storage statements concern verification inputs/results; the optional feedback form stores aggregate response counts separately. 照合後の任意報告は原文・結果を送らず、用途・流入元分類別の日次件数のみ集計します。

**Correct and recheck / 修正後の再照合 (Web43):** [Use the multi-source browser checker](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/source-pack.html). Matched or mismatched anchored values display the supplied and observed fields locally. Revise the actual draft, edit the expected fields and run a separate check. With identical supplied passages and positional check structure, compare previous/current counts; this is not proof of the draft correction or unchanged claims. No persistent history or billing.

**Real-source pricing exercise / 公開料金の照合例 (Web42):** [Try two short public pricing excerpts](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/source-pack.html). The dated example contains an intentional incorrect rate and a quote assigned to the wrong source. Review, then run separate checks. This is not pricing advice, a Stripe partnership, or a payment integration.

**Source pack quickstart / 複数資料の依頼文と件数確認 (Web41):** Open the [browser-local source pack](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/source-pack.html), copy a Japanese or English preparation prompt into your usual AI, review each actual public passage and the selected item count, then run separate checks. Result counts and the text-free record describe checked scope only; there is no billing or persistent usage tracking.

**Multiple supplied sources / 複数資料の照合 (Web39):** [Review and check up to five passages separately](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/source-pack.html). Browser-local; input labels are unverified, no source fetching or whole-answer verdict. Free beta helper, not a new MCP tool.

**When should an AI call AI INFRA LAB / VERIFY? / AI自身の呼び出しルール (Web37):** [Copy optional English or Japanese guidance](https://verify.aiinfralab.dev/agents.html?utm_source=github#when-to-call) into existing project instructions or task prompts after connecting and obtaining permission. Keep sources separate; leave items unchecked if the source or tool is unavailable. No automatic installation or execution.

**For agent developers / AI開発者向け (Web36):** [Test the public MCP connection and verification workflow](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#smoke-test) · [Download the synthetic Node.js smoke-check script](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/examples/mcp-smoke-check.mjs). Review it before running with Node.js 20+. No dependencies, credentials or real documents. The script checks actual tool results (PASS/FAIL/UNKNOWN, then separately corrected PASS), with unchanged source and distinct IDs. This is a bounded provider-side connection/contract test, not a tested third-party AI client or adoption claim.


[Latest public beta updates / 最新の更新内容](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#updates) — Web release 18 added unsigned check records to both remote tools: request fingerprint, source-text hash, counts and explicit zero-check outcomes. A check record is not proof of truth or source authenticity. No record lookup or storage is provided. 公開MCPの照合記録を追加しました。入力・原文のハッシュ、検査件数、未検査の区別を返します。署名付き証明ではありません。


**Web release 20 (2026-12-17):** Both public MCP tools may now return a `quote_repair` advisory for a failed quotation: an actual nearby text candidate and its source offsets, when a bounded lexical search finds a sufficiently distinct match. Ambiguous or weak matches are not suggested. The result remains FAIL; revise and recheck separately. This is not a semantic or factual check; browser advisory candidates were added later in Web release 26. [Repair guide](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#repair).

公開MCP版20では、不一致の引用に対し、原文に実在する修正候補を返せるようになりました。曖昧な候補は出さず、判定はFAILのままです。修正・再照合は別操作です。ブラウザにも版26で限定候補と明示操作の再照合を追加しました。


## First connected task / 接続後の最初の1工程

**Web release 21 (2026-12-18):** [English practical guide](https://verify.aiinfralab.dev/guides/check-ai-quotes.html?utm_source=github) · [日本語の実用ガイド](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/guides/ai-quote-check-ja.html). Start with an included fictional source and draft, inspect a mismatch, revise the quotation and check again. The [connection page](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html) now offers copy buttons for the endpoint, Claude Code setup command and the workflow request. These are setup aids; installation and tool calls in each target AI client remain unverified. Public or fictional material only; remote checks run on a server.

公開原文の準備・引用の修正・再照合までを、普段使うAI内で試すための案内です。接続案内のコピー機能と、原文・回答案入りの架空例を追加しました。現在のFind/grep等と、導入・入力準備・修正後の確認を含む全工程で比べてください。時短・利用人数・競合優位は未測定です。


## Current setup and listing status / 現在の接続・掲載

A limited provider-side Claude Code 2.1.352/Linux check saved the configuration and fetched the public tool list with a one-process legacy handshake. The default remote probe/list timed out on December 18. A fresh local configuration on Linux/Claude Code 2.1.352 returned Connected twice using default settings on December 19 JST; debug confirmed HTTP connection and tools capability. The earlier timeout cause remains unresolved. Chat-driven calls, ZIP imports and third-party workflows are unverified. See [connection diagnostics](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#claude-status); normal approvals and TLS checks remain enabled.

Independent listings are confirmed at [AIAnytime](https://mcp.aianytime.net/s/ai-verify/), [Better Than HTML](https://betterthanhtml.com/mcp-registry.html), [Sitecube](https://sitecube.com/site/ai-verify-web-beta.pointypivot1024.chatgpt.site), [mcptest.io](https://mcptest.io/servers/ai-verify/), [TechTools Launchpad](https://techtools.cz/tools/launchpad/?tool=23211) [Toolgrep](https://toolgrep.com/p/ai-verify) and [Wever Labs](https://weverlabs.com/directory/listings/dir_0efda62fc200d97e256612e73fd5921ffaeb9ff7b0400c9f7af0cd1d17f7c0c1/). The [official MCP Registry entry](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.norihisa5%2Fai-verify) (`io.github.norihisa5/ai-verify`, `0.4.4-beta`) was verified active on December 19, 2026 JST. Other submissions remain under review. Registry listing is not safety certification. Listing does not establish client installation or external usage.

Claude Codeは12月19日の新規設定・既定方式で2回Connectedを確認。以前の限定条件での一覧取得に加えた接続確認で、会話内呼出・第三者実務は未確認です。独立7媒体に加え、2026年12月19日に公式MCP Registryに登録済み（active）と確認しました。他の申請は審査待ちです。掲載は実機導入・安全性認証・実利用を意味しません。

**Web release 25:** The public English/Japanese introduction and guides focus on pre-publication quote checks, starting with public source text already in hand. Correct the quotation and recheck; compare total effort with your current method. No engine, tool, processing, limit or ZIP changes. This is a positioning hypothesis, with no measured adoption or time-saving claim. [Shared release history](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/connect.html#updates).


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


## Web release 34 — AI-to-browser JSON handoff / 接続なしで照合依頼を渡す

If your AI cannot connect to MCP or WebMCP, [copy a preparation prompt and load the resulting JSON in the browser](https://verify.aiinfralab.dev/en/?utm_source=github#request-import). Review source text and checks, confirm public or fictional material, then run a separate verification. Loading replaces form inputs, not a verdict. Invalid requests leave current checks unchanged; no additional data transmission or persistence. This is not an automatic AI integration.

[日本語の入力画面](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/#request-import)で、接続できないAIが作った照合依頼JSONを読み込めます。読み込みだけでは未照合です。公開原文と確認項目を見直し、確認チェックを入れて照合してください。


**Web release 35 (2026-12-19):** [No-connection AI-to-browser quickstart / 接続なしの実践ガイド](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/guides/ai-to-browser.html) and [downloadable synthetic request JSON](https://ai-verify-web-beta.pointypivot1024.chatgpt.site/guides/handoff-request.json). Try one literal quote, one deliberately mismatched numeric field and one date. Import only prepares checks; review and run separately. Correct the check value, keep the source unchanged, and run again. No new verification rules, hosted tools, network transmission, storage or client package changes. The bilingual guide is linked in site navigation and machine-readable discovery. 実際の利用人数・時短効果は未確認です。
