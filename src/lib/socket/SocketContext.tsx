import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Socket } from "socket.io-client";
import { useQueryClient } from "@tanstack/react-query";
import { useAppSelector } from "@/store/hooks";
import type { Notification } from "@/types/types";
import { disconnectSocket, initializeSocket, updateSocketToken } from "./socket";
import { queryKeys } from "@/lib/queryKeys";

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

/**
 * Owns the socket connection. It follows the access token in the auth store:
 * connects after login or session restore, keeps the token current across
 * refreshes, and disconnects on logout.
 */
export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const queryClient = useQueryClient();
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const hasToken = Boolean(accessToken);
  const tokenRef = useRef(accessToken);
  tokenRef.current = accessToken;

  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const token = tokenRef.current;
    if (!hasToken || !token) return;

    const instance = initializeSocket(token);
    setSocket(instance);

    instance.on("connect", () => setIsConnected(true));
    instance.on("disconnect", () => setIsConnected(false));
    instance.on("notification.driver", (notification: Notification) => {
      queryClient.setQueryData<Notification[]>(
        queryKeys.realtimeNotifications,
        (prev = []) => [notification, ...prev],
      );
    });

    return () => {
      disconnectSocket();
      setSocket(null);
      setIsConnected(false);
    };
  }, [hasToken, queryClient]);

  useEffect(() => {
    if (accessToken) updateSocketToken(accessToken);
  }, [accessToken]);

  const value = useMemo(() => ({ socket, isConnected }), [socket, isConnected]);

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components -- context hook lives with its provider
export const useSocket = (): SocketContextType => {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error("useSocket must be used within a SocketProvider");
  }
  return context;
};
