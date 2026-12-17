import axios from "axios";

// Select the backend here. This is the only backend switch for dev and production.
// Vite forwards local requests to this URL; production calls it directly.
export const defaultApiBaseUrl = "https://rb.minders-cafe.com/api";
// export const defaultApiBaseUrl = "http://the-mind-laravel.test/api";

// Set only by the Vite dev server, using the selected URL above.
declare const __MIND_DEV_API_BASE__: string | undefined;

export const axiosClient = axios.create({
  baseURL:
    typeof __MIND_DEV_API_BASE__ === "string"
      ? __MIND_DEV_API_BASE__
      : defaultApiBaseUrl,
  withCredentials: true,
  timeout: 60000 * 15,
  headers: { Accept: "application/json" },
});

axiosClient.interceptors.response.use(
  (response) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("tdelta:api-response", {
          detail: {
            data: response.data,
            method: response.config?.method?.toUpperCase() || "GET",
            status: response.status,
            url: axiosClient.getUri(response.config || {}),
            capturedAt: new Date().toISOString(),
          },
        }),
      );
    }
    return response.data;
  },
  (error) => {
    if (
      typeof window !== "undefined" &&
      [401, 419].includes(error.response?.status) &&
      error.config?.url?.startsWith("/admin/")
    ) {
      window.dispatchEvent(new Event("mind:session-expired"));
    }
    return Promise.reject(error);
  },
);
