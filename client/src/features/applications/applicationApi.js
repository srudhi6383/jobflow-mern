import { baseApi } from "../../api/baseApi";

export const applicationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getApplications: builder.query({
      query: (params = {}) => ({
        url: "/applications",
        params: Object.fromEntries(
          Object.entries(params).filter(
            ([, value]) =>
              value !== "" &&
              value !== undefined &&
              value !== null
          )
        ),
      }),

      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ _id }) => ({
                type: "Application",
                id: _id,
              })),
              { type: "Application", id: "LIST" },
            ]
          : [{ type: "Application", id: "LIST" }],
    }),

    getApplicationById: builder.query({
      query: (id) => `/applications/${id}`,

      transformResponse: (response) => response.data,

      providesTags: (result, error, id) => [
        { type: "Application", id },
      ],
    }),

    createApplication: builder.mutation({
      query: (data) => ({
        url: "/applications",
        method: "POST",
        body: data,
      }),

      invalidatesTags: (result, error) =>
        error
          ? []
          : [
              { type: "Application", id: "LIST" },
              "Dashboard",
            ],
    }),

    updateApplication: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/applications/${id}`,
        method: "PATCH",
        body: data,
      }),

      invalidatesTags: (result, error, { id }) =>
        error
          ? []
          : [
              { type: "Application", id },
              { type: "Application", id: "LIST" },
              "Dashboard",
            ],
    }),

    deleteApplication: builder.mutation({
      query: (id) => ({
        url: `/applications/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: (result, error, id) =>
        error
          ? []
          : [
              { type: "Application", id },
              { type: "Application", id: "LIST" },
              "Dashboard",
            ],
    }),
  }),
});

export const {
  useGetApplicationsQuery,
  useGetApplicationByIdQuery,
  useCreateApplicationMutation,
  useUpdateApplicationMutation,
  useDeleteApplicationMutation,
} = applicationApi;