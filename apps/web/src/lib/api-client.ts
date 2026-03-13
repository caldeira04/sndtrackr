import { endpointMatrix } from "@sndtrackr/contracts";

type ApiClientOptions = {
  baseUrl?: string;
};

const defaultBaseUrl =
  typeof window === "undefined"
    ? "http://localhost:3001"
    : window.location.origin;

export const createApiClient = (options: ApiClientOptions = {}) => {
  const baseUrl = options.baseUrl ?? defaultBaseUrl;

  const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
    const response = await fetch(`${baseUrl}${path}`, {
      credentials: "include",
      headers: {
        "content-type": "application/json",
        ...(init?.headers ?? {}),
      },
      ...init,
    });

    const json = await response.json();

    if (!response.ok) {
      throw new Error(json?.error?.message ?? "Request failed");
    }

    return json as T;
  };

  return {
    getHealth: () =>
      request<{ success: true; data: { status: string } }>("/health/live", {
        method: "GET",
      }),
    endpointMatrix,
  };
};
