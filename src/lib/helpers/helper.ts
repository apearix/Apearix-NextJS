export interface AuthUser {
  id: number;
  first_name: string;
  last_name: string;
  full_name: string;
  wallet_balance: any;
  email: string;
  avatar: string;
  roles?: { id: number; name: string; prefix: string }[];
  [key: string]: any;
}

// Helper to read cookie
export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null; // SSR-safe
  const match = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[1]) : null;
}

// Helper to set cookie
export function setCookieData(name: string, value: string, days = 7) {
  if (typeof document === "undefined") return;
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)};expires=${expires.toUTCString()};path=/`;
}

function capitalizeFirst(str: string) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function getAuthUser(): { user: AuthUser | null; role: string | null } {
  if (typeof document === "undefined") return { user: null, role: null }; // SSR safety

  let user: AuthUser | null = null;
  let role: string | null = null;

  try {
    const rawUserData = getCookie("user_data");
    if (rawUserData) {
      const parsed = JSON.parse(rawUserData);
      user = typeof parsed === "string" ? JSON.parse(parsed) : parsed;
    }
  } catch (e) {
    user = null;
  }

  // Fallback to localStorage if cookie user is not found or empty
  if (!user || (typeof user === "object" && Object.keys(user).length === 0)) {
    try {
      const localUserData =
        localStorage.getItem("user_data") ||
        localStorage.getItem("currentUser") ||
        localStorage.getItem("user");
      if (localUserData) {
        const parsed = JSON.parse(localUserData);
        user = typeof parsed === "string" ? JSON.parse(parsed) : parsed;
      }
    } catch (e) {
      // ignore
    }
  }

  try {
    const rawRole =
      getCookie("user_role") ||
      (typeof window !== "undefined"
        ? localStorage.getItem("user_role") || localStorage.getItem("role")
        : null);
    if (rawRole) {
      role = capitalizeFirst(rawRole);
    }
  } catch (e) {
    // ignore
  }

  return { user, role };
}

export function updateAuthUserCookie(updates: Record<string, any>) {
  if (typeof document === "undefined") return;
  try {
    const rawUserData = getCookie("user_data");
    let currentUser: any = {};
    if (rawUserData) {
      try {
        const parsed = JSON.parse(rawUserData);
        currentUser = typeof parsed === "string" ? JSON.parse(parsed) : parsed;
      } catch {
        currentUser = {};
      }
    }
    const updatedUser = { ...currentUser, ...updates };
    if (updatedUser.user && typeof updatedUser.user === "object") {
      updatedUser.user = { ...updatedUser.user, ...updates };
    }
    setCookieData("user_data", JSON.stringify(updatedUser), 7);
    if (typeof localStorage !== "undefined") {
      try {
        localStorage.setItem("user_data", JSON.stringify(updatedUser));
        localStorage.setItem("user", JSON.stringify(updatedUser));
        localStorage.setItem("currentUser", JSON.stringify(updatedUser));
      } catch {}
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("auth_user_updated"));
    }
  } catch (err) {
    console.error("Failed to update user cookie:", err);
  }
}
