import { FileText, MapPin, Phone, Mail } from "lucide-react";
import { Badge } from "@/shared/ui";
import type { User } from "@/entities/user/model";
import { citizenDetailSectionCardClassName } from "../lib/sectionCardClassName";

type CitizenProfileSummaryBannerProps = { citizenProfile: User };

export const CitizenProfileSummaryBanner = ({
  citizenProfile,
}: CitizenProfileSummaryBannerProps) => (
  <div
    className={`${citizenDetailSectionCardClassName} flex flex-col sm:flex-row items-start sm:items-center gap-4`}
  >
    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800 shrink-0">
      <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
        {citizenProfile.firstName[0]}
        {citizenProfile.lastName[0]}
      </span>
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2 flex-wrap">
        <h2 className="text-base font-semibold text-neutral-800 dark:text-neutral-100">
          {citizenProfile.lastName} {citizenProfile.firstName}{" "}
          {citizenProfile.middleName}
        </h2>
        <Badge
          variant={citizenProfile.status === "active" ? "success" : "danger"}
        >
          {citizenProfile.status === "active" ? "Активный" : "Неактивный"}
        </Badge>
      </div>
      <div className="flex flex-wrap gap-4 mt-1.5 text-xs text-neutral-400">
        <span className="flex items-center gap-1">
          <Mail className="h-3 w-3" /> {citizenProfile.email}
        </span>
        <span className="flex items-center gap-1">
          <Phone className="h-3 w-3" /> {citizenProfile.phone}
        </span>
        <span className="flex items-center gap-1">
          <MapPin className="h-3 w-3" /> {citizenProfile.address.city}
        </span>
        <span className="flex items-center gap-1">
          <FileText className="h-3 w-3" /> ID: {citizenProfile.id}
        </span>
      </div>
    </div>
  </div>
);
