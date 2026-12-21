/*
[INPUT]: Vue、App.vue 与 style.css
[OUTPUT]: 挂载首页
[POS]: 浏览器入口
[PROTOCOL]: Update this header on change, then check AGENTS.md
*/
import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";
createApp(App).mount("#app");
