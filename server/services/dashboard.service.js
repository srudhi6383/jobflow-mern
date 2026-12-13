import mongoose from "mongoose";
import Application from "../models/Application.js";

import {
  APPLICATION_STATUSES,
  WORK_MODES,
} from "../utils/constants.js";

export const getDashboardStats = async (userId) => {
  const user = new mongoose.Types.ObjectId(userId);

  const now = new Date();

  const nextSevenDays = new Date(
    now.getTime() + 7 * 24 * 60 * 60 * 1000
  );

  const sixMonthsAgo = new Date(
    Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth() - 5,
      1
    )
  );

  const [
    statusResults,
    workModeResults,
    monthlyResults,
    upcomingInterviews,
    upcomingFollowUps,
    recentApplications,
  ] = await Promise.all([
    // Application status distribution
    Application.aggregate([
      { $match: { user } },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]),

    // Work mode distribution
    Application.aggregate([
      { $match: { user } },
      {
        $group: {
          _id: "$workMode",
          count: { $sum: 1 },
        },
      },
    ]),

    // Monthly application activity
    Application.aggregate([
      {
        $match: {
          user,
          appliedDate: {
            $gte: sixMonthsAgo,
            $lte: now,
          },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m",
              date: "$appliedDate",
              timezone: "UTC",
            },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),

    // Upcoming interviews within seven days
    Application.find({
      user,
      status: {
        $nin: ["Rejected", "Withdrawn"],
      },
      interviewDate: {
        $gte: now,
        $lte: nextSevenDays,
      },
    })
      .select(
        "company position interviewDate status workMode"
      )
      .sort({ interviewDate: 1 })
      .limit(5)
      .lean(),

    // Upcoming follow-ups within seven days
    Application.find({
      user,
      status: {
        $nin: ["Rejected", "Withdrawn"],
      },
      followUpDate: {
        $gte: now,
        $lte: nextSevenDays,
      },
    })
      .select(
        "company position followUpDate status"
      )
      .sort({ followUpDate: 1 })
      .limit(5)
      .lean(),

    // Recently created applications
    Application.find({ user })
      .select(
        "company position status priority workMode createdAt"
      )
      .sort({ createdAt: -1, _id: -1 })
      .limit(5)
      .lean(),
  ]);

  const statusCounts = Object.fromEntries(
    APPLICATION_STATUSES.map((status) => [
      status,
      0,
    ])
  );

  statusResults.forEach(({ _id, count }) => {
    statusCounts[_id] = count;
  });

  const workModeCounts = Object.fromEntries(
    WORK_MODES.map((mode) => [mode, 0])
  );

  workModeResults.forEach(({ _id, count }) => {
    workModeCounts[_id] = count;
  });

  const totalApplications = Object.values(
    statusCounts
  ).reduce((total, count) => total + count, 0);

  const monthlyMap = Object.fromEntries(
    monthlyResults.map(({ _id, count }) => [
      _id,
      count,
    ])
  );

  const monthlyApplications = Array.from(
    { length: 6 },
    (_, index) => {
      const date = new Date(
        Date.UTC(
          now.getUTCFullYear(),
          now.getUTCMonth() - 5 + index,
          1
        )
      );

      const key = date
        .toISOString()
        .slice(0, 7);

      return {
        month: key,
        label: date.toLocaleString("en-US", {
          month: "short",
          year: "numeric",
          timeZone: "UTC",
        }),
        count: monthlyMap[key] || 0,
      };
    }
  );

  return {
    summary: {
      totalApplications,
      saved: statusCounts.Saved,
      applied: statusCounts.Applied,
      assessments: statusCounts.Assessment,
      interviews: statusCounts.Interview,
      offers: statusCounts.Offer,
      rejected: statusCounts.Rejected,
      withdrawn: statusCounts.Withdrawn,
      active:
        statusCounts.Applied +
        statusCounts.Assessment +
        statusCounts.Interview,
    },

    statusDistribution: APPLICATION_STATUSES.map(
      (status) => ({
        status,
        count: statusCounts[status],
      })
    ),

    workModeDistribution: WORK_MODES.map(
      (workMode) => ({
        workMode,
        count: workModeCounts[workMode],
      })
    ),

    monthlyApplications,
    upcomingInterviews,
    upcomingFollowUps,
    recentApplications,
  };
};