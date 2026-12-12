import {
  BriefcaseBusiness,
  CheckCircle2,
} from "lucide-react";

const features = [
  "Manage all your job applications",
  "Never miss an upcoming interview",
  "Track your job search progress",
  "Stay organized with smart analytics",
];

export default function AuthLayout({ children }) {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Branding section */}
      <section className="relative hidden overflow-hidden bg-primary-900 p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">

        <div className="absolute -left-32 -bottom-32 h-96 w-96 rounded-full bg-primary-700 opacity-50" />

        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary-500 opacity-20" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="rounded-xl bg-primary-500 p-3">
            <BriefcaseBusiness size={26} />
          </div>

          <span className="text-2xl font-bold">
            JobFlow
          </span>
        </div>

        <div className="relative z-10 max-w-lg">
          <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
            Your next career move starts here.
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-indigo-200">
            Organize your applications, track your
            interviews, and take control of your job
            search journey.
          </p>

          <div className="mt-10 space-y-5">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3"
              >
                <CheckCircle2
                  size={21}
                  className="shrink-0 text-indigo-300"
                />

                <span className="text-sm text-indigo-100">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-sm text-indigo-300">
          © {new Date().getFullYear()} JobFlow.
          All rights reserved.
        </p>
      </section>

      {/* Form section */}
      <section className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">

          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <div className="rounded-xl bg-primary-600 p-3 text-white">
              <BriefcaseBusiness size={24} />
            </div>

            <span className="text-2xl font-bold text-slate-900">
              JobFlow
            </span>
          </div>

          {children}
        </div>
      </section>
    </main>
  );
}