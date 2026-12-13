import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

import EmptyState from "../../components/common/EmptyState";

import {
  calculatePercentage,
} from "../../utils/analytics";

const colors = {
  Remote: "#6366f1",
  Hybrid: "#0ea5e9",
  "On-site": "#f59e0b",
};

export default function WorkModeChart({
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
      <h3 className="font-semibold text-slate-900">
        Work-mode distribution
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Remote, hybrid and on-site opportunities
      </p>

      {total === 0 ? (
        <EmptyState
          title="No work-mode data"
          description="Your work-mode preferences will appear here."
        />
      ) : (
        <>
          <div className="mt-4 h-60">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="count"
                  nameKey="workMode"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={
                    chartData.length > 1 ? 3 : 0
                  }
                  stroke="none"
                >
                  {chartData.map((item) => (
                    <Cell
                      key={item.workMode}
                      fill={
                        colors[item.workMode] ||
                        "#94a3b8"
                      }
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {data.map((item) => (
              <div
                key={item.workMode}
                className="flex items-center gap-3 text-sm"
              >
                <span
                  className="h-3 w-3 rounded-full"
                  style={{
                    backgroundColor:
                      colors[item.workMode],
                  }}
                />

                <span className="text-slate-600">
                  {item.workMode}
                </span>

                <span className="ml-auto font-semibold text-slate-900">
                  {item.count} (
                  {calculatePercentage(
                    item.count,
                    total
                  )}
                  %)
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}