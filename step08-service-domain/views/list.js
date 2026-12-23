import { JetView } from "webix-jet";
import { myLoadItems, myLoadItemDetails } from "../services/myItemService.js";

export default class MyListView extends JetView {
    config() {
        return { rows: [
            { template: "一覧：項目を選んでください", type: "header" },
            { view: "list", localId: "myList", select: true, template: "#name#",
              on: { onAfterSelect: myId => this.mySelectItem(myId) } },
            { view: "label", localId: "myDetail", label: "詳細：未選択" }
        ] };
    }
    async init() {
        this.mySelectionNumber = 0;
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
        try {
            const myItem = await myLoadItemDetails(myId);
            // 素早く選択を変えた場合、古い結果で画面を上書きしません。
            if (myCurrentSelection !== this.mySelectionNumber) return;
            this.$$("myDetail").setValue(`詳細：${myItem.name} / 数量 ${myItem.quantity} × ${myItem.price}円 = ${myItem.total}円`);
            this.app.callEvent("my:status", [`${myItem.name} の合計をDomainで計算しました`]);
        } catch (myError) {
            this.app.callEvent("my:status", [`詳細取得に失敗：${myError.message}`]);
        }
    }
}
