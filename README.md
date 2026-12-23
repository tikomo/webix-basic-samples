# Webix Jet 学習：ステップ1〜9

Webix Jetの基礎をJavaScriptで段階的に学ぶためのサンプルです。画面を1つ表示するところから始め、画面の切り替えやレイアウトを試し、最後にデータ取得・業務処理・編集ダイアログを組み合わせます。各ステップのコードを読み、動かしながら変更して学べます。

- [ステップ1：画面を1つ表示](./step01-one-view/README.md)
- [ステップ2：2つの画面を切り替える](./step02-navigation/README.md)
- [ステップ3：共通部分を残して中身を切り替える](./step03-subview/README.md)
- [ステップ4：左右2ペイン](./step04-two-panes/README.md)
- [ステップ5：上・左・右・下の4ペイン](./step05-four-panes/README.md)
- [ステップ6：4ペインをViewに分ける](./step06-split-views/README.md)
- [ステップ7：データ取得をViewから分ける](./step07-repository/README.md)
- [ステップ8：ServiceとDomainを分ける](./step08-service-domain/README.md)
- [ステップ9：編集ダイアログと層の連携](./step09-edit-dialog/README.md)

## 準備と起動

Node.js 20.19以降の20系、または22.12以降とインターネット接続が必要です。リポジトリを取得し、PowerShellで次のコマンドを実行します。

```powershell
git clone https://github.com/tikomo/webix-basic-samples.git
cd webix-basic-samples
npm install
npm start
```

`npm start`で起動したまま、同じパソコンのブラウザに試したいステップのアドレスを入力してください。これらは自分のパソコン上で動いているサーバーのアドレスです。

- ステップ1： `http://127.0.0.1:5173/step01-one-view/`
- ステップ2： `http://127.0.0.1:5173/step02-navigation/`
- ステップ3： `http://127.0.0.1:5173/step03-subview/`
- ステップ4： `http://127.0.0.1:5173/step04-two-panes/`
- ステップ5： `http://127.0.0.1:5173/step05-four-panes/`
- ステップ6： `http://127.0.0.1:5173/step06-split-views/`
- ステップ7： `http://127.0.0.1:5173/step07-repository/`
- ステップ8： `http://127.0.0.1:5173/step08-service-domain/`
- ステップ9： `http://127.0.0.1:5173/step09-edit-dialog/`

終了するには、サーバーを起動したターミナルで `Ctrl+C` を押します。WebixのJavaScriptとCSSはCDNから読み込みます。Webix Jetと、開発用サーバーのViteはこのフォルダ内にインストールします。

## 最初に知っておくこと

Webixはボタン・テキスト欄・ダイアログなどの画面部品を提供します。Webix Jetは、それらを使う画面を分けたり、画面を切り替えたりするための仕組みです。WebixのダイアログもJetの画面から利用できます。

コード内では、自分たちで付けた名前を `my` や `My` で始めています。例えば `MyHomeView` は自分たちで作った画面クラスで、`JetView` や `config()`、`show()` はJetが用意した名前です。

このサンプルの `app.js` には、画面名とクラスを対応付ける `views` の設定があります。最初は「Jetが表示する画面を見つけるための設定」と捉えて大丈夫です。各ステップはそれぞれ独立しており、データ共有はしません。

ステップ5以降は、上のヘッダー・左のメニュー・下のフッターを残し、URLに応じて右側だけが切り替わります。ステップ7以降は、同じような画面をView・Repository・Service・Domainに分け、コードの流れを少しずつ追います。層の名前や分け方は学習用の一例です。

参考：[Webix Jet公式ガイド](https://webix.gitbook.io/webix-jet/) / [Webixのダイアログ](https://docs.webix.com/desktop__popup.html)
