import { flexRender } from "@tanstack/react-table";
import type { Table } from "@tanstack/react-table";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import type { User } from "@/entities/user/model";

type UsersTableHeaderProps = {
  table: Table<User>;
  headerRowHeightPx: number;
};

export const UsersTableHeader = ({
  table,
  headerRowHeightPx,
}: UsersTableHeaderProps) => (
  <div
    className="flex items-center border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900"
    style={{ height: headerRowHeightPx }}
  >
    {table.getHeaderGroups().map((headerGroup) =>
      headerGroup.headers.map((headerCell) => (
        <div
          key={headerCell.id}
          className="px-4 py-2.5"
          style={{
            width: headerCell.getSize(),
            minWidth: headerCell.getSize(),
          }}
        >
          {headerCell.isPlaceholder ? null : (
            <button
              type="button"
              className="flex items-center gap-1 text-xs font-medium text-neutral-400 uppercase tracking-wider hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
              onClick={headerCell.column.getToggleSortingHandler()}
            >
              {flexRender(
                headerCell.column.columnDef.header,
                headerCell.getContext(),
              )}
              {headerCell.column.getIsSorted() === "asc" ? (
                <ArrowUp className="h-3 w-3 text-indigo-500" />
              ) : headerCell.column.getIsSorted() === "desc" ? (
                <ArrowDown className="h-3 w-3 text-indigo-500" />
              ) : (
                <ArrowUpDown className="h-3 w-3 opacity-25" />
              )}
            </button>
          )}
        </div>
      )),
    )}
  </div>
);
