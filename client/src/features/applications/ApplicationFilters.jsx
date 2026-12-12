import { Search, RotateCcw } from "lucide-react";

import {
  APPLICATION_STATUSES,
  PRIORITIES,
  JOB_TYPES,
  WORK_MODES,
} from "../../utils/constants";

const selectClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-primary-500";

export default function ApplicationFilters({
  filters,
  onChange,
  onReset,
}) {
  const fields = [
    {
      name: "status",
      label: "All statuses",
      options: APPLICATION_STATUSES,
    },
    {
      name: "priority",
      label: "All priorities",
      options: PRIORITIES,
    },
    {
      name: "jobType",
      label: "All job types",
      options: JOB_TYPES,
    },
    {
      name: "workMode",
      label: "All work modes",
      options: WORK_MODES,
    },
  ];

  return (
    <div className="space-y-3 border-b border-slate-200 p-4">
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-0 flex-1">
          <Search
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            aria-label="Search applications"
            value={filters.search}
            maxLength={100}
            onChange={(event) =>
              onChange("search", event.target.value)
            }
            placeholder="Search company, position or location..."
            className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary-500"
          />
        </div>

        <select
          aria-label="Sort applications"
          value={filters.sort}
          onChange={(event) =>
            onChange("sort", event.target.value)
          }
          className={`${selectClass} sm:w-auto`}
        >
          <option value="createdAt:desc">
            Newest first
          </option>
          <option value="createdAt:asc">
            Oldest first
          </option>
          <option value="company:asc">
            Company A–Z
          </option>
          <option value="company:desc">
            Company Z–A
          </option>
          <option value="updatedAt:desc">
            Recently updated
          </option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-5">
        {fields.map((field) => (
          <select
            key={field.name}
            aria-label={field.label}
            value={filters[field.name]}
            onChange={(event) =>
              onChange(field.name, event.target.value)
            }
            className={selectClass}
          >
            <option value="">
              {field.label}
            </option>

            {field.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ))}

        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
        >
          <RotateCcw size={16} />
          Reset filters
        </button>
      </div>
    </div>
  );
}