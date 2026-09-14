import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import SidebarLayout from "./Layout/Layout";
import ProtectedRoutes from "./components/ProtectedRoutes";
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./components/NotFound";
import { SocketProvider } from "./lib/socket/SocketContext";
import { Spinner } from "./utils/spinner";
import { queryClient } from "./app/queryClient";
import { appRoutes } from "./app/routes";
import { useAuthBootstrap } from "./features/auth/useAuthBootstrap";

const LoginPage = lazy(() => import("./pages/LoginPage"));

const FullScreenSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <Spinner className="h-10 w-10" />
  </div>
);

const App = () => {
  const authReady = useAuthBootstrap();

  if (!authReady) return <FullScreenSpinner />;

  return (
    <ErrorBoundary fullScreen>
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <SocketProvider>
            <Suspense fallback={<FullScreenSpinner />}>
              <Routes>
                <Route path="/" element={<ProtectedRoutes />}>
                  <Route index element={<LoginPage />} />
                  <Route element={<SidebarLayout />}>
                    {appRoutes.map(({ path, permission, Component }) => (
                      <Route
                        key={path}
                        path={path}
                        element={
                          permission ? (
                            <ProtectedRoute requiredPermission={permission}>
                              <Component />
                            </ProtectedRoute>
                          ) : (
                            <Component />
                          )
                        }
                      />
                    ))}
                    <Route path="*" element={<NotFound />} />
                  </Route>
                </Route>
              </Routes>
            </Suspense>
            <Toaster position="top-center" reverseOrder={false} />
          </SocketProvider>
        </QueryClientProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
