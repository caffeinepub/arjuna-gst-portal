import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

const notices = [
  {
    id: "SCN-2024-001",
    date: "2024-01-10",
    type: "Show Cause Notice",
    section: "Section 73",
    dueDate: "2024-02-10",
    amount: 45000,
    status: "Reply Pending",
  },
  {
    id: "SCN-2024-002",
    date: "2024-01-20",
    type: "Demand Notice",
    section: "Section 74",
    dueDate: "2024-02-20",
    amount: 120000,
    status: "Reply Filed",
  },
  {
    id: "SCN-2024-003",
    date: "2023-11-15",
    type: "Scrutiny Notice",
    section: "Section 61",
    dueDate: "2024-01-15",
    amount: 0,
    status: "Closed",
  },
];

export default function SCNReplyPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [reply, setReply] = useState({
    replyText: "",
    groundsOfDefence: "",
    supportingDocs: "",
  });
  const [submitted, setSubmitted] = useState<string[]>([]);

  const selectedNotice = notices.find((n) => n.id === selected);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="Show Cause Notice (SCN) - Reply"
          subtitle="View notices issued and file your reply"
        />

        <div className="grid grid-cols-5 gap-4">
          {/* Notice List */}
          <div className="col-span-2">
            <div className="bg-white border border-gray-200 rounded shadow-sm">
              <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
                Notices Received
              </div>
              {notices.map((n) => (
                <button
                  type="button"
                  key={n.id}
                  onClick={() => {
                    setSelected(n.id);
                    setReply({
                      replyText: "",
                      groundsOfDefence: "",
                      supportingDocs: "",
                    });
                  }}
                  className={`w-full text-left p-3 border-b border-gray-100 hover:bg-blue-50 transition-colors ${
                    selected === n.id
                      ? "bg-blue-50 border-l-4 border-l-gov-navy"
                      : ""
                  }`}
                >
                  <div className="font-medium text-sm text-gov-navy">
                    {n.id}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {n.type} | {n.section}
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-xs text-gray-500">{n.date}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded font-medium ${
                        n.status === "Reply Pending"
                          ? "bg-red-100 text-red-600"
                          : n.status === "Reply Filed"
                            ? "bg-green-100 text-green-600"
                            : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {n.status}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Reply Panel */}
          <div className="col-span-3">
            {!selected ? (
              <div className="bg-white border border-gray-200 rounded shadow-sm p-8 text-center text-gray-400">
                Select a notice from the left to view details and file reply.
              </div>
            ) : (
              selectedNotice && (
                <div className="bg-white border border-gray-200 rounded shadow-sm">
                  <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
                    Notice Details & Reply - {selectedNotice.id}
                  </div>
                  <div className="p-4">
                    {/* Notice Details */}
                    <div className="grid grid-cols-2 gap-3 mb-4 bg-gray-50 p-3 rounded border border-gray-200">
                      <div>
                        <span className="text-xs text-gray-500">
                          Notice ID:
                        </span>{" "}
                        <span className="text-sm font-medium">
                          {selectedNotice.id}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500">Type:</span>{" "}
                        <span className="text-sm font-medium">
                          {selectedNotice.type}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500">Section:</span>{" "}
                        <span className="text-sm font-medium">
                          {selectedNotice.section}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500">
                          Demand Amount:
                        </span>{" "}
                        <span className="text-sm font-bold text-red-600">
                          ₹{selectedNotice.amount.toLocaleString()}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500">
                          Issued Date:
                        </span>{" "}
                        <span className="text-sm">{selectedNotice.date}</span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500">
                          Reply Due By:
                        </span>{" "}
                        <span className="text-sm font-medium text-red-600">
                          {selectedNotice.dueDate}
                        </span>
                      </div>
                    </div>

                    {submitted.includes(selectedNotice.id) ? (
                      <div className="bg-green-50 border border-green-300 rounded p-4 text-center">
                        <div className="text-green-600 text-2xl mb-2">✓</div>
                        <div className="font-semibold text-green-700">
                          Reply Filed Successfully
                        </div>
                        <div className="text-sm text-green-600 mt-1">
                          Acknowledgement: ACK-SCN-{selectedNotice.id}-REPLY
                        </div>
                      </div>
                    ) : selectedNotice.status === "Closed" ? (
                      <div className="bg-gray-50 p-4 rounded text-sm text-gray-500 text-center">
                        This notice is closed. No action required.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div>
                          <label
                            htmlFor="scn-reply-text"
                            className="text-xs font-medium text-gray-700"
                          >
                            Reply/Response *
                          </label>
                          <textarea
                            id="scn-reply-text"
                            rows={4}
                            className="w-full border border-gray-300 rounded px-3 py-2 text-sm mt-1"
                            placeholder="Provide your detailed reply to the notice..."
                            value={reply.replyText}
                            onChange={(e) =>
                              setReply((p) => ({
                                ...p,
                                replyText: e.target.value,
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="scn-defence"
                            className="text-xs font-medium text-gray-700"
                          >
                            Grounds of Defence
                          </label>
                          <textarea
                            id="scn-defence"
                            rows={3}
                            className="w-full border border-gray-300 rounded px-3 py-2 text-sm mt-1"
                            placeholder="State the legal grounds and arguments in your defence..."
                            value={reply.groundsOfDefence}
                            onChange={(e) =>
                              setReply((p) => ({
                                ...p,
                                groundsOfDefence: e.target.value,
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="scn-docs"
                            className="text-xs font-medium text-gray-700"
                          >
                            Supporting Documents
                          </label>
                          <div className="border border-dashed border-gray-300 rounded p-4 text-center mt-1">
                            <input
                              type="file"
                              className="hidden"
                              id="scn-docs"
                              multiple
                            />
                            <label
                              htmlFor="scn-docs"
                              className="cursor-pointer text-sm text-blue-600 hover:underline"
                            >
                              Click to upload documents (PDF, XLSX, JPG)
                            </label>
                            <p className="text-xs text-gray-400 mt-1">
                              Max 5MB per file
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (!reply.replyText) {
                              toast.error("Reply text is mandatory");
                              return;
                            }
                            setSubmitted((p) => [...p, selectedNotice.id]);
                            toast.success(
                              `Reply to ${selectedNotice.id} filed successfully!`,
                            );
                          }}
                          className="bg-gov-navy text-white text-sm px-6 py-2 rounded"
                        >
                          Submit Reply
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
