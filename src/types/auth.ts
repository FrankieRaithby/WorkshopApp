export type StaffRole = {
  id: string;
  name: string;
  color: string;
};

export type AuthUser = {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;

  roleIds: string[];

  roleId: string;
  roleName: string;
  roleColor: string;

  staffRoles: StaffRole[];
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