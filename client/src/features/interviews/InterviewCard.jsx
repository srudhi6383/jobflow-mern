import {
  Building2,
  CalendarDays,
  Clock,
  Pencil,
  XCircle,
  MapPin,
} from "lucide-react";

import StatusBadge from "../../components/common/StatusBadge";

import {
  formatDateOnly,
} from "../../utils/formatDate";

import {
  getEventTiming,
} from "./interviewUtils";

export default function InterviewCard({
  event,
  onReschedule,
  onCancel,
}) {
  const { application, type, date } = event;

  const timing = getEventTiming(date);

  const isInterview = type === "Interview";

  const timingStyles = {
    Today: "bg-green-50 text-green-700",
    Tomorrow: "bg-blue-50 text-blue-700",
    Upcoming: "bg-indigo-50 text-indigo-700",
    Past: "bg-slate-100 text-slate-500",
  };

  const time = new Date(date).toLocaleTimeString(
    "en-IN",
    {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }
  );

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div
          className={`rounded-xl p-3 ${
            isInterview
              ? "bg-amber-50 text-amber-600"
              : "bg-blue-50 text-blue-600"
          }`}
        >
          {isInterview ? (
            <CalendarDays size={24} />
          ) : (
            <Clock size={24} />
          )}
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${timingStyles[timing]}`}
        >
          {timing}
        </span>
      </div>

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          {type}
        </p>

        <h3 className="mt-1 text-lg font-bold text-slate-900">
          {application.company}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {application.position}
        </p>
      </div>

      <div className="mt-4">
        <StatusBadge status={application.status} />
      </div>

      <div className="mt-5 space-y-3 border-y border-slate-100 py-4 text-sm text-slate-600">
        <div className="flex items-center gap-3">
          <CalendarDays
            size={17}
            className="text-slate-400"
          />
          {formatDateOnly(date)}
        </div>

        <div className="flex items-center gap-3">
          <Clock
            size={17}
            className="text-slate-400"
          />
          {time}
        </div>

        <div className="flex items-center gap-3">
          <Building2
            size={17}
            className="text-slate-400"
          />
          {application.workMode}
        </div>

        {application.location && (
          <div className="flex items-center gap-3">
            <MapPin
              size={17}
              className="text-slate-400"
            />
            {application.location}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => onReschedule(event)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-primary-200 px-3 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50"
        >
          <Pencil size={16} />
          Reschedule
        </button>

        <button
          onClick={() => onCancel(event)}
          className="flex items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          <XCircle size={16} />
          Cancel
        </button>
      </div>
    </article>
  );
}