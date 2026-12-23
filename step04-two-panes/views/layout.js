import { JetView } from "webix-jet";

export default class MyLayoutView extends JetView {
    config() {
        // colsはWebixの設定です。左から右へ画面部品を並べます。
        return { cols: [
            { template: "左ペイン：メニューの場所", width: 240 },
            { template: "右ペイン：画面の場所" }
        ] };
    }
}
