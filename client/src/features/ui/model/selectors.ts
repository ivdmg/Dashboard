import type { RootState } from "@/app/store";

const selectUiSlice = (rootState: RootState) => rootState.ui;

export const selectUiTheme = (rootState: RootState) =>
  selectUiSlice(rootState).theme;

export const selectSidebarCollapsed = (rootState: RootState) =>
  selectUiSlice(rootState).sidebarCollapsed;

export const selectSelectedUserId = (rootState: RootState) =>
  selectUiSlice(rootState).selectedUserId;
