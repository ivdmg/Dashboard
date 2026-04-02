import { Header } from "@/widgets/header";
import {
  KpiCards,
  GenderPieChart,
  AgeBarChart,
  RegistrationChart,
  CityBarChart,
} from "@/widgets/dashboard";
import { ErrorMessage } from "@/shared/ui";
import { useDashboardStatsQueryState } from "../model/useDashboardStatsQueryState";
import { buildDashboardWidgetSharedProps } from "../lib/buildDashboardWidgetSharedProps";

export const DashboardPage = () => {
  const {
    dashboardStats,
    isDashboardStatsLoading,
    isDashboardStatsError,
    refetchDashboardStats,
  } = useDashboardStatsQueryState();

  const dashboardWidgetSharedProps = buildDashboardWidgetSharedProps(
    dashboardStats,
    isDashboardStatsLoading,
  );

  return (
    <div className="h-full overflow-y-auto">
      <Header title={"Дашборд"} />
      <div className="p-6 space-y-6">
        {isDashboardStatsError ? (
          <ErrorMessage
            message="Не удалось загрузить статистику"
            onRetry={refetchDashboardStats}
          />
        ) : (
          <>
            <KpiCards {...dashboardWidgetSharedProps} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <GenderPieChart {...dashboardWidgetSharedProps} />
              <AgeBarChart {...dashboardWidgetSharedProps} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RegistrationChart {...dashboardWidgetSharedProps} />
              <CityBarChart {...dashboardWidgetSharedProps} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};
