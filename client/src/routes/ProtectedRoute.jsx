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

  if (isLoading || isFetching) {
    return (
      <Loader
        fullScreen
        message="Checking your session..."
      />
    );
  }

  if (error?.status === 401) {
    return <Navigate to="/login" replace />;
  }

  if (isError || !user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <h2 className="text-xl font-semibold">
          Unable to verify your session
        </h2>

        <p className="text-sm text-slate-500">
          Please check your connection and try again.
        </p>

        <button
          onClick={() => refetch()}
          className="rounded-lg bg-primary-600 px-5 py-2 text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  return <Outlet />;
}