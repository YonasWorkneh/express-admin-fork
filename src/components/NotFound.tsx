import { useNavigate } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="max-w-md text-center space-y-4">
        <p className="text-6xl font-bold text-brand">404</p>
        <h1 className="text-2xl font-semibold text-gray-900">Page not found</h1>
        <p className="text-gray-600">
          The page you are looking for does not exist or has been moved.
        </p>
        <Button
          className="bg-brand hover:bg-brand-hover cursor-pointer"
          onClick={() => navigate("/dashboard")}
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Button>
      </div>
    </div>
  );
}
