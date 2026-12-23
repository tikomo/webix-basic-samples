import { JetView } from "webix-jet";
import MyHeaderView from "./header.js";
import MyMenuView from "./menu.js";
import MyFooterView from "./footer.js";

export default class MyLayoutView extends JetView {
    config() {
        // 上・左・下は別ファイルのView。右だけURLに合わせて切り替えます。
        return { rows: [
            MyHeaderView,
            { cols: [ MyMenuView, { $subview: true } ] },
            MyFooterView
        ] };
    }
}
