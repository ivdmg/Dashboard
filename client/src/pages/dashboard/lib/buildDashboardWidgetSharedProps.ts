import type { DashboardStats } from "@/entities/user/model";

export const buildDashboardWidgetSharedProps = (
  dashboardStats: DashboardStats | undefined,
  isDashboardStatsLoading: boolean,
) => ({
  stats: dashboardStats,
  isLoading: isDashboardStatsLoading,
});
