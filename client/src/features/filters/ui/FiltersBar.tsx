import { Search, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/store";
import {
  setSearch,
  setGender,
  setStatus,
  resetFilters,
} from "../model/actions";
import { Button, Dropdown } from "@/shared/ui";
import { hasActiveUserListFilters } from "../lib/utils";
import {
  selectUserListSearchQuery,
  selectUserListGenderFilter,
  selectUserListStatusFilter,
} from "../model/selectors";
import type { Gender, UserStatus } from "@/entities/user/model";

const genderFilterOptions = [
  { value: "", label: "Все полы" },
  { value: "male", label: "Мужской" },
  { value: "female", label: "Женский" },
];

const statusFilterOptions = [
  { value: "", label: "Все статусы" },
  { value: "active", label: "Активный" },
  { value: "inactive", label: "Неактивный" },
];

export const FiltersBar = () => {
  const dispatch = useAppDispatch();
  const searchQuery = useAppSelector(selectUserListSearchQuery);
  const genderFilter = useAppSelector(selectUserListGenderFilter);
  const statusFilter = useAppSelector(selectUserListStatusFilter);
  const anyFilterApplied = hasActiveUserListFilters(
    searchQuery,
    genderFilter,
    statusFilter,
  );

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative flex-1 min-w-[200px] max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(changeEvent) =>
            dispatch(setSearch(changeEvent.target.value))
          }
          placeholder="Поиск по ФИО, email..."
          className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-500"
        />
      </div>

      <Dropdown
        value={genderFilter}
        onChange={(selectedValue) =>
          dispatch(setGender(selectedValue as Gender | ""))
        }
        options={genderFilterOptions}
        placeholder="Все полы"
        className="w-[140px]"
      />
      <Dropdown
        value={statusFilter}
        onChange={(selectedValue) =>
          dispatch(setStatus(selectedValue as UserStatus | ""))
        }
        options={statusFilterOptions}
        placeholder="Все статусы"
        className="w-[155px]"
      />

      {anyFilterApplied && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => dispatch(resetFilters())}
        >
          <X className="h-3.5 w-3.5" /> Сбросить
        </Button>
      )}
    </div>
  );
};
