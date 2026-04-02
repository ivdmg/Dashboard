import type { UiTheme } from "../model/types";
import { UI_THEME_STORAGE_KEY } from "./config";

export const readInitialUiTheme = (): UiTheme => {
  if (typeof window === "undefined") return "light";
  const storedTheme = localStorage.getItem(UI_THEME_STORAGE_KEY);
  if (storedTheme === "dark" || storedTheme === "light") return storedTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};
