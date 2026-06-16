import { lazy, Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { createBrowserRouter, Navigate } from "react-router-dom";
import ErrorFallback from "../components/share/ErrorFallback";
import Items from "../pages/dashboard/Items";
import Settings from "../components/layout/Settings";
import Company from "../pages/dashboard/Company";
import Site from "../pages/dashboard/Site";
const GlobalLoader = lazy(
  () => import("../components/share/GlobalLoader/GlobalLoader"),
);
const Daining = lazy(() => import("../pages/dashboard/Daining"));
const App = lazy(() => import("../App"));
const Dashboard = lazy(() => import("../pages/dashboard/Dashboard"));

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />, 
  },
  {
    path: "/dashboard",
    element: (
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        {/* <AuthProvider> */}
        <App />
        {/* </AuthProvider> */}
      </ErrorBoundary>
    ),
    children: [
      // {
      //   index: true,
      //   element: (
      //     <Suspense fallback={<GlobalLoader />}>
      //       <DashboardOverview />
      //     </Suspense>
      //   ),
      // },
      {
        index: true,
        element: (
          <Suspense fallback={<GlobalLoader />}>
            <Dashboard />
          </Suspense>
        ),
      },
      {
        path: "items",
        element: (
          <Suspense fallback={<GlobalLoader />}>
            <Items />
          </Suspense>
        ),
      },
      {
        path: "dining-tables",
        element: (
          <Suspense fallback={<GlobalLoader />}>
            <Daining />
          </Suspense>
        ),
      },
      {
        path: "settings",
        element: (
          <Suspense fallback={<GlobalLoader />}>
            <Settings />
          </Suspense>
        ),
        children: [
          {
            index: true, // Eti dile /settings-e gele auto Company dekhabe
            element: <Company />,
          },
          {
            path: "company",
            element: <Company />,
          },
          {
            path: "site",
            element: <Site />,
          },
        ],
      },
    ],
  },
]);
