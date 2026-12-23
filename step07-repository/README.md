# ステップ7：データ取得をViewから分ける

## 目的

ステップ6では画面に置いていたデータを、別ファイルのRepositoryへ移します。

## 試す

http://127.0.0.1:5173/step07-repository/ を開き、項目を選びます。画面の見た目はステップ6とほぼ同じです。変わったのはコードの置き場所です。

## どこを見る？

`views/list.js` は `myGetItems()` を呼んでデータを受け取ります。`repositories/myItemRepository.js` が仮データを返します。APIやDBはまだ使っていません。`async` は将来API取得にする場合も同じように呼べるようにしています。

Repositoryという名前は自分たちで選んだものです。Webix Jetの必須の層ではありません。`Model` など別の名前を使う構成もあります。
