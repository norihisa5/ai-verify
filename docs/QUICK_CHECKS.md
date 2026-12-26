# 3 quick checks before publishing / 公開前の3つの照合例

[日本語で無料照合](https://verify.aiinfralab.dev/?mode=own&utm_source=github#try) · [Start Free in English](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#try) · [English instructions](#english)

登録不要。以下は架空の原文です。無料版で原文を貼り、数値・単位または日付を選び、前後の文字列と確認する値を入力して照合します。誤った値から正しい値へ変更し、再照合してみてください。

## 1. 年払いと月払いの取り違え / Price mix-up

原文 / Source:
```text
架空製品の年払い月換算：1200円。月払い：1500円。
```

- 種類 / Type: 数値・単位 / Number and unit
- 前 / Before: `架空製品の年払い月換算：`
- 後 / After: `。月払い：`
- 誤り / Wrong: `1500円` → FAIL
- 修正 / Corrected: `1200円` → PASS

## 2. 二つの資料の数値を逆に記載 / Swapped counts

原文 / Source:
```text
架空集計。資料甲の予約数：28件。資料乙の予約数：82件。以上。
```

種類 / Type: 数値・単位 / Number and unit. それぞれ別の照合項目として登録 / Add two separate checks.

- 資料甲 / Report A: 前 / Before `資料甲の予約数：`、後 / After `。資料乙の予約数：`、`82件` → FAIL、`28件` → PASS
- 資料乙 / Report B: 前 / Before `資料乙の予約数：`、後 / After `。以上。`、`28件` → FAIL、`82件` → PASS

## 3. 更新後も以前の集計日が残る / Stale report date

原文 / Source:
```text
架空の公開業務レポート。問い合わせ件数: 48件; 対応完了: 39件; 対応率: 81.3%; 集計日: 2026-12-20; 公表日: 2026-12-24; 注意: 確定値です。
```

- 種類 / Type: 日付 / Date
- 前 / Before: `集計日: `
- 後 / After: `; 公表日:`
- 誤り / Wrong: `2026-11-30` → FAIL
- 修正 / Corrected: `2026-12-20` → PASS

上記は期待判定です。2026年12月26日 JSTの架空データ試験では、価格例は無料ブラウザ版、数値入れ替え例と[日付を含む月次レポート例](JP_RECURRING_PUBLIC_REPORT_QA.md)はホスト側照合で誤りと修正後の一致を確認しました。前後の文字列は一意になるように指定してください。UNKNOWN（未確認）は一致として扱いません。公開・架空資料のみ入力してください。照合は選択した項目の原文一致であり、真偽や意味・出典の真正性は保証しません。

[手元の公開原文で無料照合](https://verify.aiinfralab.dev/?mode=own&utm_source=github#try) · [料金・提供地域](../README.ja.md#料金) · [問い合わせ](mailto:contact@aiinfralab.dev)

## English

No signup. Open [Start Free](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#try), paste the fictional source, choose Number or Date, and enter the exact Before/After strings and expected value. The Japanese fixtures above are copyable in the English interface as well; for a native-English practice example, see [publication QA](PREPUBLICATION_QA.md) or [the prefilled sample](https://verify.aiinfralab.dev/en/?example=release-note&utm_source=github#try).

Try the wrong value, then correct it and recheck. Results shown above are expected. Synthetic QA on 26 Dec 2026 JST tested the price mix-up in the free browser and the swapped numbers and [recurring report](JP_RECURRING_PUBLIC_REPORT_QA.md) using the hosted checker. Use unique surrounding text; never treat UNKNOWN as verified. Use public or synthetic sources only. Matching selected fields does not establish truth, meaning or source authenticity.

[Check your own source](https://verify.aiinfralab.dev/en/?mode=own&utm_source=github#try) · [Plans and availability](../README.md#plans-and-pricing) · [Email support](mailto:contact@aiinfralab.dev)
