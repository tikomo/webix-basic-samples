import { JetView } from "webix-jet";

// このステップでは、まだ画面の中に仮のデータを置きます。
const myItems = [
    { id: 1, name: "ノート", quantity: 2, price: 300 },
    { id: 2, name: "ペン", quantity: 3, price: 120 },
    { id: 3, name: "ファイル", quantity: 1, price: 450 }
];

export default class MyListView extends JetView {
    config() {
        return { rows: [
            { template: "一覧：項目を選んでください", type: "header" },
            { view: "list", localId: "myList", select: true, template: "#name#", data: myItems,
              on: { onAfterSelect: myId => this.mySelectItem(myId) } },
            { view: "label", localId: "myDetail", label: "詳細：未選択" }
        ] };
    }
    mySelectItem(myId) {
        const myItem = this.$$("myList").getItem(myId);
        this.$$("myDetail").setValue(`詳細：${myItem.name} / 数量 ${myItem.quantity}`);
        // 一覧からの連絡を、別Viewの共通フッターが受け取ります。
        this.app.callEvent("my:status", [`${myItem.name} を選びました`]);
    }
}
