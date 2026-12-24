import * as Crypto from "expo-crypto";
import * as SecureStore from "expo-secure-store";
import * as WebBrowser from "expo-web-browser";

import {
  API_URL,
  APP_REDIRECT_URI,
} from "../constants/api";

import {
  AuthSession,
  AuthUser,
} from "../types/auth";

import {
  unregisterDevice,
} from "./pushNotificationService";

WebBrowser.maybeCompleteAuthSession();

const TOKEN_KEY = "workshop_access_token";

export class AuthError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "AuthError";
  }
}

async function handleResponse<T>(
  response: Response
): Promise<T> {
  const data = await response.json().catch(() => null);

  console.log("API URL:", response.url);
  console.log("API Status:", response.status);

  if (!response.ok) {
    console.error("API Error:", data);

    throw new AuthError(
      data?.detail ?? "An unexpected error occurred.",
      response.status
    );
  }

  return data as T;
}

async function generateVerifier(): Promise<string> {
  const bytes = await Crypto.getRandomBytesAsync(32);

  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function generateChallenge(
  verifier: string,
): Promise<string> {
  const digest = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    verifier,
    {
      encoding: Crypto.CryptoEncoding.BASE64,
    },
  );

  return digest
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export async function loginWithDiscord():
  Promise<AuthSession | null> {

  const verifier = await generateVerifier();

  const challenge = await generateChallenge(verifier);

  const loginUrl =
    `${API_URL}/auth/discord` +
    `?challenge=${encodeURIComponent(challenge)}`;

  const result = await WebBrowser.openAuthSessionAsync(
    loginUrl,
    APP_REDIRECT_URI,
  );

  if (result.type !== "success") {
    return null;
  }

  const callback = new URL(result.url);

  if (
    callback.protocol !== "workshopapp:" ||
    callback.hostname !== "auth" ||
    callback.pathname !== "/callback"
  ) {
    throw new Error("Invalid authentication callback.");
  }

  const code = callback.searchParams.get("code");

  if (!code) {
    throw new Error("No authentication code received.");
  }

  const response = await fetch(
    `${API_URL}/auth/exchange`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code,
        verifier,
      }),
    },
  );

  const session =
    await handleResponse<AuthSession>(response);

  await SecureStore.setItemAsync(
    TOKEN_KEY,
    session.accessToken,
  );

  return session;
}

export async function getStoredToken():
  Promise<string | null> {

  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function getCurrentUser(
  token: string,
): Promise<AuthUser> {

  const response = await fetch(
    `${API_URL}/auth/me`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return handleResponse<AuthUser>(response);
}

export async function clearStoredToken():
  Promise<void> {

  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

export async function logout(
  token: string,
): Promise<void> {

  await unregisterDevice(token);

  const response = await fetch(
    `${API_URL}/auth/logout`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (response.status !== 401) {
    await handleResponse(response);
  }

  await clearStoredToken();
}