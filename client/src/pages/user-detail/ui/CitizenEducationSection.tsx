import { GraduationCap } from "lucide-react";
import { CardTitle } from "@/shared/ui";
import { citizenDetailSectionCardClassName } from "../lib/sectionCardClassName";
import type { EducationRecordsSectionProps } from "../model/types";

export const CitizenEducationSection = ({
  records,
}: EducationRecordsSectionProps) => (
  <div className={citizenDetailSectionCardClassName}>
    <CardTitle className="flex items-center gap-1.5">
      <GraduationCap className="h-3.5 w-3.5" /> Образование
    </CardTitle>
    {!records.length ? (
      <p className="text-sm text-neutral-400">Нет данных</p>
    ) : (
      <div className="space-y-2">
        {records.map((educationRecord) => (
          <div
            key={educationRecord.id}
            className="py-2 border-b border-neutral-100 dark:border-neutral-800 last:border-0"
          >
            <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              {educationRecord.institution}
            </p>
            <p className="text-xs text-neutral-400 mt-0.5">
              {educationRecord.degree} · {educationRecord.specialization}
            </p>
            <p className="text-xs text-neutral-400">
              {educationRecord.yearStart}–{educationRecord.yearEnd}
            </p>
          </div>
        ))}
      </div>
    )}
  </div>
);
