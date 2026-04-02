import {
  Users,
  UserCheck,
  UserX,
  Heart,
  GraduationCap,
  Briefcase,
  Calendar,
  TrendingUp,
} from "lucide-react";
import type { DashboardStats } from "@/entities/user/model";
import { CardSkeleton } from "@/shared/ui";
import { cn } from "@/shared/lib/cn";
import type { LucideIcon } from "lucide-react";
import type { DashboardStatsWidgetProps } from "../model/types";
import { formatShareOfTotalLabel } from "../lib/utils";

type KpiCardPresentationProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
};

const KpiCard = ({
  title,
  value,
  subtitle,
  icon: IconComponent,
  iconColor,
  iconBg,
}: KpiCardPresentationProps) => (
  <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4 flex items-start gap-3">
    <div
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-md shrink-0",
        iconBg,
      )}
    >
      <IconComponent className={cn("h-4 w-4", iconColor)} />
    </div>
    <div className="min-w-0">
      <p className="text-xs text-neutral-400">{title}</p>
      <p className="text-xl font-semibold text-neutral-800 dark:text-neutral-100 mt-0.5">
        {value.toLocaleString("ru-RU")}
      </p>
      {subtitle && (
        <p className="text-[11px] text-neutral-400 mt-0.5">{subtitle}</p>
      )}
    </div>
  </div>
);

const kpiSkeletonPlaceholders = [0, 1, 2, 3];

const buildKpiRows = (
  stats: DashboardStats,
): {
  firstRow: KpiCardPresentationProps[];
  secondRow: KpiCardPresentationProps[];
} => {
  const shareLabel = (count: number) =>
    formatShareOfTotalLabel(count, stats.total);

  const firstRow: KpiCardPresentationProps[] = [
    {
      title: "Всего граждан",
      value: stats.total,
      subtitle: `Средний возраст: ${stats.averageAge}`,
      icon: Users,
      iconColor: "text-indigo-600",
      iconBg: "bg-indigo-50 dark:bg-indigo-950/40",
    },
    {
      title: "Активные",
      value: stats.active,
      subtitle: shareLabel(stats.active),
      icon: UserCheck,
      iconColor: "text-emerald-600",
      iconBg: "bg-emerald-50 dark:bg-emerald-950/40",
    },
    {
      title: "Неактивные",
      value: stats.inactive,
      subtitle: shareLabel(stats.inactive),
      icon: UserX,
      iconColor: "text-red-500",
      iconBg: "bg-red-50 dark:bg-red-950/40",
    },
    {
      title: "С семьёй",
      value: stats.withFamily,
      subtitle: shareLabel(stats.withFamily),
      icon: Heart,
      iconColor: "text-pink-500",
      iconBg: "bg-pink-50 dark:bg-pink-950/40",
    },
  ];

  const secondRow: KpiCardPresentationProps[] = [
    {
      title: "С образованием",
      value: stats.withEducation,
      subtitle: shareLabel(stats.withEducation),
      icon: GraduationCap,
      iconColor: "text-amber-600",
      iconBg: "bg-amber-50 dark:bg-amber-950/40",
    },
    {
      title: "Трудоустроены",
      value: stats.employed,
      subtitle: shareLabel(stats.employed),
      icon: Briefcase,
      iconColor: "text-sky-600",
      iconBg: "bg-sky-50 dark:bg-sky-950/40",
    },
    {
      title: "Мужчины",
      value: stats.genderDistribution.male,
      subtitle: shareLabel(stats.genderDistribution.male),
      icon: TrendingUp,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50 dark:bg-blue-950/40",
    },
    {
      title: "Женщины",
      value: stats.genderDistribution.female,
      subtitle: shareLabel(stats.genderDistribution.female),
      icon: Calendar,
      iconColor: "text-violet-600",
      iconBg: "bg-violet-50 dark:bg-violet-950/40",
    },
  ];

  return { firstRow, secondRow };
};

export const KpiCards = ({ stats, isLoading }: DashboardStatsWidgetProps) => {
  if (isLoading || !stats) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiSkeletonPlaceholders.map((skeletonSlotIndex) => (
          <CardSkeleton key={skeletonSlotIndex} />
        ))}
      </div>
    );
  }

  const { firstRow, secondRow } = buildKpiRows(stats);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {firstRow.map((kpiCardDefinition) => (
          <KpiCard key={kpiCardDefinition.title} {...kpiCardDefinition} />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {secondRow.map((kpiCardDefinition) => (
          <KpiCard key={kpiCardDefinition.title} {...kpiCardDefinition} />
        ))}
      </div>
    </div>
  );
};
