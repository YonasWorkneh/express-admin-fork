import { store } from "@/store/store";
import { logout as logoutAction } from "@/features/auth/authSlice";
import { clearSession } from "@/features/auth/session";

/** End the session: clear persisted tokens and reset auth state. */
export const logout = () => {
  clearSession();
  store.dispatch(logoutAction());
};
