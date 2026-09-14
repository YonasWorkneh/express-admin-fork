import { useEffect, useState } from "react";
import { useAppDispatch } from "@/store/hooks";
import { hydrateAuth } from "@/features/auth/authSlice";
import { logout } from "@/utils/auth";
import { refreshSessionTokens } from "@/lib/api/authSession";
import { readSession, saveTokens } from "./session";

/**
 * Restores the session from storage on startup. When only a refresh token is
 * left, it is exchanged before the app renders; otherwise the session is shown
 * immediately and the tokens are refreshed in the background.
 *
 * @returns true once the app can render.
 */
export function useAuthBootstrap(): boolean {
  const dispatch = useAppDispatch();
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    void (async () => {
      const { accessToken: at, refreshToken: rt } = readSession();
      if (!at && !rt) {
        setAuthReady(true);
        return;
      }

      const applyHydrate = () => dispatch(hydrateAuth(readSession()));

      if (!at && rt) {
        try {
          const tokens = await refreshSessionTokens(rt);
          saveTokens(tokens.accessToken, tokens.refreshToken);
          applyHydrate();
        } catch {
          logout();
        }
        setAuthReady(true);
        return;
      }

      applyHydrate();

      if (rt) {
        void (async () => {
          try {
            const currentRt = readSession().refreshToken;
            if (!currentRt) return;
            const tokens = await refreshSessionTokens(currentRt);
            saveTokens(tokens.accessToken, tokens.refreshToken);
            applyHydrate();
          } catch {
            // keep existing session; axios 401 flow can still refresh later
          }
        })();
      }

      setAuthReady(true);
    })();
  }, [dispatch]);

  return authReady;
}
