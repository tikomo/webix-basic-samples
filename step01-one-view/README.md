# ステップ1：画面を1つ表示する

## このステップの目的

Jetのアプリが、Jetの画面を1つ表示するところまでを確認します。

## 試す

共通の[起動手順](../README.md)でサーバーを起動し、 http://127.0.0.1:5173/step01-one-view/ を開きます。「はじめてのWebix Jet」が表示されれば成功です。

## 読む順番

1. `index.html`：Webixと、このステップのJavaScriptを読み込みます。
2. `app.js`：`JetApp` を作り、開始画面 `/home` と、その画面を担当する `MyHomeView` を設定します。`render()` で画面表示を始めます。
3. `views/home.js`：自分たちで作った `MyHomeView` が `JetView` を継承し、`config()` でWebixの画面定義を返します。

`JetApp`、`JetView`、`config()`、`render()` はJetが用意した名前です。`myApp` と `MyHomeView` は自分たちで付けた名前です。`views` の設定は、画面名 `home` から `MyHomeView` を見つけるための対応表です。
