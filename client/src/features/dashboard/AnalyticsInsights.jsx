import {
  Lightbulb,
  Bookmark,
  CalendarDays,
  Trophy,
  Target,
} from "lucide-react";

export default function AnalyticsInsights({
  summary,
  workModes = [],
}) {
  const insights = [];

  if (summary.totalApplications === 0) {
    insights.push({
      icon: Target,
      title: "Start your job search",
      description:
        "Add your first application to unlock personalized insights.",
    });
  } else {
    if (summary.saved > 0) {
      insights.push({
        icon: Bookmark,
        title: "Review your saved opportunities",
        description:
          `You have ${summary.saved} saved applications. Review them and apply to suitable roles.`,
      });
    }

    if (summary.interviews > 0) {
      insights.push({
        icon: CalendarDays,
        title: "Prepare for your interviews",
        description:
          `${summary.interviews} applications are currently in the interview stage. Keep your preparation and schedules updated.`,
      });
    }

    if (summary.offers > 0) {
      insights.push({
        icon: Trophy,
        title: "Review your job offers",
        description:
          `You have ${summary.offers} applications in the offer stage. Compare compensation, responsibilities and growth opportunities.`,
      });
    }

    const preferredMode = [...workModes]
      .filter((item) => item.count > 0)
      .sort((a, b) => b.count - a.count)[0];

    if (preferredMode) {
      insights.push({
        icon: Target,
        title: "Your most tracked work mode",
        description:
          `${preferredMode.workMode} accounts for ${preferredMode.count} of your tracked opportunities.`,
      });
    }

    if (summary.active === 0) {
      insights.push({
        icon: Lightbulb,
        title: "Build an active pipeline",
        description:
          "You currently have no applications in the Applied, Assessment or Interview stages. Consider exploring new opportunities.",
      });
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
          <Lightbulb size={23} />
        </div>

        <div>
          <h3 className="font-semibold text-slate-900">
            Job search insights
          </h3>

          <p className="text-sm text-slate-500">
            Based on your application activity
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {insights.map((insight) => {
          const Icon = insight.icon;

          return (
            <div
              key={insight.title}
              className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
            >
              <Icon
                size={20}
                className="mt-0.5 shrink-0 text-primary-600"
              />

              <div>
                <h4 className="text-sm font-semibold text-slate-800">
                  {insight.title}
                </h4>

                <p className="mt-1 text-sm leading-relaxed text-slate-500">
                  {insight.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}