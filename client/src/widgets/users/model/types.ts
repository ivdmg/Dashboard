import type { User } from "@/entities/user/model";

export type UsersTableProps = {
  data: User[];
  total: number;
  page: number;
  limit: number;
  sortField: string;
  sortOrder: "asc" | "desc";
  onPageChange: (nextPage: number) => void;
  onSortChange: (nextSortField: string, nextSortOrder: "asc" | "desc") => void;
};
