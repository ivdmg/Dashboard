import type { DashboardStats } from "@/entities/user/model";

export type DashboardStatsWidgetProps = {
  stats?: DashboardStats;
  isLoading: boolean;
};
