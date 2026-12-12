import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import AuthLayout from "../features/auth/AuthLayout";
import AuthForm from "../features/auth/AuthForm";

import {
  useLoginMutation,
} from "../features/auth/authApi";

import {
  getErrorMessage,
} from "../utils/getErrorMessage";

export default function LoginPage() {
  const navigate = useNavigate();

  const [serverError, setServerError] =
    useState("");

  const [login, { isLoading }] =
    useLoginMutation();

  const handleLogin = async (credentials) => {
    setServerError("");

    try {
      const response = await login(
        credentials
      ).unwrap();

      toast.success(
        `Welcome back, ${response.data.name}!`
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
          Welcome back
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Sign in to continue to your workspace.
        </p>
      </div>

      <AuthForm
        mode="login"
        onSubmit={handleLogin}
        isLoading={isLoading}
        serverError={serverError}
      />

      <p className="mt-8 text-center text-sm text-slate-500">
        Don't have an account?{" "}

        <Link
          to="/register"
          className="font-semibold text-primary-600 hover:text-primary-700"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}