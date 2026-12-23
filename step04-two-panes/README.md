# ステップ4：左右2ペイン

## 目的

Webixの `cols` で1つの画面を左右に分けます。この段階では切り替えはありません。

## 試す

[共通の起動手順](../README.md)で起動して、 http://127.0.0.1:5173/step04-two-panes/ を開きます。左と右が並ぶことを確認してください。

## どこを見る？

`views/layout.js` の `config()` から返す `cols` が、左と右の2つの部品を並べます。`cols` はWebix、`JetView` と `config()` はJetの仕組みです。
