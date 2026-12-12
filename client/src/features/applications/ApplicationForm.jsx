import { useState } from "react";
import { LoaderCircle } from "lucide-react";

import {
  APPLICATION_STATUSES,
  JOB_TYPES,
  WORK_MODES,
  PRIORITIES,
} from "../../utils/constants";

const inputClass =
  "w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100 disabled:bg-slate-50";

const toLocalDateTime = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const local = new Date(
    date.getTime() -
      date.getTimezoneOffset() * 60000
  );

  return local.toISOString().slice(0, 16);
};

const getInitialValues = (application) => ({
  company: application?.company ?? "",
  position: application?.position ?? "",
  location: application?.location ?? "",
  jobType: application?.jobType ?? "Full-time",
  workMode: application?.workMode ?? "Remote",
  status: application?.status ?? "Saved",
  priority: application?.priority ?? "Medium",
  salary: application?.salary ?? "",
  jobUrl: application?.jobUrl ?? "",
  source: application?.source ?? "",
  appliedDate: application?.appliedDate
    ? application.appliedDate.slice(0, 10)
    : "",
  interviewDate: toLocalDateTime(
    application?.interviewDate
  ),
  followUpDate: toLocalDateTime(
    application?.followUpDate
  ),
  contactName: application?.contactName ?? "",
  contactEmail: application?.contactEmail ?? "",
  notes: application?.notes ?? "",
});

const textFields = [
  {
    name: "company",
    label: "Company",
    placeholder: "e.g. Google",
    required: true,
    maxLength: 100,
  },
  {
    name: "position",
    label: "Position",
    placeholder: "e.g. React Developer",
    required: true,
    maxLength: 100,
  },
  {
    name: "location",
    label: "Location",
    placeholder: "e.g. Bengaluru",
    maxLength: 150,
  },
  {
    name: "salary",
    label: "Salary",
    placeholder: "e.g. 6–8 LPA",
    maxLength: 100,
  },
];

const selectFields = [
  {
    name: "jobType",
    label: "Job type",
    options: JOB_TYPES,
  },
  {
    name: "workMode",
    label: "Work mode",
    options: WORK_MODES,
  },
  {
    name: "status",
    label: "Status",
    options: APPLICATION_STATUSES,
  },
  {
    name: "priority",
    label: "Priority",
    options: PRIORITIES,
  },
];

const additionalFields = [
  {
    name: "source",
    label: "Source",
    placeholder: "e.g. LinkedIn",
    maxLength: 100,
  },
  {
    name: "jobUrl",
    label: "Job URL",
    type: "url",
    placeholder: "https://...",
    maxLength: 2048,
  },
  {
    name: "contactName",
    label: "Contact name",
    placeholder: "Recruiter name",
    maxLength: 100,
  },
  {
    name: "contactEmail",
    label: "Contact email",
    type: "email",
    placeholder: "recruiter@example.com",
    maxLength: 254,
  },
];

export default function ApplicationForm({
  application,
  onSubmit,
  onCancel,
  isLoading = false,
  serverError,
}) {
  const [values, setValues] = useState(() =>
    getInitialValues(application)
  );

  const [error, setError] = useState("");

  const isEdit = Boolean(application);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isLoading) return;

    if (
      !values.company.trim() ||
      !values.position.trim()
    ) {
      setError("Company and position are required.");
      return;
    }

    if (values.jobUrl.trim()) {
      try {
        const url = new URL(values.jobUrl.trim());

        if (
          !["http:", "https:"].includes(url.protocol)
        ) {
          throw new Error("Invalid protocol");
        }
      } catch {
        setError("Enter a valid HTTP or HTTPS job URL.");
        return;
      }
    }

    const payload = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [
        key,
        value.trim(),
      ])
    );

    payload.appliedDate =
      values.appliedDate || null;

    payload.interviewDate = values.interviewDate
      ? new Date(values.interviewDate).toISOString()
      : null;

    payload.followUpDate = values.followUpDate
      ? new Date(values.followUpDate).toISOString()
      : null;

    await onSubmit(payload);
  };

  const renderTextField = (field) => (
    <div key={field.name}>
      <label
        htmlFor={field.name}
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        {field.label}
        {field.required && (
          <span className="text-red-500"> *</span>
        )}
      </label>

      <input
        id={field.name}
        name={field.name}
        type={field.type || "text"}
        value={values[field.name]}
        placeholder={field.placeholder}
        maxLength={field.maxLength}
        required={field.required}
        disabled={isLoading}
        onChange={handleChange}
        className={inputClass}
      />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {(error || serverError) && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error || serverError}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {textFields.map(renderTextField)}

        {selectFields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              {field.label}
            </label>

            <select
              id={field.name}
              name={field.name}
              value={values[field.name]}
              onChange={handleChange}
              disabled={isLoading}
              className={inputClass}
            >
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ))}

        {[
          {
            name: "appliedDate",
            label: "Applied date",
            type: "date",
          },
          {
            name: "interviewDate",
            label: "Interview date",
            type: "datetime-local",
          },
          {
            name: "followUpDate",
            label: "Follow-up date",
            type: "datetime-local",
          },
        ].map(renderTextField)}

        {additionalFields.map(renderTextField)}
      </div>

      <div>
        <label
          htmlFor="notes"
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          Notes
        </label>

        <textarea
          id="notes"
          name="notes"
          rows={4}
          maxLength={5000}
          value={values.notes}
          onChange={handleChange}
          disabled={isLoading}
          placeholder="Add interview notes, preparation details, or important information..."
          className={`${inputClass} resize-y`}
        />

        <p className="mt-1 text-right text-xs text-slate-400">
          {values.notes.length}/5000
        </p>
      </div>

      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 disabled:opacity-50"
        >
          {isLoading && (
            <LoaderCircle
              size={18}
              className="animate-spin"
            />
          )}

          {isLoading
            ? "Saving..."
            : isEdit
              ? "Save changes"
              : "Add application"}
        </button>
      </div>
    </form>
  );
}