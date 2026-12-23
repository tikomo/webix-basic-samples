import { JetView } from "webix-jet";

export default class MyHomeView extends JetView {
    config() {
        return { rows: [
            { template: "ホーム", type: "header" },
            { template: "共通ヘッダーの下にホームを表示しています。" }
        ] };
    }
}
