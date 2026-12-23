import { JetView } from "webix-jet";

export default class MyHeaderView extends JetView {
    config() { return { template: "共通ヘッダー", type: "header" }; }
}
