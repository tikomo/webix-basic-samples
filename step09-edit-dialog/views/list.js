import { JetView } from "webix-jet";
import { myLoadItems, myLoadItemDetails } from "../services/myItemService.js";
import MyEditDialog from "./editDialog.js";

export default class MyListView extends JetView {
    config() {
        return { rows: [
            { template: "一覧：項目を選んでください", type: "header" },
            { view: "list", localId: "myList", select: true, template: "#name#",
              on: { onAfterSelect: myId => this.mySelectItem(myId) } },
            { view: "label", localId: "myDetail", label: "詳細：未選択" },
            { view: "button", localId: "myEditButton", value: "数量を編集", disabled: true,
              click: () => this.myDialog.myOpen(this.mySelectedItem) }
        ] };
    }
    async init() {
        this.mySelectionNumber = 0;
        this.mySelectedItem = null;
        // Jetが作成したダイアログは、この画面が破棄されるときに片付けられます。
        this.myDialog = this.ui(MyEditDialog);
        this.on(this.app, "my:itemSaved", myItem => {
            this.$$("myList").updateItem(myItem.id, myItem);
            if (this.mySelectedItem && this.mySelectedItem.id === myItem.id) this.myShowDetails(myItem);
        });
        try {
            const myItems = await myLoadItems();
            this.$$("myList").parse(myItems);
            this.app.callEvent("my:status", ["Service経由で一覧を取得しました"]);
        } catch (myError) {
            this.app.callEvent("my:status", [`一覧取得に失敗：${myError.message}`]);
        }
    }
    async mySelectItem(myId) {
        const myCurrentSelection = ++this.mySelectionNumber;
        this.$$("myEditButton").disable();
        this.mySelectedItem = null;
        try {
            const myItem = await myLoadItemDetails(myId);
            if (myCurrentSelection !== this.mySelectionNumber) return;
            this.myShowDetails(myItem);
            this.app.callEvent("my:status", [`${myItem.name} を選びました`]);
        } catch (myError) {
            this.app.callEvent("my:status", [`詳細取得に失敗：${myError.message}`]);
        }
    }
    myShowDetails(myItem) {
        this.mySelectedItem = myItem;
        this.$$("myDetail").setValue(`詳細：${myItem.name} / 数量 ${myItem.quantity} × ${myItem.price}円 = ${myItem.total}円`);
        this.$$("myEditButton").enable();
    }
}
