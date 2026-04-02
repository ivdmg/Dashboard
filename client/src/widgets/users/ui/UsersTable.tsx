import { useMemo, useCallback, useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useReactTable, getCoreRowModel, createColumnHelper } from "@tanstack/react-table";
import type { SortingState, Updater } from "@tanstack/react-table";
import { FixedSizeList } from "react-window";
import type { User } from "@/entities/user/model";
import { Badge } from "@/shared/ui";
import type { UsersTableProps } from "../model/types";
import { formatUserTableDateCell } from "../lib/utils";
import { UsersTableHeader } from "./UsersTableHeader";
import { UsersTablePagination } from "./UsersTablePagination";
import { UsersTableVirtualBody } from "./UsersTableVirtualBody";

const virtualizedUserRowHeightPx = 44;

const userTableHeaderRowHeightPx = 40;

const userColumnHelper = createColumnHelper<User>();

const userTableColumnDefinitions = [
  userColumnHelper.accessor(
    (userRow) =>
      `${userRow.lastName} ${userRow.firstName} ${userRow.middleName}`,
    { id: "lastName", header: "ФИО", size: 280 },
  ),
  userColumnHelper.accessor("dateOfBirth", {
    header: "Дата рождения",
    cell: (cellContext) => formatUserTableDateCell(cellContext.getValue()),
    size: 130,
  }),
  userColumnHelper.accessor("gender", {
    header: "Пол",
    cell: (cellContext) => (cellContext.getValue() === "male" ? "Муж" : "Жен"),
    size: 70,
  }),
  userColumnHelper.accessor("email", { header: "Email", size: 220 }),
  userColumnHelper.accessor("phone", { header: "Телефон", size: 150 }),
  userColumnHelper.accessor("address.city", {
    id: "address.city",
    header: "Город",
    size: 140,
  }),
  userColumnHelper.accessor("status", {
    header: "Статус",
    cell: (cellContext) => (
      <Badge
        variant={cellContext.getValue() === "active" ? "success" : "danger"}
      >
        {cellContext.getValue() === "active" ? "Активный" : "Неактивный"}
      </Badge>
    ),
    size: 130,
  }),
];

export const UsersTable = ({
  data: userRows,
  total: totalUserCount,
  page: currentPageNumber,
  limit: usersPerPage,
  sortField: activeSortColumnId,
  sortOrder: activeSortDirection,
  onPageChange,
  onSortChange,
}: UsersTableProps) => {
  const navigate = useNavigate();
  const virtualListRef = useRef<FixedSizeList>(null);
  const tableScrollContainerRef = useRef<HTMLDivElement>(null);
  const [virtualListBodyHeightPx, setVirtualListBodyHeightPx] = useState(400);

  useEffect(() => {
    const scrollContainerElement = tableScrollContainerRef.current;
    if (!scrollContainerElement) return;
    const resizeObserver = new ResizeObserver(([sizeEntry]) => {
      const availableBodyHeight =
        sizeEntry.contentRect.height - userTableHeaderRowHeightPx;
      setVirtualListBodyHeightPx(Math.max(availableBodyHeight, 200));
    });
    resizeObserver.observe(scrollContainerElement);
    return () => resizeObserver.disconnect();
  }, []);

  const tanStackSortingState: SortingState = useMemo(
    () =>
      activeSortColumnId
        ? [{ id: activeSortColumnId, desc: activeSortDirection === "desc" }]
        : [],
    [activeSortColumnId, activeSortDirection],
  );

  const handleSortingChange = useCallback(
    (sortingUpdater: Updater<SortingState>) => {
      const nextSortingState =
        typeof sortingUpdater === "function"
          ? sortingUpdater(tanStackSortingState)
          : sortingUpdater;
      if (nextSortingState.length > 0) {
        const primarySort = nextSortingState[0];
        onSortChange(primarySort.id, primarySort.desc ? "desc" : "asc");
      }
    },
    [onSortChange, tanStackSortingState],
  );

  const tableInstance = useReactTable({
    data: userRows,
    columns: userTableColumnDefinitions,
    state: { sorting: tanStackSortingState },
    onSortingChange: handleSortingChange,
    getCoreRowModel: getCoreRowModel(),
    manualSorting: true,
    enableSortingRemoval: false,
  });

  const renderedRows = tableInstance.getRowModel().rows;
  const totalPageCount = Math.ceil(totalUserCount / usersPerPage);
  const openUserProfile = useCallback(
    (userId: number) => navigate(`/users/${userId}`),
    [navigate],
  );

  return (
    <div className="flex flex-col flex-1 min-h-0 gap-3">
      <div
        ref={tableScrollContainerRef}
        className="flex-1 min-h-0 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden"
      >
        <div className="overflow-x-auto h-full">
          <UsersTableHeader
            table={tableInstance}
            headerRowHeightPx={userTableHeaderRowHeightPx}
          />
          <UsersTableVirtualBody
            listRef={virtualListRef}
            bodyHeightPx={virtualListBodyHeightPx}
            rows={renderedRows}
            rowHeightPx={virtualizedUserRowHeightPx}
            onOpenUserProfile={openUserProfile}
          />
        </div>
      </div>

      <UsersTablePagination
        currentPageNumber={currentPageNumber}
        usersPerPage={usersPerPage}
        totalUserCount={totalUserCount}
        totalPageCount={totalPageCount}
        onPageChange={onPageChange}
      />
    </div>
  );
};
