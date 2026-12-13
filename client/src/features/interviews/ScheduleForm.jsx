import { useState } from "react";
import { LoaderCircle } from "lucide-react";

import {
  toLocalDateTime,
} from "./interviewUtils";

const inputClass =
  "w-full rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100";

export default function ScheduleForm({
  applications = [],
  event,
  onSubmit,
  onCancel,
  isLoading,
  serverError,
}) {
  const [applicationId, setApplicationId] =
    useState(event?.application?._id || "");

  const [type, setType] = useState(
    event?.type || "Interview"
  );

  const [date, setDate] = useState(
    toLocalDateTime(event?.date)
  );

  const [error, setError] = useState("");

  const selectedApplication = applications.find(
    (application) =>
      application._id === applicationId
  );

  const existingDate =
    type === "Interview"
      ? selectedApplication?.interviewDate
      : selectedApplication?.followUpDate;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    if (!applicationId || !date) {
      setError("Select an application and date.");
      return;
    }

    const scheduledDate = new Date(date);

    if (
      Number.isNaN(scheduledDate.getTime()) ||
      scheduledDate <= new Date()
    ) {
      setError("Please select a future date and time.");
      return;
    }

    setError("");

    await onSubmit({
      applicationId,
      type,
      date: scheduledDate.toISOString(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      {(error || serverError) && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
        >
          {error || serverError}
        </div>
      )}

      <div>
        <label
          htmlFor="scheduleApplication"
          className="mb-2 block text-sm font-medium"
        >
          Job application
        </label>

        <select
          id="scheduleApplication"
          value={applicationId}
          onChange={(e) =>
            setApplicationId(e.target.value)
          }
          disabled={Boolean(event) || isLoading}
          required
          className={inputClass}
        >
          <option value="">
            Select an application
          </option>

          {applications.map((application) => (
            <option
              key={application._id}
              value={application._id}
            >
              {application.company} —{" "}
              {application.position}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="eventType"
          className="mb-2 block text-sm font-medium"
        >
          Event type
        </label>

        <select
          id="eventType"
          value={type}
          onChange={(e) => setType(e.target.value)}
          disabled={Boolean(event) || isLoading}
          className={inputClass}
        >
          <option value="Interview">
            Interview
          </option>

          <option value="Follow-up">
            Follow-up
          </option>
        </select>
      </div>

      {!event && existingDate && (
        <div className="rounded-lg bg-amber-50 p-3 text-sm text-amber-700">
          This application already has a scheduled{" "}
          {type.toLowerCase()}. Saving will replace
          the existing date.
        </div>
      )}

      <div>
        <label
          htmlFor="scheduleDate"
          className="mb-2 block text-sm font-medium"
        >
          Date and time
        </label>

        <input
          id="scheduleDate"
          type="datetime-local"
          value={date}
          min={toLocalDateTime(new Date())}
          onChange={(e) => setDate(e.target.value)}
          disabled={isLoading}
          required
          className={inputClass}
        />

        <p className="mt-2 text-xs text-slate-500">
          Date and time use your local timezone.
        </p>
      </div>

      {type === "Interview" && (
        <p className="rounded-lg bg-indigo-50 p-3 text-xs text-indigo-700">
          Scheduling an interview will move the
          application to the Interview stage.
        </p>
      )}

      <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 disabled:opacity-50"
        >
          {isLoading && (
            <LoaderCircle
              size={17}
              className="animate-spin"
            />
          )}

          {isLoading
            ? "Saving..."
            : event
              ? "Reschedule"
              : "Schedule event"}
        </button>
      </div>
    </form>
  );
}