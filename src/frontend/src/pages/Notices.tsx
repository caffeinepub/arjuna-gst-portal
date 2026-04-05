import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Bell, Calendar, Eye, MessageSquare } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { type Notice, useNoticeStore } from "../stores/noticeStore";

export default function Notices() {
  const { notices, replyToNotice } = useNoticeStore();
  const [selected, setSelected] = useState<Notice | null>(null);
  const [replyText, setReplyText] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? notices : notices.filter((n) => n.status === filter);

  const handleReply = () => {
    if (!selected || !replyText.trim()) {
      toast.error("Please enter a reply");
      return;
    }
    replyToNotice(selected.id, replyText);
    toast.success("Reply submitted successfully");
    setReplyText("");
    setSelected(null);
  };

  const complianceDates = [
    { date: "20-Sep-2024", event: "GSTR-3B for Aug 2024", overdue: false },
    { date: "11-Sep-2024", event: "GSTR-1 for Aug 2024", overdue: false },
    { date: "15-Aug-2024", event: "Notice NOT001 Reply Due", overdue: true },
    { date: "31-Dec-2024", event: "GSTR-9 for FY 2023-24", overdue: false },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Notices & Compliance"
        subtitle="View and respond to GST notices, track compliance deadlines"
        icon={<Bell size={20} />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Filter */}
          <div className="flex gap-2">
            {["All", "Pending", "Replied", "Closed"].map((f) => (
              <button
                type="button"
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 text-xs rounded border transition-colors ${
                  filter === f
                    ? "bg-gov-teal text-white border-gov-teal"
                    : "border-gov-border text-gov-muted hover:bg-gov-light"
                }`}
                data-ocid={`notices.${f.toLowerCase()}.tab`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Notices Table */}
          <SectionCard title={`Notices (${filtered.length})`}>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Notice No.</th>
                  <th>Type</th>
                  <th>Title</th>
                  <th>Issued</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="text-center py-6 text-gov-muted"
                      data-ocid="notices.empty_state"
                    >
                      No notices found
                    </td>
                  </tr>
                ) : (
                  filtered.map((n, idx) => (
                    <tr key={n.id} data-ocid={`notices.item.${idx + 1}`}>
                      <td className="font-mono text-xs text-gov-accent">
                        {n.noticeNumber}
                      </td>
                      <td className="text-xs font-medium">{n.type}</td>
                      <td className="text-xs">{n.title}</td>
                      <td>{n.issuedDate}</td>
                      <td
                        className={
                          n.status === "Pending"
                            ? "text-red-600 font-medium"
                            : ""
                        }
                      >
                        {n.dueDate}
                      </td>
                      <td>
                        <StatusBadge status={n.status} />
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => setSelected(n)}
                          className="flex items-center gap-1 text-xs text-gov-accent hover:underline"
                          data-ocid={`notices.view_button.${idx + 1}`}
                        >
                          <Eye size={12} /> View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </SectionCard>
        </div>

        {/* Compliance Calendar */}
        <div>
          <SectionCard
            title="Compliance Calendar"
            subtitle="Upcoming deadlines"
          >
            <div className="space-y-2">
              {complianceDates.map((d) => (
                <div
                  key={d.event}
                  className={`p-2 rounded border text-xs ${d.overdue ? "bg-red-50 border-red-200" : "bg-green-50 border-green-200"}`}
                >
                  <div className="flex items-center gap-1 font-medium">
                    <Calendar
                      size={11}
                      className={d.overdue ? "text-red-600" : "text-green-600"}
                    />
                    <span
                      className={d.overdue ? "text-red-700" : "text-green-700"}
                    >
                      {d.date}
                    </span>
                    {d.overdue && (
                      <span className="ml-auto text-red-600 font-bold">
                        OVERDUE
                      </span>
                    )}
                  </div>
                  <p className="text-gov-muted mt-1">{d.event}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Notice Detail Modal */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-2xl" data-ocid="notices.dialog">
          <DialogHeader>
            <DialogTitle className="text-gov-navy text-sm">
              Notice: {selected?.noticeNumber} - {selected?.type}
            </DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-xs">
                {[
                  { l: "Notice Number", v: selected.noticeNumber },
                  { l: "Type", v: selected.type },
                  { l: "GSTIN", v: selected.gstin },
                  { l: "Issued Date", v: selected.issuedDate },
                  { l: "Due Date", v: selected.dueDate },
                  { l: "Status", v: selected.status },
                ].map((row) => (
                  <div key={row.l}>
                    <span className="text-gov-muted">{row.l}: </span>
                    <span className="font-medium text-gov-text">{row.v}</span>
                  </div>
                ))}
              </div>
              <div className="bg-gov-light rounded p-3">
                <p className="text-xs font-semibold text-gov-navy mb-2">
                  Notice Details:
                </p>
                <p className="text-xs text-gov-text">{selected.details}</p>
              </div>
              {selected.replies.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gov-navy mb-2">
                    Previous Replies:
                  </p>
                  {selected.replies.map((r) => (
                    <div
                      key={r.date + r.content.slice(0, 10)}
                      className="bg-blue-50 border border-blue-200 rounded p-2 mb-2 text-xs"
                    >
                      <p className="text-blue-600 font-medium">{r.date}</p>
                      <p className="text-gov-text mt-1">{r.content}</p>
                    </div>
                  ))}
                </div>
              )}
              {selected.status !== "Closed" && (
                <div>
                  <p className="text-xs font-semibold text-gov-navy mb-2">
                    <MessageSquare size={12} className="inline mr-1" /> Reply to
                    Notice
                  </p>
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Enter your response..."
                    className="w-full border border-gov-border rounded px-3 py-2 text-xs resize-none"
                    rows={4}
                    data-ocid="notices.reply_textarea"
                  />
                  <div className="flex gap-3 mt-2">
                    <Button
                      onClick={handleReply}
                      className="bg-gov-accent text-white text-xs"
                      data-ocid="notices.submit_reply_button"
                    >
                      Submit Reply
                    </Button>
                    <Button
                      onClick={() => setSelected(null)}
                      variant="outline"
                      className="text-xs"
                      data-ocid="notices.close_button"
                    >
                      Close
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
