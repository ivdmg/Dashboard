import type {
  Gender,
  UserStatus,
  UsersQueryParams,
} from "@/entities/user/model";

type UsersListFilterSnapshot = {
  currentPage: number;
  pageSize: number;
  sortFieldKey: string;
  sortDirection: "asc" | "desc";
  debouncedSearchQuery: string;
  genderFilter: Gender | "";
  statusFilter: UserStatus | "";
};

export const buildUsersListQueryParams = ({
  currentPage,
  pageSize,
  sortFieldKey,
  sortDirection,
  debouncedSearchQuery,
  genderFilter,
  statusFilter,
}: UsersListFilterSnapshot): UsersQueryParams => ({
  _page: currentPage,
  _limit: pageSize,
  _sort: sortFieldKey,
  _order: sortDirection,
  q: debouncedSearchQuery || undefined,
  gender: genderFilter || undefined,
  status: statusFilter || undefined,
});
