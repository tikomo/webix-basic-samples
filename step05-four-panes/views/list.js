import { JetView } from "webix-jet";

export default class MyListView extends JetView {
    config() {
        return { rows: [
            { template: "右：一覧画面", type: "header" },
            { template: "左のメニューから案内に切り替えられます。" }
        ] };
    }
}
