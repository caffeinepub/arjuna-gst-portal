interface StatusBadgeProps {
  status: string;
  size?: "sm" | "md";
}

const statusMap: Record<string, string> = {
  Active: "bg-green-100 text-green-800 border-green-200",
  Filed: "bg-green-100 text-green-800 border-green-200",
  Verified: "bg-green-100 text-green-800 border-green-200",
  Eligible: "bg-green-100 text-green-800 border-green-200",
  Delivered: "bg-green-100 text-green-800 border-green-200",
  Closed: "bg-green-100 text-green-800 border-green-200",
  Paid: "bg-green-100 text-green-800 border-green-200",
  Draft: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Pending: "bg-orange-100 text-orange-800 border-orange-200",
  "Pending Verification": "bg-yellow-100 text-yellow-800 border-yellow-200",
  Submitted: "bg-blue-100 text-blue-800 border-blue-200",
  Processing: "bg-blue-100 text-blue-800 border-blue-200",
  Ineligible: "bg-red-100 text-red-800 border-red-200",
  Cancelled: "bg-red-100 text-red-800 border-red-200",
  Suspended: "bg-red-100 text-red-800 border-red-200",
  Overdue: "bg-red-100 text-red-800 border-red-200",
  Replied: "bg-purple-100 text-purple-800 border-purple-200",
  Archived: "bg-gray-100 text-gray-700 border-gray-200",
};

export default function StatusBadge({ status, size = "sm" }: StatusBadgeProps) {
  const classes =
    statusMap[status] || "bg-gray-100 text-gray-700 border-gray-200";
  const padding = size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm";

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium ${classes} ${padding}`}
    >
      {status}
    </span>
  );
}
