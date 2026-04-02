import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { readInitialUiTheme } from "../lib/utils";
import type { UiState, UiTheme } from "./types";

const uiInitialState: UiState = {
  theme: readInitialUiTheme(),
  sidebarCollapsed: false,
  selectedUserId: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState: uiInitialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
    setTheme(state, action: PayloadAction<UiTheme>) {
      state.theme = action.payload;
    },
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSelectedUser(state, action: PayloadAction<number | null>) {
      state.selectedUserId = action.payload;
    },
  },
});

export const { toggleTheme, setTheme, toggleSidebar, setSelectedUser } =
  uiSlice.actions;
export const uiReducer = uiSlice.reducer;
