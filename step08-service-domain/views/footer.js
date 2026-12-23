import { JetView } from "webix-jet";

export default class MyFooterView extends JetView {
    config() { return { view: "label", localId: "myStatus", label: "操作を選んでください", height: 45 }; }
    init() {
        // 画面が破棄されると、この購読も解除されます。
        this.on(this.app, "my:status", myText => this.$$("myStatus").setValue(myText));
    }
}
