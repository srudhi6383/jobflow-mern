import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordInput({
  label = "Password",
  error,
  id = "password",
  ...props
}) {
  const [showPassword, setShowPassword] =
    useState(false);

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <div className="relative">
        <input
          {...props}
          id={id}
          type={showPassword ? "text" : "password"}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${id}-error` : undefined
          }
          className={`w-full rounded-xl border px-4 py-3 pr-12 text-sm outline-none transition focus:ring-2 ${
            error
              ? "border-red-500 focus:ring-red-100"
              : "border-slate-300 focus:border-primary-500 focus:ring-primary-100"
          }`}
        />

        <button
          type="button"
          onClick={() =>
            setShowPassword((previous) => !previous)
          }
          aria-label={
            showPassword
              ? "Hide password"
              : "Show password"
          }
          className="absolute inset-y-0 right-0 flex items-center px-4 text-slate-400 hover:text-slate-700"
        >
          {showPassword ? (
            <EyeOff size={19} />
          ) : (
            <Eye size={19} />
          )}
        </button>
      </div>

      {error && (
        <p
          id={`${id}-error`}
          className="mt-1 text-xs text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}