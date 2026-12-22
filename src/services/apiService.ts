import { API_URL } from "../constants/api";

import {
    AuthError,
    getStoredToken,
} from "./authService";

export async function authenticatedRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {

  const token = await getStoredToken();

  if (!token) {
    throw new AuthError(
      "Authentication required.",
      401,
    );
  }

  const headers = new Headers(options.headers);

  headers.set("Authorization", `Bearer ${token}`);
  headers.set("Accept", "application/json");

  if (options.body) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(
    `${API_URL}${path}`,
    {
      ...options,
      headers,
    },
  );

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new AuthError(
      typeof data?.detail === "string"
        ? data.detail
        : "Unable to complete request.",
      response.status,
    );
  }

  return data as T;
}