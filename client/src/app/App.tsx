import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { useTheme } from "@/features/ui";

export const App = () => {
  useTheme();
  return (
    <div className="contents" data-app-root={"app-root"}>
      <RouterProvider router={router} />
    </div>
  );
};
