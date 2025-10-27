import Vue from "vue";
import App from "@/App.vue";
import router from "@/router";
import plugins from "@/plugins";
import { i18n } from "@/translations";
import vueHeadful from "vue-headful";

// fbq
Vue.prototype.$fbq = window.fbq;

// change whatsAppNo
Vue.component("vue-headful", vueHeadful);
//window.whatsAppNo = 'https://wa.me/+96596000170?text=';
window.whatsAppNo = "https://wa.me/+96596000170?text=";

/* Copy to Clipboard */
import VueClipboard from "vue-clipboard2";
VueClipboard.config.autoSetContainer = true; // add this line
Vue.use(VueClipboard);
/* End Copy to Clipboard */

// baseURL
window.baseURL = process.env.VUE_APP_baseURL;
// window.baseURL = "https://api.childrensheart.org.kw/v1";
Vue.config.productionTip = false;

// Initialize the pixel code here
// fbq('init', 'your-pixel-id');
// Replace 'your-pixel-id' with your actual pixel ID

// Track page views on route changes
router.afterEach((to) => {
  if (window.gtag) {
    window.gtag("config", "G-8PX8TSG7YV", { page_path: to.fullPath });
  }
});

new Vue({
  i18n,
  plugins,
  router,
  render: (h) => h(App),
}).$mount("#app");
