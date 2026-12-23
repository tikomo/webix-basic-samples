import { JetView } from "webix-jet";

export default class MyLayoutView extends JetView {
    config() {
        return { rows: [
            { template: "上：共通ヘッダー", type: "header" },
            { cols: [
                { width: 220, rows: [
                    { template: "左：共通メニュー", type: "header" },
                    { view: "button", value: "一覧", click: () => this.show("list") },
                    { view: "button", value: "案内", click: () => this.show("about") },
                    {}
                ] },
                // JetがURLに合わせて右ペインへ画面を表示します。
                { $subview: true }
            ] },
            { template: "下：共通フッター", height: 45 }
        ] };
    }
}
