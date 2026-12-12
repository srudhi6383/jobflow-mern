import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import AuthLayout from "../features/auth/AuthLayout";
import AuthForm from "../features/auth/AuthForm";

import {
  useRegisterMutation,
} from "../features/auth/authApi";

import {
  getErrorMessage,
} from "../utils/getErrorMessage";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [serverError, setServerError] =
    useState("");

  const [register, { isLoading }] =
    useRegisterMutation();

  const handleRegister = async (data) => {
    setServerError("");

    try {
      await register(data).unwrap();

      toast.success(
        "Your account has been created!"
      );

      navigate("/dashboard", {
        replace: true,
      });
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  return (
    <AuthLayout>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">
          Create your account
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Start organizing your job search today.
        </p>
      </div>

      <AuthForm
        mode="register"
        onSubmit={handleRegister}
        isLoading={isLoading}
        serverError={serverError}
      />

      <p className="mt-8 text-center text-sm text-slate-500">
        Already have an account?{" "}

        <Link
          to="/login"
          className="font-semibold text-primary-600 hover:text-primary-700"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}