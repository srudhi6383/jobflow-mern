import { useState } from "react";
import { LoaderCircle } from "lucide-react";

import PasswordInput from "../../components/common/PasswordInput";

const initialValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function AuthForm({
  mode = "login",
  onSubmit,
  isLoading,
  serverError,
}) {
  const isRegister = mode === "register";

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
      ...(name === "password"
        ? { confirmPassword: "" }
        : {}),
    }));
  };

  const validate = () => {
    const nextErrors = {};

    if (isRegister) {
      const name = values.name.trim();

      if (name.length < 2 || name.length > 50) {
        nextErrors.name =
          "Name must contain 2–50 characters.";
      }
    }

    const email = values.email.trim();

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254
    ) {
      nextErrors.email =
        "Please enter a valid email address.";
    }

    if (!values.password) {
      nextErrors.password = "Password is required.";
    } else if (
      isRegister &&
      values.password.length < 8
    ) {
      nextErrors.password =
        "Password must contain at least 8 characters.";
    } else if (
      new TextEncoder().encode(values.password).length > 72
    ) {
      nextErrors.password =
        "Password must not exceed 72 bytes.";
    }

    if (
      isRegister &&
      values.password !== values.confirmPassword
    ) {
      nextErrors.confirmPassword =
        "Passwords do not match.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isLoading || !validate()) return;

    const payload = {
      email: values.email.trim().toLowerCase(),
      password: values.password,
    };

    if (isRegister) {
      payload.name = values.name.trim();
    }

    await onSubmit(payload);
  };

  const renderInput = (
    name,
    label,
    type,
    placeholder,
    autoComplete
  ) => (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={values[name]}
        onChange={handleChange}
        disabled={isLoading}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={
          errors[name] ? `${name}-error` : undefined
        }
        className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
          errors[name]
            ? "border-red-500 focus:ring-red-100"
            : "border-slate-300 focus:border-primary-500 focus:ring-primary-100"
        }`}
      />

      {errors[name] && (
        <p
          id={`${name}-error`}
          className="mt-1 text-xs text-red-600"
        >
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      {isRegister &&
        renderInput(
          "name",
          "Full name",
          "text",
          "Enter your full name",
          "name"
        )}

      {renderInput(
        "email",
        "Email address",
        "email",
        "you@example.com",
        "email"
      )}

      <PasswordInput
        name="password"
        placeholder={
          isRegister
            ? "Minimum 8 characters"
            : "Enter your password"
        }
        autoComplete={
          isRegister
            ? "new-password"
            : "current-password"
        }
        value={values.password}
        onChange={handleChange}
        disabled={isLoading}
        error={errors.password}
      />

      {isRegister && (
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={handleChange}
          disabled={isLoading}
          error={errors.confirmPassword}
        />
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-primary-700 disabled:opacity-60"
      >
        {isLoading && (
          <LoaderCircle
            size={18}
            className="animate-spin"
          />
        )}

        {isLoading
          ? isRegister
            ? "Creating account..."
            : "Signing in..."
          : isRegister
            ? "Create account"
            : "Sign in"}
      </button>
    </form>
  );
}