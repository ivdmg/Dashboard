import { useAppSelector } from "@/app/store";
import {
  selectUserListGenderFilter,
  selectUserListPage,
  selectUserListPageSize,
  selectUserListSearchQuery,
  selectUserListSortField,
  selectUserListSortOrder,
  selectUserListStatusFilter,
} from "@/features/filters";
import { useDebounce } from "@/shared/hooks/useDebounce";

export const useUsersListPageState = () => {
  const rawSearchQuery = useAppSelector(selectUserListSearchQuery);
  const genderFilter = useAppSelector(selectUserListGenderFilter);
  const statusFilter = useAppSelector(selectUserListStatusFilter);
  const currentPage = useAppSelector(selectUserListPage);
  const pageSize = useAppSelector(selectUserListPageSize);
  const sortFieldKey = useAppSelector(selectUserListSortField);
  const sortDirection = useAppSelector(selectUserListSortOrder);

  const debouncedSearchQuery = useDebounce(rawSearchQuery, 400);

  return {
    genderFilter,
    statusFilter,
    currentPage,
    pageSize,
    sortFieldKey,
    sortDirection,
    debouncedSearchQuery,
  };
};
