import { Info } from "lucide-react";
import { USE_MOCK_API } from "../config/api.config";

export const MockModeBanner = () => {
  if (!USE_MOCK_API) return null;

  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
      <div className="flex items-center">
        <Info className="w-5 h-5 text-yellow-700 mr-3 shrink-0" />
        <div>
          <p className="text-sm text-yellow-700">
            <strong>Mock Mode Active:</strong> Using sample data for testing.
            Login with{" "}
            <code className="bg-yellow-100 px-2 py-0.5 rounded">
              student@example.com
            </code>{" "}
            /{" "}
            <code className="bg-yellow-100 px-2 py-0.5 rounded">password</code>
          </p>
        </div>
      </div>
    </div>
  );
};
