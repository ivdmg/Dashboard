import type { RootState } from "@/app/store";

const selectFiltersSlice = (rootState: RootState) => rootState.filters;

export const selectUserListSearchQuery = (rootState: RootState) =>
  selectFiltersSlice(rootState).search;

export const selectUserListGenderFilter = (rootState: RootState) =>
  selectFiltersSlice(rootState).gender;

export const selectUserListStatusFilter = (rootState: RootState) =>
  selectFiltersSlice(rootState).status;

export const selectUserListPage = (rootState: RootState) =>
  selectFiltersSlice(rootState).page;

export const selectUserListPageSize = (rootState: RootState) =>
  selectFiltersSlice(rootState).limit;

export const selectUserListSortField = (rootState: RootState) =>
  selectFiltersSlice(rootState).sortField;

export const selectUserListSortOrder = (rootState: RootState) =>
  selectFiltersSlice(rootState).sortOrder;
