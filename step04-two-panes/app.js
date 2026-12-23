import { JetApp } from "webix-jet";
import MyLayoutView from "./views/layout.js";

const myViews = { layout: MyLayoutView };
webix.ready(() => {
    const myApp = new JetApp({ start: "/layout", views: myViewName => myViews[myViewName] });
    myApp.render();
});
