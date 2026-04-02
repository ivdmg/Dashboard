import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { buildVisiblePaginationLabels } from "../lib/utils";

type UsersTablePaginationProps = {
  currentPageNumber: number;
  usersPerPage: number;
  totalUserCount: number;
  totalPageCount: number;
  onPageChange: (nextPage: number) => void;
};

export const UsersTablePagination = ({
  currentPageNumber,
  usersPerPage,
  totalUserCount,
  totalPageCount,
  onPageChange,
}: UsersTablePaginationProps) => (
  <div className="flex items-center justify-between text-sm shrink-0">
    <span className="text-neutral-400">
      {(currentPageNumber - 1) * usersPerPage + 1}–
      {Math.min(currentPageNumber * usersPerPage, totalUserCount)} из{" "}
      {totalUserCount.toLocaleString("ru-RU")}
    </span>
    <div className="flex items-center gap-1">
      <button
        type="button"
        disabled={currentPageNumber <= 1}
        onClick={() => onPageChange(currentPageNumber - 1)}
        className="p-1.5 rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
      >
        <ChevronLeft className="h-4 w-4 text-neutral-400" />
      </button>
      {buildVisiblePaginationLabels(currentPageNumber, totalPageCount).map(
        (pageLabel, labelIndex) =>
          pageLabel === "..." ? (
            <span
              key={`ellipsis-${labelIndex}`}
              className="px-1 text-neutral-400"
            >
              …
            </span>
          ) : (
            <button
              type="button"
              key={pageLabel}
              onClick={() => onPageChange(pageLabel as number)}
              className={cn(
                "h-8 w-8 rounded-md text-sm font-medium transition-colors",
                pageLabel === currentPageNumber
                  ? "bg-indigo-600 text-white"
                  : "border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800",
              )}
            >
              {pageLabel}
            </button>
          ),
      )}
      <button
        type="button"
        disabled={currentPageNumber >= totalPageCount}
        onClick={() => onPageChange(currentPageNumber + 1)}
        className="p-1.5 rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
      >
        <ChevronRight className="h-4 w-4 text-neutral-400" />
      </button>
    </div>
  </div>
);
