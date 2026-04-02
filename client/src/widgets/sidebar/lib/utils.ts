import { LayoutDashboard, Users } from "lucide-react";
import type { SidebarNavigationItem } from "../model/types";

const mainSidebarNavigationItems = [
  { to: "/", label: "Дашборд", icon: LayoutDashboard, end: true },
  { to: "/users", label: "Картотека", icon: Users, end: false },
] as const;

export const getSidebarNavigationItems = (): SidebarNavigationItem[] => [
  ...mainSidebarNavigationItems,
];
