import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  UserRound,
  LogOut,
  Settings,
  CalendarDays,
  BriefcaseBusiness,
  LoaderCircle,
} from "lucide-react";

import toast from "react-hot-toast";
import Modal from "../components/common/Modal";
import { baseApi } from "../api/baseApi";

import {
  useGetMeQuery,
  useLogoutMutation,
} from "../features/auth/authApi";

import Loader from "../components/common/Loader";

import { formatDate } from "../utils/formatDate";
import { getErrorMessage } from "../utils/getErrorMessage";

function ProfileField({ label, value, icon: Icon }) {
  return (
    <div className="min-w-0 space-y-2">
      <p className="text-sm font-medium text-slate-700">
        {label}
      </p>

      <div className="flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
        {Icon && (
          <Icon
            size={18}
            className="shrink-0 text-slate-400"
            aria-hidden="true"
          />
        )}

        <span className="min-w-0 break-all text-sm text-slate-700">
          {value || "—"}
        </span>
      </div>
    </div>
  );
}

function SettingsSection({
  title,
  description,
  icon: Icon,
  children,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center gap-4 border-b border-slate-100 p-5 sm:p-6">
        <div className="shrink-0 rounded-xl bg-primary-50 p-3 text-primary-600">
          <Icon size={22} aria-hidden="true" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            {title}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {description}
          </p>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {children}
      </div>
    </section>
  );
}

export default function SettingsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [confirmLogout, setConfirmLogout] =
    useState(false);

  const {
    data: user,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetMeQuery();

  const [logout, logoutState] =
    useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logout().unwrap();

      dispatch(baseApi.util.resetApiState());

      navigate("/login", {
        replace: true,
      });

      toast.success("Logged out successfully");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  if (isLoading) {
    return (
      <Loader message="Loading your profile..." />
    );
  }

  if (isError || !user) {
    return (
      <div
        role="alert"
        className="rounded-xl bg-red-50 p-6 text-center"
      >
        <p className="text-sm text-red-700">
          {getErrorMessage(error)}
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-primary-600 px-4 py-2 text-sm text-white hover:bg-primary-700"
        >
          Try again
        </button>
      </div>
    );
  }

  const initials =
    user.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <div className="mx-auto max-w-4xl space-y-6">

      {/* Page heading */}

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Settings
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Manage your personal information and
          account.
        </p>
      </div>

      {/* Personal information */}

      <SettingsSection
        title="Personal information"
        description="View your profile and account details."
        icon={UserRound}
      >
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary-600 text-2xl font-bold text-white shadow-sm">
            {initials}
          </div>

          <div className="min-w-0">
            <h3 className="break-words text-xl font-bold text-slate-900">
              {user.name}
            </h3>

            <p className="mt-1 break-all text-sm text-slate-500">
              {user.email}
            </p>

            <div className="mt-2 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-500" />

              <span className="text-xs font-medium text-green-600">
                Active account
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
          <ProfileField
            label="Full name"
            value={user.name}
          />

          <ProfileField
            label="Email address"
            value={user.email}
          />

          <div className="sm:col-span-2">
            <ProfileField
              label="Member since"
              value={formatDate(user.createdAt)}
              icon={CalendarDays}
            />
          </div>
        </div>
      </SettingsSection>

      {/* Account management */}

      <SettingsSection
        title="Account management"
        description="Manage your current session."
        icon={Settings}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Sign out
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Sign out of JobFlow on this device.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setConfirmLogout(true)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
          >
            <LogOut size={18} />
            Sign out
          </button>
        </div>
      </SettingsSection>

      {/* Logout confirmation modal */}

      {confirmLogout && (
        <Modal
          title="Confirm sign out"
          size="sm"
          onClose={() => setConfirmLogout(false)}
          isBusy={logoutState.isLoading}
        >
          <div className="space-y-5">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
                <LogOut size={26} />
              </div>

              <h3 className="text-lg font-semibold text-slate-900">
                Are you sure you want to sign out?
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Your applications and saved information
                will remain available when you sign in
                again.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmLogout(false)}
                disabled={logoutState.isLoading}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleLogout}
                disabled={logoutState.isLoading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
              >
                {logoutState.isLoading ? (
                  <LoaderCircle
                    size={16}
                    className="animate-spin"
                  />
                ) : (
                  <LogOut size={16} />
                )}

                {logoutState.isLoading
                  ? "Signing out..."
                  : "Sign out"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Application footer */}

      <footer className="py-6 text-center">
        <div className="flex items-center justify-center gap-2 text-slate-500">
          <BriefcaseBusiness size={18} />

          <span className="text-sm font-semibold">
            JobFlow
          </span>
        </div>

        <p className="mt-2 text-xs text-slate-400">
          Your career journey, organized.
        </p>

        <p className="mt-1 text-xs text-slate-400">
          Version 1.0.0
        </p>

        <p className="mt-3 text-xs text-slate-400">
          &copy; {new Date().getFullYear()} JobFlow.
          All rights reserved.
        </p>
      </footer>
    </div>
  );
}