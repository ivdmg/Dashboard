import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/store";
import { UI_THEME_STORAGE_KEY } from "./config";
import { toggleTheme } from "../model/actions";
import { selectUiTheme } from "../model/selectors";

export const useTheme = () => {
  const activeColorTheme = useAppSelector(selectUiTheme);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const documentRoot = document.documentElement;
    if (activeColorTheme === "dark") {
      documentRoot.classList.add("dark");
    } else {
      documentRoot.classList.remove("dark");
    }
    localStorage.setItem(UI_THEME_STORAGE_KEY, activeColorTheme);
  }, [activeColorTheme]);

  return { theme: activeColorTheme, toggle: () => dispatch(toggleTheme()) };
};
