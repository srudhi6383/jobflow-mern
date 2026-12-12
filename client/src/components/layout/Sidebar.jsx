import { NavLink } from "react-router-dom";

import {
  BriefcaseBusiness,
  LayoutDashboard,
  FolderKanban,
  CalendarDays,
  ChartNoAxesCombined,
  Settings,
  X,
} from "lucide-react";

import {
  useGetMeQuery,
} from "../../features/auth/authApi";

const navigation = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Applications",
    path: "/applications",
    icon: FolderKanban,
  },
  {
    name: "Interviews",
    path: "/interviews",
    icon: CalendarDays,
  },
  {
    name: "Analytics",
    path: "/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar({
  isOpen,
  onClose,
}) {
  const { data: user } = useGetMeQuery();

  const initials = user?.name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "U";

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-900 text-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full invisible lg:visible"
        }`}
      >
        <div className="flex h-20 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary-600 p-2.5">
              <BriefcaseBusiness size={24} />
            </div>

            <div>
              <h1 className="text-xl font-bold">
                JobFlow
              </h1>

              <p className="text-xs text-slate-400">
                Career workspace
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="text-slate-400 lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <nav
          aria-label="Main navigation"
          className="flex-1 overflow-y-auto px-4 py-6"
        >
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Workspace
          </p>

          <div className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-primary-600 text-white"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <Icon size={20} />

                  {item.name}
                </NavLink>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-slate-800 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-slate-800 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-600 text-sm font-semibold">
              {initials}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {user?.name}
              </p>

              <p className="truncate text-xs text-slate-400">
                {user?.email}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}