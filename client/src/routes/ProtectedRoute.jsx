import {
  Navigate,
  Outlet,
} from "react-router-dom";

import {
  useGetMeQuery,
} from "../features/auth/authApi";

import Loader from "../components/common/Loader";

export default function ProtectedRoute() {
  const {
    data: user,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetMeQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  if (isError && error?.status === 401) {
    return <Navigate to="/login" replace />;
  }

  if (
    !user &&
    (isLoading || isFetching)
  ) {
    return (
      <Loader
        message="Checking your session..."
        fullScreen
      />
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Unable to verify your session
          </h2>

          <p className="mt-3 text-sm text-slate-500">
            Please check your connection and try
            again.
          </p>

          <button
            onClick={() => refetch()}
            className="mt-5 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return <Outlet />;
}