import type { LucideIcon } from "lucide-react";

export type SidebarNavigationItem = {
  readonly to: string;
  readonly label: string;
  readonly icon: LucideIcon;
  readonly end: boolean;
};
