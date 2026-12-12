export const getErrorMessage = (
  error,
  fallback = "Something went wrong. Please try again."
) => {
  if (error?.status === "FETCH_ERROR") {
    return "Unable to connect to the server. Please try again.";
  }

  if (error?.status === 429) {
    return "Too many requests. Please try again later.";
  }

  if (error?.data?.errors?.length) {
    return error.data.errors
      .map((item) => item.message)
      .join(". ");
  }

  return error?.data?.message || fallback;
};