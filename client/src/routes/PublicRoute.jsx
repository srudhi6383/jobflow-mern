import {
  Navigate,
  Outlet,
} from "react-router-dom";

import {
  useGetMeQuery,
} from "../features/auth/authApi";

import Loader from "../components/common/Loader";

export default function PublicRoute() {
  const {
    data: user,
    isLoading,
    isFetching,
    isError,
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

  if (user && !isError) {
    return (
      <Navigate to="/dashboard" replace />
    );
  }

  return <Outlet />;
}