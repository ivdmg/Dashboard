import { Menu } from "lucide-react";
import { useTheme } from "@/features/ui";
import { useAppDispatch } from "@/app/store";
import { toggleSidebar } from "@/features/ui";
import type { HeaderProps } from "../model/types";
import { pickThemeToggleIcon } from "../lib/utils";

export const Header = ({ title: pageTitle }: HeaderProps) => {
  const { theme: activeColorTheme, toggle: toggleColorTheme } = useTheme();
  const dispatch = useAppDispatch();

  return (
    <header className="sticky top-0 z-20 h-14 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => dispatch(toggleSidebar())}
          className="lg:hidden p-1.5 rounded-md text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
          {pageTitle}
        </h1>
      </div>
      <button
        type="button"
        onClick={toggleColorTheme}
        className="p-1.5 rounded-md text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        aria-label={"Переключить тему"}
      >
        {pickThemeToggleIcon(activeColorTheme)}
      </button>
    </header>
  );
};
