import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useDispatch } from "react-redux";
import { Menu, LogOut } from "lucide-react";
import toast from "react-hot-toast";

import { baseApi } from "../../api/baseApi";

import {
  useLogoutMutation,
} from "../../features/auth/authApi";

import {
  getErrorMessage,
} from "../../utils/getErrorMessage";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/applications": "Applications",
  "/interviews": "Interviews",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

export default function Header({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [logout, { isLoading }] =
    useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logout().unwrap();

      dispatch(baseApi.util.resetApiState());

      navigate("/login", { replace: true });

      toast.success("Logged out successfully");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <header className="sticky top-0 z-30 flex min-h-18 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={24} />
        </button>

        <h2 className="text-lg font-semibold text-slate-900">
          {pageTitles[location.pathname] || "JobFlow"}
        </h2>
      </div>

      <button
        onClick={handleLogout}
        disabled={isLoading}
        className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
      >
        <LogOut size={18} />

        <span className="hidden sm:inline">
          {isLoading ? "Signing out..." : "Logout"}
        </span>
      </button>
    </header>
  );
}