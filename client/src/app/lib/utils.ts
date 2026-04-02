import { cn } from "@/shared/lib/cn";

export const pickMainContentMarginClass = (
  isSidebarCollapsed: boolean,
): string =>
  cn(
    isSidebarCollapsed
      ? "ml-16"
      : "ml-56",
  );
