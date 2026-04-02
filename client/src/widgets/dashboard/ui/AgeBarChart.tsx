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
  dashboardPrimaryIndigoFill,
  rechartsBarChartTooltipCursorFill,
  rechartsDefaultGridStroke,
  rechartsLightTooltipContentStyle,
} from "../lib/config";

export const AgeBarChart = ({
  stats,
  isLoading,
}: DashboardStatsWidgetProps) => {
  if (isLoading || !stats) return <ChartSkeleton />;

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-5">
      <CardTitle>Возрастные группы</CardTitle>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart
          data={stats.ageGroups}
          margin={{ top: 5, right: 16, left: 0, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={rechartsDefaultGridStroke}
          />
          <XAxis dataKey="group" tick={{ fontSize: 12, fill: "#a3a3a3" }} />
          <YAxis tick={{ fontSize: 12, fill: "#a3a3a3" }} />
          <Tooltip
            contentStyle={rechartsLightTooltipContentStyle}
            cursor={{ fill: rechartsBarChartTooltipCursorFill }}
            shared
          />
          <Bar
            dataKey="count"
            name="Количество"
            fill={dashboardPrimaryIndigoFill}
            radius={[3, 3, 0, 0]}
            activeBar={{ fillOpacity: 0.78 }}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
