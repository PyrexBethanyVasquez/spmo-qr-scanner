import { createRouter, createWebHistory } from "vue-router";
import HeroPage from "../components/HeroPageView.vue";
import LoginPage from "../views/LoginPage.vue";
import HomePage from "../views/HomePage.vue";

const routes = [
  { path: "/", name: "Hero", component: HeroPage,
   
   },
   { path: "/home", name: "Home", component: HomePage,
    meta: { showBottomNav: true } 
   },
  { path: "/login", name: "Login", component: LoginPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
