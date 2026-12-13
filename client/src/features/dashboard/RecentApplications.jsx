import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import StatusBadge from "../../components/common/StatusBadge";
import EmptyState from "../../components/common/EmptyState";

import {
  formatDateOnly,
} from "../../utils/formatDate";

export default function RecentApplications({
  applications = [],
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h3 className="font-semibold text-slate-900">
            Recent applications
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Your latest added job opportunities
          </p>
        </div>

        <Link
          to="/applications"
          className="flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
        >
          View all
          <ArrowRight size={16} />
        </Link>
      </div>

      {applications.length === 0 ? (
        <EmptyState
          title="No applications yet"
          description="Start tracking your job opportunities."
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-160 text-left text-sm">
            <thead className="border-y border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {[
                  "Company",
                  "Position",
                  "Status",
                  "Priority",
                  "Added on",
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-5 py-3 font-semibold"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {applications.map((item) => (
                <tr
                  key={item._id}
                  className="hover:bg-slate-50"
                >
                  <td className="px-5 py-4 font-semibold text-slate-900">
                    {item.company}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.position}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={item.status} />
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.priority}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                    {formatDateOnly(item.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}