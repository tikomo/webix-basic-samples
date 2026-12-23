import { JetView } from "webix-jet";

// 共通部分。下側の$subviewだけが切り替わります。
export default class MyLayoutView extends JetView {
    config() {
        return { rows: [
            { template: "ステップ3：共通のヘッダー", type: "header" },
            { view: "text", label: "共通メモ", placeholder: "切り替える前に入力してみてください" },
            { cols: [
                { view: "button", value: "ホーム", click: () => this.show("home") },
                { view: "button", value: "案内", click: () => this.show("about") }
            ] },
            { $subview: true }
        ] };
    }
}
