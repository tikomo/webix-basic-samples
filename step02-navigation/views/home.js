import { JetView } from "webix-jet";

export default class MyHomeView extends JetView {
    config() {
        return { rows: [
            { template: "ステップ2：ホーム画面", type: "header" },
            { template: "ボタンを押すと案内画面に切り替わります。" },
            { view: "button", value: "案内画面へ", click: () => this.app.show("/about") }
        ] };
    }
}
