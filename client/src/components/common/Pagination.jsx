import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Pagination({
  pagination,
  onPageChange,
  onLimitChange,
  disabled = false,
}) {
  if (!pagination) return null;

  const {
    page,
    limit,
    total,
    totalPages,
    hasNextPage,
    hasPrevPage,
  } = pagination;

  const start = total
    ? (page - 1) * limit + 1
    : 0;

  const end = Math.min(page * limit, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 p-4">
      <p className="text-sm text-slate-500">
        {total === 0
          ? "No applications"
          : `Showing ${start}–${end} of ${total} applications`}
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <select
          aria-label="Applications per page"
          value={limit}
          disabled={disabled}
          onChange={(event) =>
            onLimitChange(Number(event.target.value))
          }
          className="rounded-lg border border-slate-200 px-2 py-2 text-sm"
        >
          {[5, 10, 20, 50].map((value) => (
            <option key={value} value={value}>
              {value} entries
            </option>
          ))}
        </select>

        <button
          aria-label="Previous page"
          disabled={!hasPrevPage || disabled}
          onClick={() => onPageChange(page - 1)}
          className="rounded-lg border border-slate-200 p-2 hover:bg-slate-100 disabled:opacity-40"
        >
          <ChevronLeft size={18} />
        </button>

        <span className="text-sm font-medium text-slate-700">
          {totalPages ? page : 0} / {totalPages}
        </span>

        <button
          aria-label="Next page"
          disabled={!hasNextPage || disabled}
          onClick={() => onPageChange(page + 1)}
          className="rounded-lg border border-slate-200 p-2 hover:bg-slate-100 disabled:opacity-40"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}