import {
  getDashboardStats,
} from "../services/dashboard.service.js";

export const getStats = async (req, res) => {
  const stats = await getDashboardStats(
    req.user.id
  );

  return res.status(200).json({
    success: true,
    data: stats,
  });
};