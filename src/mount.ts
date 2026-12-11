import { createApp, type Component } from "vue";
import "@fontsource-variable/google-sans-flex/standard.css";
import "./styles/colors.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/curtain.css";
import { initCurtain } from "./curtain";

export function mountPage(page: Component) {
  createApp(page).mount("#app");
  initCurtain();
}
