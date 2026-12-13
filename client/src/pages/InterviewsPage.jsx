import { useState } from "react";

import {
  CalendarPlus,
  CalendarDays,
  Clock,
  History,
  RefreshCw,
  LoaderCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  useGetAllApplicationsQuery,
  useUpdateApplicationMutation,
} from "../features/applications/applicationApi";

import InterviewCard from "../features/interviews/InterviewCard";
import ScheduleForm from "../features/interviews/ScheduleForm";

import {
  getScheduledEvents,
} from "../features/interviews/interviewUtils";

import Modal from "../components/common/Modal";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";

import StatCard from "../features/dashboard/StatCard";

import {
  getErrorMessage,
} from "../utils/getErrorMessage";

const tabs = [
  "Upcoming",
  "Interviews",
  "Follow-ups",
  "Past events",
];

export default function InterviewsPage() {
  const [activeTab, setActiveTab] =
    useState("Upcoming");

  const [scheduleModal, setScheduleModal] =
    useState(null);

  const [cancelTarget, setCancelTarget] =
    useState(null);

  const [serverError, setServerError] =
    useState("");

  const {
    data: applications = [],
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetAllApplicationsQuery();

  const [updateApplication, updateState] =
    useUpdateApplicationMutation();

  const isSaving = updateState.isLoading;

  const events = getScheduledEvents(applications);

  const now = new Date();

  const upcomingEvents = events.filter(
    (event) =>
      new Date(event.date) >= now &&
      !["Rejected", "Withdrawn"].includes(
        event.application.status
      )
  );

  const pastEvents = events
    .filter((event) => new Date(event.date) < now)
    .reverse();

  const interviews = upcomingEvents.filter(
    (event) => event.type === "Interview"
  );

  const followUps = upcomingEvents.filter(
    (event) => event.type === "Follow-up"
  );

  const eventGroups = {
    Upcoming: upcomingEvents,
    Interviews: interviews,
    "Follow-ups": followUps,
    "Past events": pastEvents,
  };

  const visibleEvents = eventGroups[activeTab];

  const availableApplications = applications.filter(
    (application) =>
      !["Rejected", "Withdrawn"].includes(
        application.status
      )
  );

  const openScheduleModal = (event = null) => {
    setServerError("");
    setScheduleModal({ event });
  };

  const closeScheduleModal = () => {
    setScheduleModal(null);
    setServerError("");
  };

  const handleSchedule = async ({
    applicationId,
    type,
    date,
  }) => {
    setServerError("");

    const payload =
      type === "Interview"
        ? {
            interviewDate: date,
            status: "Interview",
          }
        : {
            followUpDate: date,
          };

    try {
      await updateApplication({
        id: applicationId,
        ...payload,
      }).unwrap();

      toast.success(
        scheduleModal?.event
          ? "Event rescheduled successfully"
          : "Event scheduled successfully"
      );

      closeScheduleModal();
      setActiveTab("Upcoming");
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  const handleCancelEvent = async () => {
    if (!cancelTarget) return;

    const dateField =
      cancelTarget.type === "Interview"
        ? "interviewDate"
        : "followUpDate";

    try {
      await updateApplication({
        id: cancelTarget.application._id,
        [dateField]: null,
      }).unwrap();

      toast.success("Scheduled event cancelled");

      setCancelTarget(null);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  if (isLoading) {
    return <Loader message="Loading your schedule..." />;
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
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

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Interviews & Follow-ups
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Stay organized and never miss an
            important career opportunity.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            aria-label="Refresh schedule"
            className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600"
          >
            <RefreshCw
              size={18}
              className={
                isFetching ? "animate-spin" : ""
              }
            />
          </button>

          <button
            onClick={() => openScheduleModal()}
            disabled={
              availableApplications.length === 0
            }
            className="flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white hover:bg-primary-700 disabled:opacity-50"
          >
            <CalendarPlus size={19} />
            Schedule event
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Upcoming interviews"
          value={interviews.length}
          icon={CalendarDays}
          color="bg-amber-50 text-amber-600"
          description="Scheduled interview events"
        />

        <StatCard
          title="Upcoming follow-ups"
          value={followUps.length}
          icon={Clock}
          color="bg-blue-50 text-blue-600"
          description="Pending follow-up events"
        />

        <StatCard
          title="Past events"
          value={pastEvents.length}
          icon={History}
          color="bg-slate-100 text-slate-600"
          description="Previous scheduled events"
        />
      </div>

      <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            aria-pressed={activeTab === tab}
            className={`rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              activeTab === tab
                ? "bg-primary-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {visibleEvents.length === 0 ? (
        <section className="rounded-2xl border border-slate-200 bg-white">
          <EmptyState
            title="No scheduled events"
            description={
              availableApplications.length === 0
                ? "Add an active job application before scheduling an event."
                : "Your scheduled interviews and follow-ups will appear here."
            }
          />
        </section>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {visibleEvents.map((event) => (
            <InterviewCard
              key={event.id}
              event={event}
              onReschedule={(event) => {
                if (
                  ["Rejected", "Withdrawn"].includes(
                    event.application.status
                  )
                ) {
                  toast.error(
                    "Reopen the application before rescheduling."
                  );
                  return;
                }

                openScheduleModal(event);
              }}
              onCancel={setCancelTarget}
            />
          ))}
        </div>
      )}

      {scheduleModal && (
        <Modal
          title={
            scheduleModal.event
              ? "Reschedule event"
              : "Schedule event"
          }
          size="sm"
          onClose={closeScheduleModal}
          busy={isSaving}
        >
          <ScheduleForm
            applications={availableApplications}
            event={scheduleModal.event}
            onSubmit={handleSchedule}
            onCancel={closeScheduleModal}
            isLoading={isSaving}
            serverError={serverError}
          />
        </Modal>
      )}

      {cancelTarget && (
        <Modal
          title="Cancel scheduled event"
          size="sm"
          onClose={() => setCancelTarget(null)}
          busy={isSaving}
        >
          <p className="text-sm leading-relaxed text-slate-600">
            Cancel the scheduled{" "}
            <strong>
              {cancelTarget.type.toLowerCase()}
            </strong>{" "}
            at{" "}
            <strong>
              {cancelTarget.application.company}
            </strong>
            ?
          </p>

          <p className="mt-3 text-sm text-slate-500">
            Your job application will not be deleted.
            Only the scheduled date will be removed.
          </p>

          <div className="mt-6 flex justify-end gap-3">
            <button
              disabled={isSaving}
              onClick={() => setCancelTarget(null)}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium"
            >
              Keep event
            </button>

            <button
              disabled={isSaving}
              onClick={handleCancelEvent}
              className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {isSaving && (
                <LoaderCircle
                  size={17}
                  className="animate-spin"
                />
              )}

              {isSaving
                ? "Cancelling..."
                : "Cancel event"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}