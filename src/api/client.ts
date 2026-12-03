/**
 * @file client.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

type ApiOptions = RequestInit;

const API_URL = import.meta.env.VITE_API_URL;

/**
 * Sends an HTTP request to the backend and processes the response.
 *
 * @typeParam T - The expected response data type.
 * @param endpoint - The API endpoint relative to the base URL.
 * @param options - Optional HTTP request configuration.
 * @returns A promise containing the parsed response data,
 * or undefined for a 204 No Content response.
 * @throws An error if the request fails or the response cannot be parsed.
 */
export async function api<T>(
  endpoint: string,
  options?: ApiOptions
): Promise<T> {
  const isFormData = options?.body instanceof FormData;

  const response = await fetch(`${API_URL}${endpoint}`, {
    credentials: "include",
    ...options,
    headers: {
      ...(!isFormData && {
        "Content-Type": "application/json",
      }),
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const errorBody = await response.text();

    throw new Error(
      `API Error: ${response.status}${errorBody ? ` - ${errorBody}` : ""}`
    );
  }

  // A 204 No Content response has no body to parse.
  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}