import { Users as UsersIcon } from "lucide-react";
import { CardTitle } from "@/shared/ui";
import { formatShortDateRu } from "../lib/formatShortDateRu";
import { citizenDetailSectionCardClassName } from "../lib/sectionCardClassName";
import type { FamilyMembersSectionProps } from "../model/types";

export const CitizenFamilyMembersSection = ({
  members,
}: FamilyMembersSectionProps) => (
  <div className={citizenDetailSectionCardClassName}>
    <CardTitle className="flex items-center gap-1.5">
      <UsersIcon className="h-3.5 w-3.5" /> Члены семьи
    </CardTitle>
    {!members.length ? (
      <p className="text-sm text-neutral-400">Нет данных</p>
    ) : (
      <div className="space-y-2">
        {members.map((familyMember) => (
          <div
            key={familyMember.id}
            className="py-2 border-b border-neutral-100 dark:border-neutral-800 last:border-0"
          >
            <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              {familyMember.lastName} {familyMember.firstName}{" "}
              {familyMember.middleName}
            </p>
            <p className="text-xs text-neutral-400 mt-0.5">
              {familyMember.relation} ·{" "}
              {formatShortDateRu(familyMember.dateOfBirth)}
            </p>
            <p className="text-xs text-neutral-400">{familyMember.phone}</p>
          </div>
        ))}
      </div>
    )}
  </div>
);
