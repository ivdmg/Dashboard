import type { Gender, UserStatus } from "@/entities/user/model";

export const hasActiveUserListFilters = (
  searchQuery: string,
  genderFilter: Gender | "",
  statusFilter: UserStatus | "",
): boolean => Boolean(searchQuery || genderFilter || statusFilter);
