import {
  STATUS_COLORS,
} from "../../utils/constants";

import {
  calculatePercentage,
} from "../../utils/analytics";

import EmptyState from "../../components/common/EmptyState";

export default function PipelineChart({
  data = [],
}) {
  const total = data.reduce(
    (sum, item) => sum + item.count,
    0
  );

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-slate-900">
        Application pipeline
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Breakdown of your current application stages
      </p>

      {total === 0 ? (
        <EmptyState
          title="No pipeline data"
          description="Add applications to view your pipeline."
        />
      ) : (
        <div className="mt-6 space-y-5">
          {data.map((item) => {
            const percentage =
              calculatePercentage(
                item.count,
                total
              );

            return (
              <div key={item.status}>
                <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor:
                          STATUS_COLORS[item.status],
                      }}
                    />

                    <span className="font-medium text-slate-700">
                      {item.status}
                    </span>
                  </div>

                  <span className="text-slate-500">
                    {item.count} ({percentage}%)
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label={item.status}
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-3 overflow-hidden rounded-full bg-slate-100"
                >
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor:
                        STATUS_COLORS[item.status],
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}