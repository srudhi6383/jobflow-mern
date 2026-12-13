import {
  BriefcaseBusiness,
  CalendarDays,
  Trophy,
  TrendingDown,
  RefreshCw,
} from "lucide-react";

import {
  useGetDashboardStatsQuery,
} from "../features/dashboard/dashboardApi";

import StatCard from "../features/dashboard/StatCard";
import ActivityChart from "../features/dashboard/ActivityChart";
import PipelineChart from "../features/dashboard/PipelineChart";
import WorkModeChart from "../features/dashboard/WorkModeChart";
import AnalyticsInsights from "../features/dashboard/AnalyticsInsights";

import Loader from "../components/common/Loader";

import {
  getAnalyticsMetrics,
} from "../utils/analytics";

import {
  getErrorMessage,
} from "../utils/getErrorMessage";

export default function AnalyticsPage() {
  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetDashboardStatsQuery();

  if (isLoading) {
    return <Loader message="Loading analytics..." />;
  }

  if (isError || !data) {
    return (
      <section className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
        <h2 className="font-semibold text-red-800">
          Unable to load analytics
        </h2>

        <p className="mt-2 text-sm text-red-600">
          {getErrorMessage(error)}
        </p>

        <button
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-primary-600 px-4 py-2 text-sm text-white"
        >
          Try again
        </button>
      </section>
    );
  }

  const metrics = getAnalyticsMetrics(
    data.summary
  );

  const stats = [
    {
      title: "Total applications",
      value: metrics.total,
      icon: BriefcaseBusiness,
      color: "bg-indigo-50 text-indigo-600",
      description: "All tracked opportunities",
    },
    {
      title: "Interview-stage share",
      value: `${metrics.interviewRate}%`,
      icon: CalendarDays,
      color: "bg-amber-50 text-amber-600",
      description: "Currently in interview stage",
    },
    {
      title: "Offer-stage share",
      value: `${metrics.offerRate}%`,
      icon: Trophy,
      color: "bg-green-50 text-green-600",
      description: "Currently in offer stage",
    },
    {
      title: "Rejection share",
      value: `${metrics.rejectionRate}%`,
      icon: TrendingDown,
      color: "bg-red-50 text-red-600",
      description: "Currently rejected",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Job search analytics
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Understand your progress and application
            performance.
          </p>
        </div>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-50"
        >
          <RefreshCw
            size={18}
            className={
              isFetching ? "animate-spin" : ""
            }
          />
          Refresh analytics
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            {...stat}
          />
        ))}
      </div>

      <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-sm text-indigo-700">
        <strong>{metrics.activeRate}%</strong>{" "}
        of your tracked applications are currently
        active in the Applied, Assessment or
        Interview stages.
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <PipelineChart
          data={data.statusDistribution}
        />

        <WorkModeChart
          data={data.workModeDistribution}
        />
      </div>

      <ActivityChart
        data={data.monthlyApplications}
      />

      <AnalyticsInsights
        summary={data.summary}
        workModes={data.workModeDistribution}
      />

      <p className="text-xs leading-relaxed text-slate-400">
        Analytics reflect current application
        statuses. Monthly activity is calculated
        using application submission dates.
        Percentages are not historical conversion
        rates.
      </p>
    </div>
  );
}