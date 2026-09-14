import type { Role, User } from "@/types/auth";

/**
 * The only module that touches persisted session data. Everything else reads
 * the session from the Redux auth slice.
 */
const KEYS = {
  accessToken: "accessToken",
  refreshToken: "refreshToken",
  user: "user",
  role: "role",
} as const;

export interface StoredSession {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  role: Role | null;
}

export const getAccessToken = () => localStorage.getItem(KEYS.accessToken);
export const getRefreshToken = () => localStorage.getItem(KEYS.refreshToken);

export function saveTokens(accessToken: string, refreshToken: string) {
  localStorage.setItem(KEYS.accessToken, accessToken);
  localStorage.setItem(KEYS.refreshToken, refreshToken);
}

export function saveSession(session: {
  user: User;
  accessToken: string;
  refreshToken: string;
}) {
  saveTokens(session.accessToken, session.refreshToken);
  localStorage.setItem(KEYS.user, JSON.stringify(session.user));
  if (session.user.role) {
    localStorage.setItem(KEYS.role, JSON.stringify(session.user.role));
  }
}

export function clearSession() {
  Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
}

/** Reads the persisted session; tolerates missing or corrupt user/role JSON. */
export function readSession(): StoredSession {
  let user: User | null = null;
  let role: Role | null = null;

  const userStr = localStorage.getItem(KEYS.user);
  if (userStr) {
    try {
      user = JSON.parse(userStr) as User;
      role = user.role ?? null;
    } catch {
      localStorage.removeItem(KEYS.user);
    }
  }

  const roleStr = localStorage.getItem(KEYS.role);
  if (roleStr) {
    try {
      role = JSON.parse(roleStr) as Role;
    } catch {
      // ignore an invalid role blob
    }
  }

  if (user && !role) role = user.role ?? null;

  return {
    accessToken: getAccessToken(),
    refreshToken: getRefreshToken(),
    user,
    role,
  };
}
