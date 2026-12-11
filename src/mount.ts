import { createApp, type Component } from "vue";
import "@fontsource-variable/google-sans-flex/standard.css";
import "./styles/colors.css";
import "./styles/tokens.css";
import "./styles/base.css";

export function mountPage(page: Component) {
  createApp(page).mount("#app");
}
