import {
  Building2,
  Pencil,
  Trash2,
  ExternalLink,
} from "lucide-react";

import StatusBadge from "../../components/common/StatusBadge";
import EmptyState from "../../components/common/EmptyState";

import {
  formatDateOnly,
} from "../../utils/formatDate";

const priorityStyles = {
  High: "bg-red-50 text-red-700",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-green-50 text-green-700",
};

const getSafeUrl = (value) => {
  try {
    const url = new URL(value);

    return ["http:", "https:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
};

export default function ApplicationTable({
  applications = [],
  onEdit,
  onDelete,
  disabled = false,
}) {
  if (applications.length === 0) {
    return (
      <EmptyState
        title="No applications found"
        description="Add a new application or try changing your search and filters."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-220 text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            {[
              "Company / Position",
              "Status",
              "Priority",
              "Work mode",
              "Applied date",
              "Actions",
            ].map((heading) => (
              <th
                key={heading}
                scope="col"
                className="px-4 py-4 font-semibold"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {applications.map((application) => {
            const jobUrl = getSafeUrl(
              application.jobUrl
            );

            return (
              <tr
                key={application._id}
                className="transition hover:bg-slate-50"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-primary-50 p-3 text-primary-600">
                      <Building2 size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900">
                        {application.company}
                      </p>

                      <p className="mt-0.5 text-sm text-slate-600">
                        {application.position}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {application.location ||
                          "Location not specified"}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <StatusBadge
                    status={application.status}
                  />
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      priorityStyles[
                        application.priority
                      ] || "bg-slate-100"
                    }`}
                  >
                    {application.priority}
                  </span>
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {application.workMode}
                  <p className="mt-1 text-xs text-slate-400">
                    {application.jobType}
                  </p>
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                  {formatDateOnly(application.appliedDate)}
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center gap-1">
                    {jobUrl && (
                      <a
                        href={jobUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open job listing for ${application.company}`}
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <ExternalLink size={17} />
                      </a>
                    )}

                    <button
                      disabled={disabled}
                      onClick={() =>
                        onEdit(application)
                      }
                      aria-label={`Edit ${application.company}`}
                      className="rounded-lg p-2 text-primary-600 hover:bg-primary-50 disabled:opacity-50"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      disabled={disabled}
                      onClick={() =>
                        onDelete(application)
                      }
                      aria-label={`Delete ${application.company}`}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}