export const toLocalDateTime = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Date(
    date.getTime() -
      date.getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 16);
};

export const getScheduledEvents = (applications = []) => {
  return applications
    .flatMap((application) => {
      const events = [];

      if (application.interviewDate) {
        events.push({
          id: `${application._id}-interview`,
          type: "Interview",
          date: application.interviewDate,
          application,
        });
      }

      if (application.followUpDate) {
        events.push({
          id: `${application._id}-followup`,
          type: "Follow-up",
          date: application.followUpDate,
          application,
        });
      }

      return events;
    })
    .filter(
      (event) =>
        !Number.isNaN(new Date(event.date).getTime())
    )
    .sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );
};

export const getEventTiming = (value) => {
  const date = new Date(value);
  const now = new Date();

  if (date < now) {
    return "Past";
  }

  if (date.toDateString() === now.toDateString()) {
    return "Today";
  }

  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (
    date.toDateString() === tomorrow.toDateString()
  ) {
    return "Tomorrow";
  }

  return "Upcoming";
};