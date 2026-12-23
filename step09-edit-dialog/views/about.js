import { JetView } from "webix-jet";

export default class MyAboutView extends JetView {
    config() {
        return { rows: [
            { template: "案内", type: "header" },
            { template: "右ペインだけが案内に切り替わりました。" }
        ] };
    }
}
