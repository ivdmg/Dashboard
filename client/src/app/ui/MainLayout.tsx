import { Outlet } from "react-router-dom";
import { Sidebar } from "@/widgets/sidebar";
import { useAppSelector } from "@/app/store";
import { selectSidebarCollapsed } from "@/features/ui";
import { cn } from "@/shared/lib/cn";
import { pickMainContentMarginClass } from "../lib/utils";

export const MainLayout = () => {
  const isSidebarCollapsed = useAppSelector(selectSidebarCollapsed);
  const mainAreaMarginClass = pickMainContentMarginClass(isSidebarCollapsed);

  return (
    <div className="h-screen flex bg-neutral-50 dark:bg-neutral-950 overflow-hidden">
      <Sidebar />
      <main
        className={cn(
          "flex-1 flex flex-col overflow-hidden transition-all duration-200",
          mainAreaMarginClass,
        )}
      >
        <Outlet />
      </main>
    </div>
  );
};
