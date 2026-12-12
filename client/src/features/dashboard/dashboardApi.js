import { baseApi } from "../../api/baseApi";

export const dashboardApi =
  baseApi.injectEndpoints({
    endpoints: (builder) => ({
      getDashboardStats: builder.query({
        query: () => "/dashboard/stats",

        transformResponse: (response) =>
          response.data,

        providesTags: ["Dashboard"],
      }),
    }),
  });

export const {
  useGetDashboardStatsQuery,
} = dashboardApi;