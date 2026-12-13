import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  UserRound,
  ShieldCheck,
  LogOut,
  Globe,
  Info,
  LoaderCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import { baseApi } from "../api/baseApi";

import {
  useGetMeQuery,
  useLogoutMutation,
} from "../features/auth/authApi";

import Loader from "../components/common/Loader";

import {
  formatDateOnly,
} from "../utils/formatDate";

import {
  getErrorMessage,
} from "../utils/getErrorMessage";

function InfoRow({ label, value }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 py-4 last:border-0">
      <span className="text-sm text-slate-500">
        {label}
      </span>

      <span className="break-all text-sm font-medium text-slate-800">
        {value}
      </span>
    </div>
  );
}

function SettingsSection({
  title,
  icon: Icon,
  children,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-xl bg-primary-50 p-3 text-primary-600">
          <Icon size={22} />
        </div>

        <h2 className="text-lg font-semibold text-slate-900">
          {title}
        </h2>
      </div>

      {children}
    </section>
  );
}

export default function SettingsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
    return <Loader message="Loading your profile..." />;
  }

  if (isError || !user) {
    return (
      <div className="rounded-xl bg-red-50 p-6 text-center">
        <p className="text-sm text-red-700">
          {getErrorMessage(error)}
        </p>

        <button
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-primary-600 px-4 py-2 text-sm text-white"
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

  const timezone =
    Intl.DateTimeFormat()
      .resolvedOptions()
      .timeZone;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Settings
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Manage your account and workspace information.
        </p>
      </div>

      <SettingsSection
        title="My profile"
        icon={UserRound}
      >
        <div className="mb-5 flex flex-wrap items-center gap-4 rounded-xl bg-slate-50 p-5">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary-600 text-2xl font-bold text-white">
            {initials}
          </div>

          <div className="min-w-0">
            <h3 className="break-words text-xl font-bold text-slate-900">
              {user.name}
            </h3>

            <p className="mt-1 break-all text-sm text-slate-500">
              {user.email}
            </p>

            <p className="mt-2 text-xs font-semibold text-green-600">
              Active account
            </p>
          </div>
        </div>

        <InfoRow
          label="Full name"
          value={user.name}
        />

        <InfoRow
          label="Email address"
          value={user.email}
        />

        <InfoRow
          label="Member since"
          value={formatDateOnly(user.createdAt)}
        />
      </SettingsSection>

      <SettingsSection
        title="Account security"
        icon={ShieldCheck}
      >
        <InfoRow
          label="Authentication method"
          value="JWT authentication"
        />

        <InfoRow
          label="Session storage"
          value="HTTP-only cookie"
        />

        <InfoRow
          label="Password protection"
          value="Bcrypt hashing"
        />

        <InfoRow
          label="Session validity"
          value="Up to 7 days"
        />

        <div className="mt-4 rounded-xl bg-green-50 p-4 text-sm leading-relaxed text-green-700">
          Your authentication token is stored in an
          HTTP-only cookie instead of browser
          localStorage.
        </div>
      </SettingsSection>

      <SettingsSection
        title="Workspace information"
        icon={Globe}
      >
        <InfoRow
          label="Application"
          value="JobFlow"
        />

        <InfoRow
          label="Timezone"
          value={timezone}
        />

        <InfoRow
          label="Language"
          value="English"
        />

        <InfoRow
          label="Date format"
          value="Day Month Year"
        />
      </SettingsSection>

      <SettingsSection
        title="About JobFlow"
        icon={Info}
      >
        <p className="text-sm leading-relaxed text-slate-600">
          JobFlow is a full-stack job application
          management platform designed to help job
          seekers organize opportunities, track
          application statuses, schedule interviews
          and analyze their job search progress.
        </p>

        <InfoRow
          label="Version"
          value="1.0.0"
        />

        <InfoRow
          label="Technology"
          value="MongoDB, Express, React, Node.js"
        />
      </SettingsSection>

      <SettingsSection
        title="Session management"
        icon={LogOut}
      >
        <p className="mb-4 text-sm text-slate-500">
          Sign out of your current JobFlow session.
        </p>

        <button
          onClick={handleLogout}
          disabled={logoutState.isLoading}
          className="flex items-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
        >
          {logoutState.isLoading ? (
            <LoaderCircle
              size={18}
              className="animate-spin"
            />
          ) : (
            <LogOut size={18} />
          )}

          {logoutState.isLoading
            ? "Signing out..."
            : "Sign out"}
        </button>
      </SettingsSection>
    </div>
  );
}