import { NavLink } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { useAppDispatch, useAppSelector } from "@/app/store";
import { selectSidebarCollapsed, toggleSidebar } from "@/features/ui";
import { getSidebarNavigationItems } from "../lib/utils";

export const Sidebar = () => {
  const isSidebarCollapsed = useAppSelector(selectSidebarCollapsed);
  const dispatch = useAppDispatch();
  const navigationItems = getSidebarNavigationItems();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-30 h-screen bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 flex flex-col transition-all duration-200",
        isSidebarCollapsed ? "w-16" : "w-56",
      )}
    >
      <div
        className={cn(
          "h-14 flex items-center border-b border-neutral-200 dark:border-neutral-800 px-4",
          isSidebarCollapsed ? "justify-center" : "gap-2.5",
        )}
      >
        <div className="flex h-7 w-7 items-center justify-center rounded bg-indigo-600 text-white text-[10px] font-semibold shrink-0">
          КГ
        </div>
        {!isSidebarCollapsed && (
          <span className="font-semibold text-sm text-neutral-800 dark:text-neutral-200 truncate">
            Картотека
          </span>
        )}
      </div>

      <nav className="flex-1 px-2 py-3 space-y-0.5">
        {navigationItems.map((navigationItem) => {
          const IconComponent = navigationItem.icon;
          return (
            <NavLink
              key={navigationItem.to}
              to={navigationItem.to}
              end={navigationItem.end}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isSidebarCollapsed && "justify-center",
                  isActive
                    ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400"
                    : "text-neutral-500 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-neutral-700 dark:hover:text-neutral-300",
                )
              }
            >
              <IconComponent className="h-4 w-4 shrink-0" />
              {!isSidebarCollapsed && <span>{navigationItem.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="px-2 pb-3">
        <button
          type="button"
          onClick={() => dispatch(toggleSidebar())}
          className="w-full flex items-center justify-center h-8 rounded-md text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
        >
          {isSidebarCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>
    </aside>
  );
};
