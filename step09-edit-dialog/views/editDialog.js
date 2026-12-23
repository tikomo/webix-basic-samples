import { JetView } from "webix-jet";
import { mySaveQuantity } from "../services/myItemService.js";

export default class MyEditDialog extends JetView {
    config() {
        return { view: "window", modal: true, position: "center", width: 360,
            head: "数量の編集",
            body: { view: "form", localId: "myForm", elements: [
                { view: "text", name: "quantity", label: "数量" },
                { view: "button", value: "保存", click: () => this.mySave() },
                { view: "button", value: "キャンセル", click: () => this.getRoot().hide() }
            ] }
        };
    }
    myOpen(myItem) {
        this.myItemId = myItem.id;
        this.$$("myForm").setValues({ quantity: myItem.quantity });
        this.getRoot().show();
    }
    async mySave() {
        try {
            const myValue = this.$$("myForm").getValues().quantity;
            const myItem = await mySaveQuantity(this.myItemId, myValue);
            this.app.callEvent("my:itemSaved", [myItem]);
            this.app.callEvent("my:status", [`${myItem.name} の数量を保存しました`]);
            this.getRoot().hide();
        } catch (myError) {
            webix.message({ type: "error", text: myError.message });
        }
    }
}
