import { JetApp } from "webix-jet";
import MyLayoutView from "./views/layout.js";
import MyHomeView from "./views/home.js";
import MyAboutView from "./views/about.js";

// このアプリで使う画面名と、自分たちで作った画面クラスの対応表です。
const myViews = {
        layout: MyLayoutView,
        home: MyHomeView,
        about: MyAboutView
};

webix.ready(() => {
    const myApp = new JetApp({
        start: "/layout/home",
        // Jetが画面名を受け取ったとき、対応する画面クラスを返します。
        views: myViewName => myViews[myViewName]
    });
    myApp.render();
});
