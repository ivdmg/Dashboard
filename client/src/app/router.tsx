import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "@/app/ui/MainLayout";
import { DashboardPage } from "@/pages/dashboard";
import { UsersPage } from "@/pages/users";
import { UserDetailPage } from "@/pages/user-detail";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "users", element: <UsersPage /> },
      { path: "users/:id", element: <UserDetailPage /> },
    ],
  },
]);
