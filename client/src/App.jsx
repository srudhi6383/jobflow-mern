import { lazy, Suspense } from "react";

import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import AppLayout from "./components/layout/AppLayout";
import Loader from "./components/common/Loader";

const LoginPage = lazy(
  () => import("./pages/LoginPage")
);

const RegisterPage = lazy(
  () => import("./pages/RegisterPage")
);

const DashboardPage = lazy(
  () => import("./pages/DashboardPage")
);

const ApplicationsPage = lazy(
  () => import("./pages/ApplicationsPage")
);

const InterviewsPage = lazy(
  () => import("./pages/InterviewsPage")
);

const AnalyticsPage = lazy(
  () => import("./pages/AnalyticsPage")
);

const SettingsPage = lazy(
  () => import("./pages/SettingsPage")
);

export default function App() {
  return (
    <Suspense
      fallback={
        <Loader
          message="Loading JobFlow..."
          fullScreen
        />
      }
    >
      <Routes>
        <Route
          path="/"
          element={
            <Navigate to="/dashboard" replace />
          }
        />

        <Route element={<PublicRoute />}>
          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="/register"
            element={<RegisterPage />}
          />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route
              path="/dashboard"
              element={<DashboardPage />}
            />

            <Route
              path="/applications"
              element={<ApplicationsPage />}
            />

            <Route
              path="/interviews"
              element={<InterviewsPage />}
            />

            <Route
              path="/analytics"
              element={<AnalyticsPage />}
            />

            <Route
              path="/settings"
              element={<SettingsPage />}
            />
          </Route>
        </Route>

        <Route
          path="*"
          element={
            <Navigate to="/dashboard" replace />
          }
        />
      </Routes>
    </Suspense>
  );
}