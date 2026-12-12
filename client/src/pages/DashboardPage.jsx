import { Link } from "react-router-dom";

import {
  BriefcaseBusiness,
  Activity,
  CalendarDays,
  Trophy,
  ArrowRight,
  RefreshCw,
} from "lucide-react";

import {
  useGetMeQuery,
} from "../features/auth/authApi";

import {
  useGetDashboardStatsQuery,
} from "../features/dashboard/dashboardApi";

import StatCard from "../features/dashboard/StatCard";
import ActivityChart from "../features/dashboard/ActivityChart";
import StatusChart from "../features/dashboard/StatusChart";
import UpcomingEvents from "../features/dashboard/UpcomingEvents";
import RecentApplications from "../features/dashboard/RecentApplications";

import Loader from "../components/common/Loader";

import {
  getErrorMessage,
} from "../utils/getErrorMessage";

export default function DashboardPage() {
  const { data: user } = useGetMeQuery();

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetDashboardStatsQuery();

  if (isLoading) {
    return <Loader message="Loading dashboard..." />;
  }

  if (isError || !data) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
        <h2 className="font-semibold text-red-800">
          Unable to load dashboard
        </h2>

        <p className="mt-2 text-sm text-red-600">
          {getErrorMessage(error)}
        </p>

        <button
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  const { summary } = data;

  const stats = [
    {
      title: "Total applications",
      value: summary.totalApplications,
      icon: BriefcaseBusiness,
      color: "bg-indigo-50 text-indigo-600",
      description: "All tracked opportunities",
    },
    {
      title: "Active applications",
      value: summary.active,
      icon: Activity,
      color: "bg-blue-50 text-blue-600",
      description: "Currently in progress",
    },
    {
      title: "Interviews",
      value: summary.interviews,
      icon: CalendarDays,
      color: "bg-amber-50 text-amber-600",
      description: "In interview stage",
    },
    {
      title: "Offers received",
      value: summary.offers,
      icon: Trophy,
      color: "bg-green-50 text-green-600",
      description: "Applications in offer stage",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back, {user?.name?.split(" ")[0] || "there"}!
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Here's what's happening with your job search.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            aria-label="Refresh dashboard"
            className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw
              size={18}
              className={
                isFetching ? "animate-spin" : ""
              }
            />
          </button>

          <Link
            to="/applications"
            className="flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white hover:bg-primary-700"
          >
            Applications
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <ActivityChart
          data={data.monthlyApplications}
        />

        <StatusChart
          data={data.statusDistribution}
        />
      </div>

      <UpcomingEvents
        interviews={data.upcomingInterviews}
        followUps={data.upcomingFollowUps}
      />

      <RecentApplications
        applications={data.recentApplications}
      />
    </div>
  );
}