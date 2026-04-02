import { Header } from "@/widgets/header";
import { useGetUsersQuery } from "@/entities/user";
import { useAppDispatch } from "@/app/store";
import { FiltersBar, setPage, setSort } from "@/features/filters";
import { UsersTable } from "@/widgets/users";
import { ErrorMessage, TableSkeleton } from "@/shared/ui";
import { useUsersListPageState } from "../model/useUsersListPageState";
import { buildUsersListQueryParams } from "../lib/buildUsersListQueryParams";

export const UsersPage = () => {
  const dispatch = useAppDispatch();
  const usersListPageState = useUsersListPageState();

  const {
    data: paginatedUsersResponse,
    isLoading: isUserListLoading,
    isError: isUserListError,
    refetch: refetchUserList,
  } = useGetUsersQuery(buildUsersListQueryParams(usersListPageState));

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header title="Картотека граждан" />
      <div className="px-6 pt-5 pb-2">
        <FiltersBar />
      </div>
      <div className="flex-1 flex flex-col overflow-hidden px-6 pb-4">
        {isUserListError ? (
          <ErrorMessage
            message="Не удалось загрузить список граждан"
            onRetry={refetchUserList}
          />
        ) : isUserListLoading ? (
          <TableSkeleton rows={12} />
        ) : paginatedUsersResponse ? (
          <UsersTable
            data={paginatedUsersResponse.data}
            total={paginatedUsersResponse.total}
            page={usersListPageState.currentPage}
            limit={usersListPageState.pageSize}
            sortField={usersListPageState.sortFieldKey}
            sortOrder={usersListPageState.sortDirection}
            onPageChange={(nextPage) => dispatch(setPage(nextPage))}
            onSortChange={(nextSortField, nextSortOrder) =>
              dispatch(setSort({ field: nextSortField, order: nextSortOrder }))
            }
          />
        ) : null}
      </div>
    </div>
  );
};
