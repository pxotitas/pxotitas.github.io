import { ref } from "vue";

export type Theme = "light" | "dark";

export const THEME_KEY = "pxotitas:theme";

const read = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export const theme = ref<Theme>(read());

export function applyTheme(next: Theme) {
  if (next === "dark") document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;
  theme.value = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    /* storage can be unavailable */
  }
}
