import { JetView } from "webix-jet";

export default class MyAboutView extends JetView {
    config() {
        return { rows: [
            { template: "ステップ2：案内画面", type: "header" },
            { template: "別のViewに切り替わりました。" },
            { view: "button", value: "ホームへ戻る", click: () => this.app.show("/home") }
        ] };
    }
}
