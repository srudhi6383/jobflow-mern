export const calculatePercentage = (
  value,
  total
) => {
  if (!total) return 0;

  return Number(
    ((value / total) * 100).toFixed(1)
  );
};

export const getAnalyticsMetrics = (summary) => {
  const total = summary.totalApplications || 0;

  return {
    total,
    interviewRate: calculatePercentage(
      summary.interviews,
      total
    ),
    offerRate: calculatePercentage(
      summary.offers,
      total
    ),
    rejectionRate: calculatePercentage(
      summary.rejected,
      total
    ),
    activeRate: calculatePercentage(
      summary.active,
      total
    ),
  };
};