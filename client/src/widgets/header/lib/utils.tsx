import { Moon, Sun } from "lucide-react";
import type { UiTheme } from "@/features/ui";

export const pickThemeToggleIcon = (activeTheme: UiTheme) =>
  activeTheme === "dark" ? (
    <Sun className="h-4 w-4" />
  ) : (
    <Moon className="h-4 w-4" />
  );
