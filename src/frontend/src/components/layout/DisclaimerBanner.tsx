import { AlertTriangle, X } from "lucide-react";
import { useState } from "react";

export default function DisclaimerBanner() {
  const [dismissed, setDismissed] = useState(false);

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem("gst-banner-dismissed", "true");
  };

  if (
    dismissed ||
    (typeof window !== "undefined" &&
      localStorage.getItem("gst-banner-dismissed"))
  )
    return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-2.5 text-sm"
      style={{ backgroundColor: "#F4C542", color: "#1F2A37" }}
      role="alert"
      aria-label="Disclaimer banner"
    >
      <AlertTriangle size={18} className="flex-shrink-0 text-orange-700" />
      <p className="flex-1 font-medium">
        <strong>⚠ DISCLAIMER:</strong> This portal is for learning purposes
        only. It is <strong>not affiliated</strong> with the Government of India
        or the real GST portal. Intended for{" "}
        <strong>GST students and Chartered Accountants</strong> only.
      </p>
      <button
        type="button"
        onClick={handleDismiss}
        className="flex-shrink-0 p-1 rounded hover:bg-black/10 transition-colors"
        aria-label="Dismiss disclaimer"
      >
        <X size={16} />
      </button>
    </div>
  );
}
