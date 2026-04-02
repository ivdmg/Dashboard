import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { CardTitle, ChartSkeleton } from "@/shared/ui";
import type { DashboardStatsWidgetProps } from "../model/types";
import {
  dashboardPrimaryIndigoFill,
  rechartsDefaultGridStroke,
  rechartsLightTooltipContentStyle,
  registrationAreaChartGradientId,
} from "../lib/config";
import { formatRegistrationMonthAxisLabel } from "../lib/utils";

export const RegistrationChart = ({
  stats,
  isLoading,
}: DashboardStatsWidgetProps) => {
  if (isLoading || !stats) return <ChartSkeleton />;

  const registrationSeries = stats.monthlyRegistrations.map((monthPoint) => ({
    ...monthPoint,
    label: formatRegistrationMonthAxisLabel(monthPoint.month),
  }));

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-5">
      <CardTitle>Динамика регистрации</CardTitle>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart
          data={registrationSeries}
          margin={{ top: 5, right: 16, left: 0, bottom: 5 }}
        >
          <defs>
            <linearGradient
              id={registrationAreaChartGradientId}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor={dashboardPrimaryIndigoFill}
                stopOpacity={0.15}
              />
              <stop
                offset="95%"
                stopColor={dashboardPrimaryIndigoFill}
                stopOpacity={0}
              />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={rechartsDefaultGridStroke}
          />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#a3a3a3" }} />
          <YAxis tick={{ fontSize: 12, fill: "#a3a3a3" }} />
          <Tooltip contentStyle={rechartsLightTooltipContentStyle} />
          <Area
            type="monotone"
            dataKey="count"
            name="Регистрации"
            stroke={dashboardPrimaryIndigoFill}
            strokeWidth={1.5}
            fill={`url(#${registrationAreaChartGradientId})`}
            dot={{ r: 2.5, fill: dashboardPrimaryIndigoFill, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
