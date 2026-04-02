import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Gender, UserStatus } from "@/entities/user/model";
import type { FiltersState } from "./types";

const filtersInitialState: FiltersState = {
  search: "",
  gender: "",
  status: "",
  page: 1,
  limit: 50,
  sortField: "lastName",
  sortOrder: "asc",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState: filtersInitialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
      state.page = 1;
    },
    setGender(state, action: PayloadAction<Gender | "">) {
      state.gender = action.payload;
      state.page = 1;
    },
    setStatus(state, action: PayloadAction<UserStatus | "">) {
      state.status = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setLimit(state, action: PayloadAction<number>) {
      state.limit = action.payload;
      state.page = 1;
    },
    setSort(
      state,
      action: PayloadAction<{ field: string; order: "asc" | "desc" }>,
    ) {
      state.sortField = action.payload.field;
      state.sortOrder = action.payload.order;
    },
    resetFilters() {
      return filtersInitialState;
    },
  },
});

export const {
  setSearch,
  setGender,
  setStatus,
  setPage,
  setLimit,
  setSort,
  resetFilters,
} = filtersSlice.actions;
export const filtersReducer = filtersSlice.reducer;
