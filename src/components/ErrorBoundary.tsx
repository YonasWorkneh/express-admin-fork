import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  children: ReactNode;
  /** When this value changes (e.g. the route), a shown error is cleared. */
  resetKey?: unknown;
  /** Fill the viewport (top level) instead of the content area. */
  fullScreen?: boolean;
}

interface State {
  error: Error | null;
}

/** Chunk failures happen when a new deploy replaced the files this tab expects. */
const isChunkLoadError = (error: Error) =>
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(
    error.message,
  );

/**
 * Catches render errors so one broken page does not blank the whole app.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidUpdate(prevProps: Props) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Single place to forward errors to a monitoring service later.
    console.error("Unhandled UI error:", error, info.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const outdated = isChunkLoadError(error);

    return (
      <div
        role="alert"
        className={`flex items-center justify-center p-6 ${
          this.props.fullScreen ? "min-h-screen" : "min-h-[60vh]"
        }`}
      >
        <div className="max-w-md text-center space-y-4">
          <AlertTriangle className="mx-auto h-12 w-12 text-brand" />
          <h1 className="text-2xl font-semibold text-gray-900">
            {outdated ? "A new version is available" : "Something went wrong"}
          </h1>
          <p className="text-gray-600">
            {outdated
              ? "Reload the page to get the latest version of the app."
              : "This page hit an unexpected error. Reloading usually fixes it. If it keeps happening, contact support."}
          </p>
          <Button
            className="bg-brand hover:bg-brand-hover cursor-pointer"
            onClick={() => window.location.reload()}
          >
            <RotateCcw className="h-4 w-4" />
            Reload page
          </Button>
        </div>
      </div>
    );
  }
}
