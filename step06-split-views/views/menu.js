import { JetView } from "webix-jet";

export default class MyMenuView extends JetView {
    config() {
        return { width: 220, rows: [
            { template: "メニュー", type: "header" },
            { view: "button", value: "一覧", click: () => this.app.show("/layout/list") },
            { view: "button", value: "案内", click: () => this.app.show("/layout/about") },
            {}
        ] };
    }
}
