import PageTitle from "@/components/common/PageTitle";
import { AlertCircle, CheckCircle, Clock, Phone, Search } from "lucide-react";
import { useState } from "react";

const mockGrievances = [
  {
    ticket: "GST-GRV-2024-00123",
    category: "Returns",
    sub: "GSTR-3B filing error",
    date: "01-Aug-2024",
    status: "Resolved",
    lastUpdated: "10-Aug-2024",
  },
  {
    ticket: "GST-GRV-2024-00456",
    category: "Registration",
    sub: "Amendment not processed",
    date: "15-Aug-2024",
    status: "In Progress",
    lastUpdated: "20-Aug-2024",
  },
  {
    ticket: "GST-GRV-2024-00789",
    category: "Refund",
    sub: "Refund status not updated",
    date: "20-Aug-2024",
    status: "Pending",
    lastUpdated: "20-Aug-2024",
  },
  {
    ticket: "GST-GRV-2024-01001",
    category: "Technical",
    sub: "Portal login issue",
    date: "25-Aug-2024",
    status: "Closed",
    lastUpdated: "27-Aug-2024",
  },
];

const statusColor: Record<string, string> = {
  Resolved: "bg-green-100 text-green-700",
  "In Progress": "bg-blue-100 text-blue-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Closed: "bg-gray-100 text-gray-500",
};

export default function GrievancePage() {
  const [activeTab, setActiveTab] = useState<"lodge" | "track" | "history">(
    "lodge",
  );
  const [trackId, setTrackId] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Grievance Redressal"
        subtitle="Lodge, track and escalate your grievances related to GST"
      />

      {/* Helpdesk Banner */}
      <div className="flex items-center gap-3 mb-4 p-4 bg-gov-navy rounded-sm text-white">
        <Phone size={24} className="text-gov-gold flex-shrink-0" />
        <div>
          <div className="font-bold text-base">
            GST Helpdesk:{" "}
            <span className="text-gov-gold text-lg">1800-103-4786</span>
          </div>
          <div className="text-xs text-gray-300">
            Toll Free | Available Monday to Saturday, 9:00 AM - 6:00 PM IST
          </div>
        </div>
        <div className="ml-auto text-right">
          <div className="text-xs text-gray-300">Also log your issue at</div>
          <button type="button" className="text-gov-gold text-sm underline">
            selfservice.gstsystem.in
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 mb-4 border border-gov-border rounded-sm overflow-hidden">
        {(["lodge", "track", "history"] as const).map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => setActiveTab(t)}
            className={`flex-1 py-2.5 text-sm font-medium capitalize ${
              activeTab === t
                ? "bg-gov-accent text-white"
                : "bg-white text-gov-navy hover:bg-gov-light"
            }`}
          >
            {t === "lodge"
              ? "Lodge Grievance"
              : t === "track"
                ? "Track Grievance"
                : "My Grievances"}
          </button>
        ))}
      </div>

      {activeTab === "lodge" && (
        <div className="bg-white border border-gov-border shadow-xs rounded-sm">
          <div
            className="px-4 py-3 border-b border-gov-border"
            style={{ backgroundColor: "#0B6FA6" }}
          >
            <h2 className="text-white font-semibold text-sm">
              Lodge New Grievance
            </h2>
          </div>
          {submitted ? (
            <div className="p-8 text-center">
              <CheckCircle size={48} className="mx-auto mb-3 text-green-500" />
              <h3 className="text-lg font-bold text-gov-navy mb-2">
                Grievance Submitted Successfully!
              </h3>
              <p className="text-sm text-gov-muted mb-1">
                Your Ticket Number:{" "}
                <strong className="text-gov-accent">
                  GST-GRV-2024-0{Math.floor(1000 + Math.random() * 9000)}
                </strong>
              </p>
              <p className="text-xs text-gov-muted">
                You will receive updates on your registered email/mobile.
                Expected resolution: 7 working days.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 border border-gov-border px-4 py-2 rounded text-sm hover:bg-gov-light"
              >
                Lodge Another
              </button>
            </div>
          ) : (
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="field-21"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  Your GSTIN
                </label>
                <input
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  placeholder="Enter your GSTIN"
                />
              </div>
              <div>
                <label
                  htmlFor="field-22"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                >
                  <option value="">-- Select Category --</option>
                  <option>Registration</option>
                  <option>Returns</option>
                  <option>Payment / Challan</option>
                  <option>Refund</option>
                  <option>ITC</option>
                  <option>e-Way Bill</option>
                  <option>Technical Issue</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="field-23"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  Sub-Category <span className="text-red-500">*</span>
                </label>
                <select className="w-full border border-gov-border rounded px-3 py-2 text-sm">
                  <option value="">-- Select Sub-Category --</option>
                  <option>Unable to login</option>
                  <option>OTP not received</option>
                  <option>Return filing error</option>
                  <option>Payment not reflected</option>
                  <option>Refund not credited</option>
                  <option>ARN status not updated</option>
                  <option>Amendment not processed</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="field-24"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  Reference No. (ARN/CRN/etc.)
                </label>
                <input
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  placeholder="Optional - enter related reference number"
                />
              </div>
              <div className="md:col-span-2">
                <label
                  htmlFor="field-25"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  Grievance Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  placeholder="Describe your issue in detail (minimum 100 characters)..."
                />
                <div className="text-xs text-gov-muted mt-1">
                  {description.length}/2000 characters
                </div>
              </div>
              <div>
                <label
                  htmlFor="field-26"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  Upload Supporting Document
                </label>
                <input
                  type="file"
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  accept=".pdf,.jpg,.png"
                />
                <div className="text-xs text-gov-muted mt-1">
                  Supported: PDF, JPG, PNG (max 2MB)
                </div>
              </div>
              <div>
                <label
                  htmlFor="field-27"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  Preferred Contact
                </label>
                <select className="w-full border border-gov-border rounded px-3 py-2 text-sm">
                  <option>Email</option>
                  <option>Mobile SMS</option>
                  <option>Both</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label
                  htmlFor="field-28"
                  className="flex items-center gap-2 text-sm cursor-pointer"
                >
                  <input type="checkbox" className="rounded" />
                  <span>
                    I confirm that the details provided are correct and I agree
                    to the terms of grievance redressal.
                  </span>
                </label>
              </div>
              <div className="md:col-span-2">
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  className="bg-gov-accent text-white px-8 py-2 rounded text-sm hover:bg-blue-700"
                >
                  Submit Grievance
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "track" && (
        <div className="bg-white border border-gov-border shadow-xs rounded-sm">
          <div
            className="px-4 py-3 border-b border-gov-border"
            style={{ backgroundColor: "#0B6FA6" }}
          >
            <h2 className="text-white font-semibold text-sm">
              Track Grievance by Ticket ID
            </h2>
          </div>
          <div className="p-4">
            <div className="flex gap-2 max-w-md mb-6">
              <input
                value={trackId}
                onChange={(e) => setTrackId(e.target.value)}
                className="flex-1 border border-gov-border rounded px-3 py-2 text-sm"
                placeholder="Enter Ticket ID (e.g. GST-GRV-2024-00123)"
              />
              <button
                type="button"
                className="flex items-center gap-2 bg-gov-accent text-white px-4 py-2 rounded text-sm"
              >
                <Search size={14} /> Track
              </button>
            </div>
            {trackId && (
              <div className="border border-gov-border rounded-sm p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="font-bold text-gov-navy">
                      Ticket: {trackId}
                    </div>
                    <div className="text-xs text-gov-muted">
                      Lodged on: 15-Aug-2024
                    </div>
                  </div>
                  <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-medium">
                    In Progress
                  </span>
                </div>
                <div className="space-y-3">
                  {[
                    {
                      date: "15-Aug-2024",
                      event: "Grievance lodged",
                      status: "done",
                    },
                    {
                      date: "16-Aug-2024",
                      event: "Assigned to technical team",
                      status: "done",
                    },
                    {
                      date: "18-Aug-2024",
                      event: "Under review",
                      status: "done",
                    },
                    {
                      date: "22-Aug-2024",
                      event: "Resolution in progress",
                      status: "active",
                    },
                    {
                      date: "--",
                      event: "Resolution communicated",
                      status: "pending",
                    },
                  ].map((s) => (
                    <div key={s.event} className="flex gap-3 items-start">
                      <div
                        className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${
                          s.status === "done"
                            ? "bg-green-500"
                            : s.status === "active"
                              ? "bg-blue-500"
                              : "bg-gray-300"
                        }`}
                      />
                      <div>
                        <div className="text-sm font-medium text-gov-navy">
                          {s.event}
                        </div>
                        <div className="text-xs text-gov-muted">{s.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-gov-border">
                  <button
                    type="button"
                    className="text-xs text-red-600 hover:underline flex items-center gap-1"
                  >
                    <AlertCircle size={12} /> Escalate (if unresolved for 30+
                    days)
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "history" && (
        <div className="bg-white border border-gov-border shadow-xs rounded-sm">
          <div
            className="px-4 py-3 border-b border-gov-border"
            style={{ backgroundColor: "#0B6FA6" }}
          >
            <h2 className="text-white font-semibold text-sm">My Grievances</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Date Lodged</th>
                  <th>Status</th>
                  <th>Last Updated</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {mockGrievances.map((g) => (
                  <tr key={g.ticket}>
                    <td className="text-gov-accent font-mono text-xs">
                      {g.ticket}
                    </td>
                    <td>{g.category}</td>
                    <td className="text-xs">{g.sub}</td>
                    <td>{g.date}</td>
                    <td>
                      <span
                        className={`px-1.5 py-0.5 rounded text-xs font-medium ${statusColor[g.status]}`}
                      >
                        {g.status}
                      </span>
                    </td>
                    <td>{g.lastUpdated}</td>
                    <td>
                      <button
                        type="button"
                        className="text-gov-accent text-xs hover:underline"
                      >
                        View
                      </button>
                      {g.status === "Pending" && (
                        <button
                          type="button"
                          className="ml-2 text-orange-600 text-xs hover:underline"
                        >
                          Escalate
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CPGRAMS Note */}
      <div className="mt-4 p-3 bg-gray-50 border border-gov-border rounded-sm flex items-start gap-2">
        <Clock size={14} className="text-gov-muted flex-shrink-0 mt-0.5" />
        <p className="text-xs text-gov-muted">
          For escalation to higher authorities, you may also submit via{" "}
          <strong>CPGRAMS</strong> (Centralised Public Grievance Redress and
          Monitoring System) at pgportal.gov.in. Expected resolution time: 30
          working days.
        </p>
      </div>
    </div>
  );
}
