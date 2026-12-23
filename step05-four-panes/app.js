import { JetApp } from "webix-jet";
import MyLayoutView from "./views/layout.js";
import MyListView from "./views/list.js";
import MyAboutView from "./views/about.js";

// URLの名前と、自分たちで作ったViewの対応表です。
const myViews = { layout: MyLayoutView, list: MyListView, about: MyAboutView };

webix.ready(() => {
    const myApp = new JetApp({
        start: "/layout/list",
        views: myViewName => myViews[myViewName]
    });
    myApp.render();
});
