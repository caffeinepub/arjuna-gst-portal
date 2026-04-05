import { Clock, Filter } from "lucide-react";
import { useState } from "react";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import { useAuditStore } from "../stores/auditStore";

const actionColors: Record<string, string> = {
  LOGIN: "bg-blue-100 text-blue-700",
  LOGOUT: "bg-gray-100 text-gray-700",
  CREATE: "bg-green-100 text-green-700",
  SUBMIT: "bg-teal-100 text-teal-700",
  PAYMENT: "bg-purple-100 text-purple-700",
  GENERATE: "bg-yellow-100 text-yellow-700",
  VIEW: "bg-gray-50 text-gray-600",
  ASSIGN_ROLE: "bg-orange-100 text-orange-700",
  DELETE: "bg-red-100 text-red-700",
};

export default function AuditTrail() {
  const { logs } = useAuditStore();
  const [filterAction, setFilterAction] = useState("All");
  const [filterDate, setFilterDate] = useState("");

  const filtered = logs.filter((log) => {
    const matchAction = filterAction === "All" || log.action === filterAction;
    const matchDate = !filterDate || log.timestamp.startsWith(filterDate);
    return matchAction && matchDate;
  });

  const uniqueActions = [
    "All",
    ...Array.from(new Set(logs.map((l) => l.action))),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Audit Trail"
        subtitle="Complete log of all user actions and system events"
        icon={<Clock size={20} />}
      />

      <SectionCard
        title={`Audit Logs (${filtered.length})`}
        headerAction={
          <div className="flex gap-2 items-center">
            <Filter size={14} className="text-gov-muted" />
            <select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
              className="text-xs border border-gov-border rounded px-2 py-1"
              data-ocid="audit.action_filter_select"
            >
              {uniqueActions.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="text-xs border border-gov-border rounded px-2 py-1"
            />
          </div>
        }
      >
        <table className="gov-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>User</th>
              <th>Action</th>
              <th>Entity</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-6 text-gov-muted"
                  data-ocid="audit.empty_state"
                >
                  No logs found for selected filters
                </td>
              </tr>
            ) : (
              filtered.map((log, idx) => (
                <tr key={log.id} data-ocid={`audit.item.${idx + 1}`}>
                  <td className="font-mono text-xs whitespace-nowrap">
                    {log.timestamp.replace("T", " ")}
                  </td>
                  <td className="text-xs font-medium">{log.user}</td>
                  <td>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded font-medium ${actionColors[log.action] || "bg-gray-100 text-gray-700"}`}
                    >
                      {log.action}
                    </span>
                  </td>
                  <td className="text-xs">{log.entity}</td>
                  <td className="text-xs text-gov-muted max-w-xs truncate">
                    {log.details}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}
