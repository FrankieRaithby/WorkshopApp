import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

import {
    AuthContextType,
    AuthUser,
} from "../types/auth";

import {
    AuthError,
    clearStoredToken,
    getCurrentUser,
    getStoredToken,
    loginWithDiscord,
    logout,
} from "../services/authService";

const AuthContext =
  createContext<AuthContextType | undefined>(
    undefined,
  );

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] =
    useState<AuthUser | null>(null);

  const [accessToken, setAccessToken] =
    useState<string | null>(null);

  const [isLoading, setIsLoading] =
    useState(true);

  useEffect(() => {
    restoreSession();
  }, []);

  async function restoreSession() {
    try {
      const token = await getStoredToken();

      if (!token) {
        return;
      }

      const currentUser =
        await getCurrentUser(token);

      setAccessToken(token);
      setUser(currentUser);

    } catch (error) {
      console.error(
        "Failed to restore session:",
        error,
      );

      if (
        error instanceof AuthError &&
        (error.status === 401 ||
          error.status === 403)
      ) {
        await clearStoredToken();
      }

    } finally {
      setIsLoading(false);
    }
  }

  async function signIn() {
    const session = await loginWithDiscord();

    if (!session) {
      return;
    }

    setAccessToken(session.accessToken);
    setUser(session.user);
  }

  async function signOut() {
    if (accessToken) {
      await logout(accessToken);
    } else {
      await clearStoredToken();
    }

    setAccessToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated:
          !!user && !!accessToken,
        isLoading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider.",
    );
  }

  return context;
}