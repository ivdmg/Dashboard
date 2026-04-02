import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { CardTitle, ChartSkeleton } from "@/shared/ui";
import type { DashboardStatsWidgetProps } from "../model/types";
import {
  dashboardCityDistributionBarFill,
  rechartsBarChartTooltipCursorFill,
  rechartsDefaultGridStroke,
  rechartsLightTooltipContentStyle,
} from "../lib/config";

const topCitiesLimit = 10;

export const CityBarChart = ({
  stats,
  isLoading,
}: DashboardStatsWidgetProps) => {
  if (isLoading || !stats) return <ChartSkeleton />;

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-5">
      <CardTitle>Распределение по городам (топ 10)</CardTitle>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart
          data={stats.cityDistribution.slice(0, topCitiesLimit)}
          layout="vertical"
          margin={{ top: 5, right: 16, left: 80, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={rechartsDefaultGridStroke}
          />
          <XAxis type="number" tick={{ fontSize: 12, fill: "#a3a3a3" }} />
          <YAxis
            dataKey="city"
            type="category"
            tick={{ fontSize: 11, fill: "#a3a3a3" }}
            width={75}
          />
          <Tooltip
            contentStyle={rechartsLightTooltipContentStyle}
            cursor={{ fill: rechartsBarChartTooltipCursorFill }}
            shared
          />
          <Bar
            dataKey="count"
            name="Количество"
            fill={dashboardCityDistributionBarFill}
            radius={[0, 3, 3, 0]}
            activeBar={{ fillOpacity: 0.78 }}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
