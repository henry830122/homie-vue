import { createRouter, createWebHistory } from "vue-router";

import Home from "../views/Home.vue";
import About from "../views/About.vue";
import News from "../views/News.vue";
import ProductList from "../views/ProductList.vue";
import ProductInfo from "../views/ProductInfo.vue";
import Contact from "../views/Contact.vue";
import ShopInfo from "../views/ShopInfo.vue";

const routes = [
  { path: "/", name: "home", component: Home },
  { path: "/news", name: "news", component: News },
  { path: "/products", name: "products", component: ProductList },
  { path: "/product/:id?", name: "product", component: ProductInfo }, // 先不做資料也能進
  { path: "/about", name: "about", component: About },
  { path: "/contact", name: "contact", component: Contact },
  { path: "/shop", name: "shop", component: ShopInfo },
];

export default createRouter({
  history: createWebHistory(),
  routes,
  // 切頁回到頂端
  scrollBehavior() {
    return { top: 0 };
  },
});