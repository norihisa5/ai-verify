# 公開資料が改訂されたら：金額・締切・引用を再照合する
# Recheck edited public notices — amounts, dates and exact quotes

公開案内の改訂後に金額・日付・引用を確認します。下記の日英手順は架空例です。

[無料で始める（日本語）](https://verify.aiinfralab.dev/?mode=own&utm_source=github#try) · [日本語の料金・提供範囲](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans) · [ヘルプ・お問い合わせ](https://verify.aiinfralab.dev/support.html?utm_source=github) · [Start Free (English)](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#try) · [Pricing (English)](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans)

補助金支援者・顧客向け資料作成者が、公開された案内文の改訂後に旧版の数字や日付を見直すための架空練習例です。**実在の補助金・制度ではありません。** 申請可否、法的解釈、資格要件、原文の正当性・完全性は判定しません。専門家による確認が別途必要です。

For professionals preparing client-facing summaries of public notices that change over time. This is a fictional exercise, not a real grant, qualification decision, legal or financial advice, or customer outcome.

## まずはブラウザで3回の照合 / Try the guided example first

[補助金の改訂デモを開く / Open the grant revision demo](https://verify.aiinfralab.dev/review-set.html?utm_source=github#grant-demo)

JSONを手入力せず、架空例を使って次の流れを体験できます。

1. 旧版の資料を読み込み、公開・架空資料の確認をして照合。
2. 改訂版の原文へ差し替え、旧版の指定値のまま再照合。
3. 下書きの指定値を修正し、再照合。曖昧な日付はUNKNOWNとして残す。

実務では公募要領等を目視で確認し、照合対象を自分で指定します。制度の判定・自動監視・改訂通知は行いません。

## 1. 旧版で照合 / Baseline

```text
架空の制度案内 v1。支援上限：500000円；応募締切：2027-02-28；対象資料：「事業計画書を提出してください」；次回案内：03/12；以上。
```

[Freeの複数項目照合](https://verify.aiinfralab.dev/review-set.html?utm_source=github) で、金額・日付・引用を手動で指定します。公開MCP beta の `verify_source_text` を使用する場合は次のチェックと上記原文を `text` に渡し、`public_or_synthetic: true` を設定します。

```json
[
  {
    "type": "number",
    "before": "支援上限：",
    "expected": "500000円",
    "after": "；応募締切："
  },
  {
    "type": "date",
    "before": "応募締切：",
    "expected": "2027-02-28",
    "after": "；対象資料："
  },
  {
    "type": "quote",
    "expected": "事業計画書を提出してください"
  },
  {
    "type": "date",
    "before": "次回案内：",
    "expected": "2027-03-12",
    "after": "；以上。"
  }
]
```

## 1a. Freeで条件を一から作らずに体験 / Paste-ready Free review set

上のMCP用JSONと異なり、Freeの[複数項目照合](https://verify.aiinfralab.dev/review-set.html?utm_source=github)は条件と指定値が別欄です。開いている作業があれば先に手元に保存し、以下の架空例を新しい作業で試してください。

1. 「原文」にv1を貼る。必要な場合は「下書き」に旧案内文を貼る。
2. 条件JSON（Profile）欄に以下を貼る。

```json
{
  "schema": "ai-verify-qa-profile/v1",
  "public_or_synthetic": true,
  "checks": [
    {
      "type": "number",
      "before": "支援上限：",
      "after": "；応募締切："
    },
    {
      "type": "date",
      "before": "応募締切：",
      "after": "；対象資料："
    },
    {
      "type": "quote"
    },
    {
      "type": "date",
      "before": "次回案内：",
      "after": "；以上。"
    }
  ],
  "required": [],
  "arithmetic": null
}
```

3. 「下書きから指定する値 / Selected draft values JSON」欄に以下を貼る（実際には自分の下書きから値を選びます）。

```json
{
  "selected": [
    "500000円",
    "2027-02-28",
    "事業計画書を提出してください",
    "2027-03-12"
  ],
  "reported": ""
}
```

4. 公開・架空資料の確認欄を選択し、実行。v2の原文に差し替える際は、条件と旧指定値は変更しない。今回の結果を保存して比較表で確認する。Freeは原文が異なる場合に自動で前回判定との差分を出しません。
5. 顧客向け下書きを修正し、下書きから指定する値を次に置き換えて、v2のまま再照合。

```json
{
  "selected": [
    "400000円",
    "2027-03-15",
    "事業計画書を提出してください",
    "2027-03-12"
  ],
  "reported": ""
}
```

曖昧な4番目は、年が明確になるまでUNKNOWNとして持ち越します。下書きも確認する場合は、原文と同一の一意な前後文言を使用した項目に限り、任意の下書き照合を使えます。条件JSONのローカル保存と、結果履歴の明示的な保存を利用してください。

Use the Free review-set page. Paste the profile and selected values into their respective JSON fields, paste v1 into the source field, confirm public/fictional material, then run. Switch to v2 without changing the selected values. After correcting the draft, paste the corrected values and run against v2. Save separate history records; changed sources do not support an automatic status delta. The ambiguous fourth item stays unresolved. This is a fictional, paste-ready example, not a new capability or an automatic source update.

## 2. 改訂後、同じ条件で再照合 / Recheck a changed source

```text
架空の制度案内 v2。支援上限：400000円；応募締切：2027-03-15；対象資料：「事業計画書を提出してください」；次回案内：03/12；以上。
```

保存済み条件を手動で読み込んで、改訂版に対して照合してください。旧版のPASSは改訂後のPASSを意味しません。期待値を旧版のまま使用し、結果を比較します。

## 3. 修正と未確認項目の引継ぎ / Correct and carry unresolved items forward

| 項目 / Item | 旧版 / Baseline | 改訂後 / Revision | 修正後 / After draft correction |
|---|---|---|---|
| 支援上限 / Limit | PASS | FAIL: 500000円 → 400000円 | PASS |
| 応募締切 / Deadline | PASS | FAIL: 2027-02-28 → 2027-03-15 | PASS |
| 提出資料の引用 / Exact quote | PASS | PASS | PASS |
| 次回案内 / Next notice | UNKNOWN | UNKNOWN | UNKNOWN: 03/12 |

修正は顧客向け文章側に行い、原文を書き換えないでください。曖昧な日付は年などを確認できるまで未確認とし、推測で確定させません。引用が原文にあっても、その文脈や要件の適用可否は別途確認してください。

**本番公開MCPでの架空QA結果（2026年12月23日、v0.4.7-beta）:** 旧版 3 PASS・0 FAIL・1 UNKNOWN；改訂後 1 PASS・2 FAIL・1 UNKNOWN；期待値を金額400000円と締切2027-03-15に修正した再照合で 3 PASS・0 FAIL・1 UNKNOWN。自社による架空試験であり、第三者評価・実顧客の成果・制度の正しさ・総合的な精度を示すものではありません。

## 4. 毎回の作業につなげる / Repeat-use research

Freeでは照合条件を端末に保存し、次の原文を入力して手動で再照合できます。次の改訂時に、条件の再設定にかかった時間、修正した項目、未確認の持ち越し件数を手元で記録してください。

### 14日間の無料試用：実務で役立つかを確認する

- 1回目：既に公開された案内文を使い、照合箇所の選択から確認完了までの総時間と未確認項目を手元に記録。
- 2回目：別の日に公開資料の改訂版（または別の公開資料）を使い、同じ手順で確認。
- 目視だけの場合との違い、毎週使う可能性、保存・引継ぎで困った点を比較。任意のフィードバックには個人情報や顧客情報を含めない。

A two-session pilot over 14 days: use public material only, track total workflow time including manual selection, unresolved items and whether you would use it again. Compare with your usual manual review; do not interpret a match as eligibility or legal advice.

国内Proは月額2,178円（税込）です。月2,000照合枠（UTC暦月）、照合結果履歴、原文を再入力する手動再照合に対応（メールログインで購入可・ChatGPTアカウント不要・ブラウザ専用）。Proでの照合条件保存・自動監視・通知・制度情報の自動取得・申請可否の判定は提供していません。無料ブラウザと公開MCPは継続無料です。[国内Proの料金・購入条件](https://verify.aiinfralab.dev/pricing.html?utm_source=github#plans)。

Japan Pro is available for ¥2,178/month including tax, with 2,000 checks per UTC calendar month, result history and manual rechecks with newly supplied public source text. Email sign-in purchasing is available in Japan without a ChatGPT account. Pro is browser-only. No saved conditions in Pro, automatic monitoring, alerts, source retrieval or grant eligibility assessment. [Current purchase terms](https://verify.aiinfralab.dev/en/pricing.html?utm_source=github#plans).

[無料で照合する](https://verify.aiinfralab.dev/?utm_source=github#try) · [任意の利用意向・課題](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja#workflow-note) · [English feedback](https://verify.aiinfralab.dev/usage-feedback.html?lang=en#workflow-note)

公開または架空資料のみ。応募者情報、機密書類、個人情報は入力しないでください。無料試用に契約や購入は不要です。
