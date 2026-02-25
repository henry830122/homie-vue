import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

// 全域 CSS（等下第 4 步會搬）
import "./assets/css/reset.css";
import "./assets/css/slick.css";
import "./assets/css/style.css";
import "./assets/css/animate.css";

createApp(App).use(router).mount("#app");