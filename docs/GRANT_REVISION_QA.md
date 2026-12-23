# 公開資料が改訂されたら：金額・締切・引用を再照合する
# Recheck edited public notices — amounts, dates and exact quotes

補助金支援者・顧客向け資料作成者が、公開された案内文の改訂後に旧版の数字や日付を見直すための架空練習例です。**実在の補助金・制度ではありません。** 申請可否、法的解釈、資格要件、原文の正当性・完全性は判定しません。専門家による確認が別途必要です。

For professionals preparing client-facing summaries of public notices that change over time. This is a fictional exercise, not a real grant, qualification decision, legal or financial advice, or customer outcome.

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

Proは、アカウントに紐付いた保存条件・履歴・未確認項目の引継ぎを目指しています。自動監視・制度情報の自動取得・申請可否の判定は提供していません。Proは未販売です。

[無料で照合する](https://verify.aiinfralab.dev/?utm_source=github#try) · [任意の利用意向・課題](https://verify.aiinfralab.dev/usage-feedback.html?lang=ja#workflow-note) · [English feedback](https://verify.aiinfralab.dev/usage-feedback.html?lang=en#workflow-note)

公開または架空資料のみ。応募者情報、機密書類、個人情報は入力しないでください。無料試用に契約や購入は不要です。
