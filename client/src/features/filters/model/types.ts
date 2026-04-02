import type { Gender, UserStatus } from "@/entities/user/model";

export type FiltersState = {
  search: string;
  gender: Gender | "";
  status: UserStatus | "";
  page: number;
  limit: number;
  sortField: string;
  sortOrder: "asc" | "desc";
};
