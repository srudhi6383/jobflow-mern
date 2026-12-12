import EmptyState from "../components/common/EmptyState";

export default function AnalyticsPage() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">
        Analytics
      </h1>

      <EmptyState
        title="Analytics module"
        description="This module will be available in the next development phase."
      />
    </section>
  );
}
