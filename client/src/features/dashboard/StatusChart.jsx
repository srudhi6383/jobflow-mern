import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

import {
  STATUS_COLORS,
} from "../../utils/constants";

import EmptyState from "../../components/common/EmptyState";

export default function StatusChart({
  data = [],
}) {
  const total = data.reduce(
    (sum, item) => sum + item.count,
    0
  );

  const chartData = data.filter(
    (item) => item.count > 0
  );

  return (
    <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-base font-semibold text-slate-900">
        Status distribution
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Current application pipeline
      </p>

      {total === 0 ? (
        <EmptyState
          title="No applications yet"
          description="Add your first application to view your status distribution."
        />
      ) : (
        <>
          <div className="relative mt-4 h-50">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="count"
                  nameKey="status"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={
                    chartData.length > 1 ? 3 : 0
                  }
                  stroke="none"
                >
                  {chartData.map((item) => (
                    <Cell
                      key={item.status}
                      fill={
                        STATUS_COLORS[item.status] ||
                        "#94a3b8"
                      }
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold">
                {total}
              </span>

              <span className="text-xs text-slate-500">
                Total
              </span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            {data.map((item) => (
              <div
                key={item.status}
                className="flex items-center gap-2 text-xs"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    backgroundColor:
                      STATUS_COLORS[item.status],
                  }}
                />

                <span className="text-slate-600">
                  {item.status}
                </span>

                <span className="ml-auto font-semibold">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}