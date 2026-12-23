# ステップ8：ServiceとDomainを分ける

## 目的

データ取得、処理の取りまとめ、計算ルールを別ファイルに分けます。

## 試す

http://127.0.0.1:5173/step08-service-domain/ の項目を選ぶと、数量・単価・合計が表示されます。

## 処理の流れ

```text
View → Service → Repository：項目を取得
               → Domain：数量 × 単価を計算
View ← Service：結果を受け取り表示
```

- `views/list.js`：選択を受け、結果を表示します。
- `services/myItemService.js`：取得と計算を取りまとめます。
- `repositories/myItemRepository.js`：仮データを返します。
- `domain/myItemRules.js`：合計を計算します。Webixやデータの取得方法を知りません。

小さな例なので分ける必然性は高くありません。分割の理由と、コードを追う練習のための構成です。Service・Repository・Domainの分け方や名前はプロジェクトにより異なります。
