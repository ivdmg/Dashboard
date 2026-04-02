export type UiTheme = "light" | "dark";

export type UiState = {
  theme: UiTheme;
  sidebarCollapsed: boolean;
  selectedUserId: number | null;
};
