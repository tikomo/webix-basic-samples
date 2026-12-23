import { JetView } from "webix-jet";

// MyHomeViewは自分たちで作ったクラス、JetViewはJetが用意したクラスです。
export default class MyHomeView extends JetView {
    // configはJetが呼び出す、画面の構成を返すメソッドです。
    config() {
        return { rows: [
            { template: "ステップ1：画面を1つ表示", type: "header" },
            { template: "はじめてのWebix Jet。この画面はMyHomeViewが作っています。" }
        ] };
    }
}
