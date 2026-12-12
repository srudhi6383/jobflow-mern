import {
  CalendarDays,
  Clock,
} from "lucide-react";

import {
  formatDateTime,
} from "../../utils/formatDate";

import EmptyState from "../../components/common/EmptyState";

export default function UpcomingEvents({
  interviews = [],
  followUps = [],
}) {
  const sections = [
    {
      title: "Upcoming interviews",
      records: interviews,
      dateField: "interviewDate",
      icon: CalendarDays,
      color: "bg-amber-50 text-amber-600",
      empty: "No upcoming interviews",
    },
    {
      title: "Upcoming follow-ups",
      records: followUps,
      dateField: "followUpDate",
      icon: Clock,
      color: "bg-blue-50 text-blue-600",
      empty: "No upcoming follow-ups",
    },
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {sections.map((section) => {
        const Icon = section.icon;

        return (
          <section
            key={section.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h3 className="font-semibold text-slate-900">
              {section.title}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Next seven days
            </p>

            {section.records.length === 0 ? (
              <EmptyState
                title={section.empty}
                description="Scheduled events will appear here."
              />
            ) : (
              <div className="mt-4 divide-y divide-slate-100">
                {section.records.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-start gap-3 py-4"
                  >
                    <div className={`rounded-xl p-3 ${section.color}`}>
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800">
                        {item.company}
                      </p>

                      <p className="text-sm text-slate-500">
                        {item.position}
                      </p>

                      <p className="mt-1 text-xs font-medium text-slate-600">
                        {formatDateTime(
                          item[section.dateField]
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}