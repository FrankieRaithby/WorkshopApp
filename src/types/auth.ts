export type AuthUser = {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  roleIds: string[];
};

export type AuthSession = {
  accessToken: string;
  user: AuthUser;
};

export type AuthContextType = {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};