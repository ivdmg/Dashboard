import { useGetStatsQuery } from "@/entities/user";

export const useDashboardStatsQueryState = () => {
  const statsQueryResult = useGetStatsQuery();

  return {
    dashboardStats: statsQueryResult.data,
    isDashboardStatsLoading: statsQueryResult.isLoading,
    isDashboardStatsError: statsQueryResult.isError,
    refetchDashboardStats: statsQueryResult.refetch,
  };
};
