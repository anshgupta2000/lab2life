import { CheckCircle, AlertCircle } from "lucide-react";

export default function StatusMessages({ isSubscribed, error }) {
  if (!isSubscribed && !error) {
    return null;
  }

  return (
    <>
      {isSubscribed && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-3xl p-8 mb-12 text-center shadow-lg">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-green-400 to-emerald-400 rounded-full p-3 mb-4">
            <CheckCircle className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-green-900 mb-3">
            Thank you for downloading!
          </h3>
          <p className="text-green-800 mb-4">
            Your complete smoothie recipe collection is ready! Scroll down to
            explore all 30 recipes.
          </p>
        </div>
      )}

      {error && (
        <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-3xl p-8 mb-12 text-center shadow-lg">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-red-400 to-pink-400 rounded-full p-3 mb-4">
            <AlertCircle className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-red-900 mb-2">
            Download Failed
          </h3>
          <p className="text-red-800">{error}</p>
        </div>
      )}
    </>
  );
}
