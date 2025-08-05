import HomePage from "@/components/Home/HomePage.vue";
import contact from "@/components/Home/contact.vue";
import { createRouter, createWebHistory } from "vue-router";
import PorductList from "@/components/Product/ProductList.vue";
import ProductDetail from "@/components/Product/ProductDetail.vue";
import Login from "@/components//Authentication/Login.vue";
import { createRouter, createWebHistory } from "vue-router";

function isAdmin() {
  const isAdmin = false;
  if (isAdmin) {
    return true;
  }

  return false;
}

function isAuthenticated() {
  const isAuthenticated = true;
  if (isAuthenticated) {
    return true;
  }

  return false;
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: HomePage, name: "home" },
    { path: "/contact-us", component: contact, name: "contact" },
    { path: "/contact", redirect: { name: "contact" } },
    {
      path: "/ProductList",
      component: ProductList,
      name: "prductlist",
      beforeEnter: [isAdmin, isAuthenticated],
    },

    { path: "/Login", component: Login, name: "Login" },

    {
      path: "/product/:productid/:categoryId?",
      component: ProductDetail,
      name: "productDetails",
      props: true,
    },
    { path: "/product", component: ProductDetail },
  ],
});

router.beforeEach((to, from) => {
  console.log("Global Before Each");
  // check if user is authenticated
  // if not redirect to login page
  const isAuthenticated = true;

  if (to.name == "home") {
    return true;
  }
  if (!isAuthenticated && to.name !== "login") {
    return { name: "login" };
  }
  return true;
});

export default router;
