import {
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl:
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:5000/api",

  credentials: "include",

  prepareHeaders: (headers) => {
    headers.set("X-JobFlow-Request", "true");

    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: "api",

  baseQuery,

  tagTypes: [
    "Auth",
    "Application",
    "Dashboard",
  ],

  endpoints: () => ({}),
});