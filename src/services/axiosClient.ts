import axios from "axios";

// Swap these lines to test against Laragon instead. An environment override takes priority.
const defaultApiBaseUrl = 'https://rb.minders-cafe.com/api';
// const defaultApiBaseUrl = 'http://the-mind-laravel.test/api';

export const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL?.trim() || defaultApiBaseUrl,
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
    if (typeof window !== 'undefined' && [401, 419].includes(error.response?.status) && error.config?.url?.startsWith('/admin/')) {
      window.dispatchEvent(new Event('mind:session-expired'));
    }
    return Promise.reject(error);
  },
);
