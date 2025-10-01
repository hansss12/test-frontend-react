import UserPage, { userPath } from "@pages/user/index.page";
import { Navigate, RouteObject } from "react-router";
import DashboardLayout from "../_layouts/dashboard.layout";
import LoggedInRoute from "../_utils/logged-in-route";
import LoginPage, { LoginPath } from "../pages/login/login.page";
import RawatInapPage, { rawatInapPath } from "@pages/rawat-inap/index.page";
import RawatInapCreatePage, { rawatInapCreatePath } from "@pages/rawat-inap/create/index.page";

const routeConfig: RouteObject[] = [
  {
    path: "",
    element:
      <LoggedInRoute>
        <DashboardLayout />
      </LoggedInRoute>,
    children: [
      {
        index: true,
        element: <Navigate to={userPath} replace />
      },
      { path: userPath, element: <UserPage /> },
      { path: rawatInapPath, element: <RawatInapPage /> },
      { path: rawatInapCreatePath, element: <RawatInapCreatePage /> },
      { path: "not-found", element: <>Page Not Found</> },
      { path: "*", element: <Navigate to="/not-found" /> },
    ],
  },
  {
    path: LoginPath,
    element: <LoginPage />
  },
  {
    path: "*", element: <Navigate to={LoginPath} />
  }
];

export { routeConfig };

