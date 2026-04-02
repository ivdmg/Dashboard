import { Briefcase } from "lucide-react";
import { CardTitle, Badge } from "@/shared/ui";
import { formatShortDateRu } from "../lib/formatShortDateRu";
import { citizenDetailSectionCardClassName } from "../lib/sectionCardClassName";
import type { WorkRecordsSectionProps } from "../model/types";

export const CitizenWorkHistorySection = ({
  records,
}: WorkRecordsSectionProps) => (
  <div className={citizenDetailSectionCardClassName}>
    <CardTitle className="flex items-center gap-1.5">
      <Briefcase className="h-3.5 w-3.5" /> Трудовая деятельность
    </CardTitle>
    {!records.length ? (
      <p className="text-sm text-neutral-400">Нет данных</p>
    ) : (
      <div className="space-y-2">
        {records.map((workRecord) => (
          <div
            key={workRecord.id}
            className="py-2 border-b border-neutral-100 dark:border-neutral-800 last:border-0"
          >
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                {workRecord.company}
              </p>
              {workRecord.isCurrentJob && (
                <Badge variant="success">Текущее</Badge>
              )}
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">
              {workRecord.position} · {workRecord.department}
            </p>
            <p className="text-xs text-neutral-400">
              {formatShortDateRu(workRecord.startDate)} —{" "}
              {workRecord.endDate
                ? formatShortDateRu(workRecord.endDate)
                : "наст. время"}
            </p>
          </div>
        ))}
      </div>
    )}
  </div>
);
