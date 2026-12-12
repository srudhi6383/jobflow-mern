import EmptyState from "../components/common/EmptyState";

export default function ApplicationsPage() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">
        Applications
      </h1>

      <EmptyState
        title="Applications module"
        description="This module will be available in the next development phase."
      />
    </section>
  );
}
