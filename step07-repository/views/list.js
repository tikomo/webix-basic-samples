import { JetView } from "webix-jet";
import { myGetItems } from "../repositories/myItemRepository.js";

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
        try {
            // 画面の外のRepositoryに一覧取得を頼みます。
            const myItems = await myGetItems();
            this.$$("myList").parse(myItems);
            this.app.callEvent("my:status", ["Repositoryから一覧を取得しました"]);
        } catch (myError) {
            this.app.callEvent("my:status", [`一覧取得に失敗：${myError.message}`]);
        }
    }
    mySelectItem(myId) {
        const myItem = this.$$("myList").getItem(myId);
        this.$$("myDetail").setValue(`詳細：${myItem.name} / 数量 ${myItem.quantity}`);
        this.app.callEvent("my:status", [`${myItem.name} を選びました`]);
    }
}
