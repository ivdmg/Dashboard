import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import { CardTitle, ChartSkeleton } from "@/shared/ui";
import type { DashboardStatsWidgetProps } from "../model/types";
import {
  genderDistributionPieFillColors,
  rechartsLightTooltipContentStyle,
} from "../lib/config";

export const GenderPieChart = ({
  stats,
  isLoading,
}: DashboardStatsWidgetProps) => {
  if (isLoading || !stats) return <ChartSkeleton />;

  const genderChartSlices = [
    { name: "Мужчины", value: stats.genderDistribution.male },
    { name: "Женщины", value: stats.genderDistribution.female },
  ];

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-5">
      <CardTitle>Распределение по полу</CardTitle>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={genderChartSlices}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={2}
            dataKey="value"
            stroke="none"
          >
            {genderChartSlices.map((genderSlice, sliceIndex) => (
              <Cell
                key={genderSlice.name}
                fill={genderDistributionPieFillColors[sliceIndex]}
              />
            ))}
          </Pie>
          <Tooltip contentStyle={rechartsLightTooltipContentStyle} />
          <Legend wrapperStyle={{ fontSize: "13px", color: "#737373" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
