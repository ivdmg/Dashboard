import type { KeyboardEvent, RefObject } from "react";
import { flexRender } from "@tanstack/react-table";
import type { Row } from "@tanstack/react-table";
import { FixedSizeList } from "react-window";
import type { User } from "@/entities/user/model";

type UsersTableVirtualBodyProps = {
  listRef: RefObject<FixedSizeList | null>;
  bodyHeightPx: number;
  rows: Row<User>[];
  rowHeightPx: number;
  onOpenUserProfile: (userId: number) => void;
};

export const UsersTableVirtualBody = ({
  listRef,
  bodyHeightPx,
  rows: renderedRows,
  rowHeightPx,
  onOpenUserProfile,
}: UsersTableVirtualBodyProps) => (
  <FixedSizeList
    ref={listRef}
    height={bodyHeightPx}
    itemCount={renderedRows.length}
    itemSize={rowHeightPx}
    width="100%"
    overscanCount={10}
  >
    {({ index: rowIndex, style: rowPositionStyle }) => {
      const tableRow = renderedRows[rowIndex];

      const onKeyDownHandle = (keyboardEvent: KeyboardEvent<HTMLDivElement>) => {
        if (keyboardEvent.key === "Enter" || keyboardEvent.key === " ") {
          keyboardEvent.preventDefault();
          onOpenUserProfile(tableRow.original.id);
        }
      };

      return (
        <div
          style={rowPositionStyle}
          role="button"
          tabIndex={0}
          className="flex items-center cursor-pointer transition-colors border-b border-neutral-100 dark:border-neutral-800/60 hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
          onClick={() => onOpenUserProfile(tableRow.original.id)}
          onKeyDown={onKeyDownHandle}
        >
          {tableRow.getVisibleCells().map((tableCell) => (
            <div
              key={tableCell.id}
              className="px-4 text-sm text-neutral-700 dark:text-neutral-300 truncate"
              style={{
                width: tableCell.column.getSize(),
                minWidth: tableCell.column.getSize(),
              }}
            >
              {flexRender(
                tableCell.column.columnDef.cell,
                tableCell.getContext(),
              )}
            </div>
          ))}
        </div>
      );
    }}
  </FixedSizeList>
);
