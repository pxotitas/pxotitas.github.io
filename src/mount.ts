import { createApp, type Component } from "vue";
import "./styles/tokens.css";
import "./styles/base.css";

export function mountPage(page: Component) {
  createApp(page).mount("#app");
}
