import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";

const mockHearings = [
  {
    id: "H001",
    caseId: "ZA0724000001",
    date: "2024-09-20",
    time: "11:00 AM",
    officer: "SGST Officer - Ward 7, Delhi",
    mode: "Virtual",
    status: "Scheduled",
    joinLink: "https://meet.example.com/gst-hearing",
  },
  {
    id: "H002",
    caseId: "DRC0524000045",
    date: "2024-06-15",
    time: "03:00 PM",
    officer: "Additional Commissioner, Delhi",
    mode: "Physical",
    status: "Attended",
    joinLink: "",
  },
  {
    id: "H003",
    caseId: "REG0324000087",
    date: "2024-04-10",
    time: "10:30 AM",
    officer: "Registration Officer, Delhi",
    mode: "Virtual",
    status: "Adjourned",
    joinLink: "",
  },
];

export default function PersonalHearingPage() {
  const [form, setForm] = useState({
    caseId: "",
    date1: "",
    date2: "",
    date3: "",
    timeSlot: "10:00 AM - 11:00 AM",
    mode: "Virtual",
    repName: "",
    repAuth: "",
    remarks: "",
  });

  const handleSubmit = () => {
    if (!form.caseId || !form.date1) {
      toast.error("Please provide Case ID and at least one preferred date");
      return;
    }
    toast.success(
      `Personal hearing request submitted for Case: ${form.caseId}. You will be notified of the confirmed date.`,
    );
    setForm({
      caseId: "",
      date1: "",
      date2: "",
      date3: "",
      timeSlot: "10:00 AM - 11:00 AM",
      mode: "Virtual",
      repName: "",
      repAuth: "",
      remarks: "",
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="Personal Hearing"
        subtitle="Request and manage personal hearings with GST officers"
        icon={<Calendar size={20} />}
      />

      <SectionCard title="Request Personal Hearing" className="mb-4">
        <div className="bg-blue-50 border border-blue-200 rounded p-3 text-xs text-blue-700 mb-4">
          <strong>Note:</strong> Personal hearing request must be filed within
          the time period given in the notice/order. Please provide 3 preferred
          dates. The officer will confirm one of the dates.
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              className="text-xs font-semibold text-gov-text block mb-1"
              htmlFor="phrg-ml-1-case-id-notice-num"
            >
              Case ID / Notice Number <span className="text-red-500">*</span>
            </label>
            <input
              id="phrg-ml-1-case-id-notice-num"
              value={form.caseId}
              onChange={(e) => setForm({ ...form, caseId: e.target.value })}
              placeholder="e.g., ZA0724000001"
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="hearing.case_id_input"
            />
          </div>
          <div>
            <label
              className="text-xs font-semibold text-gov-text block mb-1"
              htmlFor="phrg-ml-2-mode-of-hearing"
            >
              Mode of Hearing <span className="text-red-500">*</span>
            </label>
            <select
              id="phrg-ml-2-mode-of-hearing"
              value={form.mode}
              onChange={(e) => setForm({ ...form, mode: e.target.value })}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="hearing.mode_select"
            >
              <option>Physical</option>
              <option>Virtual (Video Conferencing)</option>
              <option>Virtual</option>
            </select>
          </div>
          <div>
            <label
              className="text-xs font-semibold text-gov-text block mb-1"
              htmlFor="phrg-ml-3-preferred-date-1"
            >
              Preferred Date 1 <span className="text-red-500">*</span>
            </label>
            <input
              id="phrg-ml-3-preferred-date-1"
              type="date"
              value={form.date1}
              onChange={(e) => setForm({ ...form, date1: e.target.value })}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="hearing.date1_input"
            />
          </div>
          <div>
            <label
              htmlFor="person-1-preferred-date-2"
              className="text-xs font-semibold text-gov-text block mb-1"
            >
              Preferred Date 2
            </label>
            <input
              id="person-1-preferred-date-2"
              type="date"
              value={form.date2}
              onChange={(e) => setForm({ ...form, date2: e.target.value })}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="hearing.date2_input"
            />
          </div>
          <div>
            <label
              htmlFor="person-2-preferred-date-3"
              className="text-xs font-semibold text-gov-text block mb-1"
            >
              Preferred Date 3
            </label>
            <input
              id="person-2-preferred-date-3"
              type="date"
              value={form.date3}
              onChange={(e) => setForm({ ...form, date3: e.target.value })}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="hearing.date3_input"
            />
          </div>
          <div>
            <label
              htmlFor="person-3-preferred-time-slot"
              className="text-xs font-semibold text-gov-text block mb-1"
            >
              Preferred Time Slot
            </label>
            <select
              id="person-3-preferred-time-slot"
              value={form.timeSlot}
              onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="hearing.time_slot_select"
            >
              {[
                "10:00 AM - 11:00 AM",
                "11:00 AM - 12:00 PM",
                "02:00 PM - 03:00 PM",
                "03:00 PM - 04:00 PM",
              ].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="person-4-authorized-represent"
              className="text-xs font-semibold text-gov-text block mb-1"
            >
              Authorized Representative Name
            </label>
            <input
              id="person-4-authorized-represent"
              value={form.repName}
              onChange={(e) => setForm({ ...form, repName: e.target.value })}
              placeholder="CA / Advocate / Self"
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="hearing.rep_name_input"
            />
          </div>
          <div>
            <label
              htmlFor="person-5-authorization-docume"
              className="text-xs font-semibold text-gov-text block mb-1"
            >
              Authorization Document No.
            </label>
            <input
              id="person-5-authorization-docume"
              value={form.repAuth}
              onChange={(e) => setForm({ ...form, repAuth: e.target.value })}
              placeholder="GST PCT-5 / Vakalatnama No."
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="hearing.rep_auth_input"
            />
          </div>
          <div className="col-span-2">
            <label
              htmlFor="person-6-additional-remarks"
              className="text-xs font-semibold text-gov-text block mb-1"
            >
              Additional Remarks
            </label>
            <textarea
              id="person-6-additional-remarks"
              value={form.remarks}
              onChange={(e) => setForm({ ...form, remarks: e.target.value })}
              placeholder="Any additional information..."
              rows={2}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm resize-none"
              data-ocid="hearing.remarks_textarea"
            />
          </div>
        </div>
        <Button
          onClick={handleSubmit}
          className="mt-4 bg-gov-teal text-white text-sm"
          data-ocid="hearing.submit_button"
        >
          Submit Hearing Request
        </Button>
      </SectionCard>

      <SectionCard title="Scheduled Hearings">
        <table className="gov-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Case ID</th>
              <th>Officer</th>
              <th>Mode</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {mockHearings.map((h, idx) => (
              <tr key={h.id} data-ocid={`hearing.item.${idx + 1}`}>
                <td>{h.date}</td>
                <td>{h.time}</td>
                <td className="font-mono text-xs text-gov-accent">
                  {h.caseId}
                </td>
                <td className="text-xs">{h.officer}</td>
                <td>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded font-medium ${
                      h.mode === "Virtual" ||
                      h.mode === "Virtual (Video Conferencing)"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {h.mode}
                  </span>
                </td>
                <td>
                  <StatusBadge status={h.status} />
                </td>
                <td>
                  {h.mode.includes("Virtual") &&
                    h.status === "Scheduled" &&
                    h.joinLink && (
                      <a
                        href={h.joinLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-gov-accent hover:underline flex items-center gap-1"
                        data-ocid={`hearing.join_link.${idx + 1}`}
                      >
                        Join Meeting
                      </a>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}
