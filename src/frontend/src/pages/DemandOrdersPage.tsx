import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";

const mockDemands = [
  {
    id: "DRC001",
    period: "FY 2022-23",
    type: "GSTR-3B Short payment",
    cgst: 45000,
    sgst: 45000,
    igst: 0,
    status: "Pending",
    dueDate: "2024-08-15",
  },
  {
    id: "DRC002",
    period: "Apr-Jun 2023",
    type: "ITC reversal demand",
    cgst: 0,
    sgst: 0,
    igst: 28000,
    status: "Paid",
    dueDate: "2024-03-31",
  },
  {
    id: "DRC003",
    period: "FY 2023-24",
    type: "Annual return reconciliation",
    cgst: 12000,
    sgst: 12000,
    igst: 8000,
    status: "Pending",
    dueDate: "2024-10-31",
  },
];

const mockSCNs = [
  {
    id: "SCN001",
    scnNo: "ZA0724000001",
    issueDate: "2024-07-15",
    dueDate: "2024-08-15",
    type: "ADT-02",
    subject: "Annual return discrepancy",
    status: "Pending",
  },
  {
    id: "SCN002",
    scnNo: "DRC0524000045",
    issueDate: "2024-05-10",
    dueDate: "2024-06-10",
    type: "DRC-01",
    subject: "Short payment - Q3 FY23",
    status: "Replied",
  },
];

const mockRecovery = [
  {
    id: "REC001",
    type: "Attachment",
    description: "Bank account attached for recovery of \u20b990,000",
    date: "2024-08-20",
    amount: 90000,
    status: "Active",
  },
  {
    id: "REC002",
    type: "Payment",
    description: "Voluntary payment via DRC-03",
    date: "2024-03-31",
    amount: 28000,
    status: "Completed",
  },
];

export default function DemandOrdersPage() {
  const [scnReply, setScnReply] = useState({
    scnNo: "",
    replyText: "",
    selectedSCN: "",
  });
  const [drc3Form, setDrc3Form] = useState({
    demandNo: "",
    cgst: "",
    sgst: "",
    igst: "",
    reason: "",
    mode: "Cash Ledger",
  });
  const [showSCNReply, setShowSCNReply] = useState(false);
  const [showDRC3, setShowDRC3] = useState(false);

  const handleSCNReply = () => {
    if (!scnReply.scnNo || !scnReply.replyText) {
      toast.error("Please fill all required fields");
      return;
    }
    toast.success("SCN reply submitted successfully!");
    setScnReply({ scnNo: "", replyText: "", selectedSCN: "" });
    setShowSCNReply(false);
  };

  const handleDRC3 = () => {
    if (
      !drc3Form.demandNo ||
      (!drc3Form.cgst && !drc3Form.sgst && !drc3Form.igst)
    ) {
      toast.error("Please fill demand number and at least one tax amount");
      return;
    }
    const total =
      (Number(drc3Form.cgst) || 0) +
      (Number(drc3Form.sgst) || 0) +
      (Number(drc3Form.igst) || 0);
    toast.success(
      `DRC-03 voluntary payment of \u20b9${total.toLocaleString()} submitted!`,
    );
    setDrc3Form({
      demandNo: "",
      cgst: "",
      sgst: "",
      igst: "",
      reason: "",
      mode: "Cash Ledger",
    });
    setShowDRC3(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <PageTitle
        title="Demand & Recovery"
        subtitle="View and respond to demand orders, show cause notices, and voluntary payments"
        icon={<AlertTriangle size={20} />}
      />

      {/* DRC-01 Demands */}
      <SectionCard
        title="Demand Orders (DRC-01)"
        className="mb-4"
        headerAction={
          <Button
            onClick={() => setShowDRC3(!showDRC3)}
            className="bg-gov-accent text-white text-xs"
            data-ocid="demand.drc3_open_modal_button"
          >
            + DRC-03 Voluntary Payment
          </Button>
        }
      >
        <table className="gov-table">
          <thead>
            <tr>
              <th>Demand ID</th>
              <th>Tax Period</th>
              <th>Type</th>
              <th>CGST (₹)</th>
              <th>SGST (₹)</th>
              <th>IGST (₹)</th>
              <th>Total (₹)</th>
              <th>Status</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            {mockDemands.map((d, idx) => (
              <tr key={d.id} data-ocid={`demand.item.${idx + 1}`}>
                <td className="font-mono text-xs text-gov-accent">{d.id}</td>
                <td>{d.period}</td>
                <td className="text-xs">{d.type}</td>
                <td>₹{d.cgst.toLocaleString()}</td>
                <td>₹{d.sgst.toLocaleString()}</td>
                <td>₹{d.igst.toLocaleString()}</td>
                <td className="font-semibold">
                  ₹{(d.cgst + d.sgst + d.igst).toLocaleString()}
                </td>
                <td>
                  <StatusBadge status={d.status} />
                </td>
                <td
                  className={
                    d.status === "Pending" ? "text-red-600 font-medium" : ""
                  }
                >
                  {d.dueDate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>

      {/* DRC-03 Form */}
      {showDRC3 && (
        <SectionCard
          title="DRC-03: Voluntary Tax Payment"
          className="mb-4"
          data-ocid="demand.drc3_dialog"
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="dmnd-ml-1-demand-case-no"
              >
                Demand / Case No. <span className="text-red-500">*</span>
              </label>
              <input
                id="dmnd-ml-1-demand-case-no"
                value={drc3Form.demandNo}
                onChange={(e) =>
                  setDrc3Form({ ...drc3Form, demandNo: e.target.value })
                }
                placeholder="DRC001"
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="demand.demand_no_input"
              />
            </div>
            <div>
              <label
                htmlFor="demand-1-payment-mode"
                className="text-xs font-semibold text-gov-text block mb-1"
              >
                Payment Mode
              </label>
              <select
                id="demand-1-payment-mode"
                value={drc3Form.mode}
                onChange={(e) =>
                  setDrc3Form({ ...drc3Form, mode: e.target.value })
                }
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="demand.payment_mode_select"
              >
                <option>Electronic Cash Ledger</option>
                <option>Electronic Credit Ledger</option>
              </select>
            </div>
            {[
              ["cgst", "CGST (₹)"],
              ["sgst", "SGST (₹)"],
              ["igst", "IGST (₹)"],
            ].map(([key, label]) => (
              <div key={key}>
                <label
                  htmlFor="demand-2-label"
                  className="text-xs font-semibold text-gov-text block mb-1"
                >
                  {label}
                </label>
                <input
                  id="demand-2-label"
                  type="number"
                  value={drc3Form[key as keyof typeof drc3Form] as string}
                  onChange={(e) =>
                    setDrc3Form({ ...drc3Form, [key]: e.target.value })
                  }
                  placeholder="0"
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid={`demand.${key}_input`}
                />
              </div>
            ))}
            <div className="col-span-2">
              <label
                htmlFor="demand-3-reason-for-payment"
                className="text-xs font-semibold text-gov-text block mb-1"
              >
                Reason for Payment
              </label>
              <textarea
                id="demand-3-reason-for-payment"
                value={drc3Form.reason}
                onChange={(e) =>
                  setDrc3Form({ ...drc3Form, reason: e.target.value })
                }
                placeholder="State reason for voluntary payment..."
                rows={2}
                className="w-full border border-gov-border rounded px-3 py-2 text-sm resize-none"
                data-ocid="demand.reason_textarea"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button
              onClick={handleDRC3}
              className="bg-gov-teal text-white text-sm"
              data-ocid="demand.drc3_submit_button"
            >
              Submit DRC-03
            </Button>
            <Button
              onClick={() => setShowDRC3(false)}
              variant="outline"
              className="text-sm"
              data-ocid="demand.drc3_cancel_button"
            >
              Cancel
            </Button>
          </div>
        </SectionCard>
      )}

      {/* SCN Section */}
      <SectionCard
        title="Show Cause Notices (SCN)"
        className="mb-4"
        headerAction={
          <Button
            onClick={() => setShowSCNReply(!showSCNReply)}
            className="bg-gov-accent text-white text-xs"
            data-ocid="demand.scn_reply_open_modal_button"
          >
            + Reply to SCN
          </Button>
        }
      >
        <table className="gov-table">
          <thead>
            <tr>
              <th>SCN No.</th>
              <th>Issue Date</th>
              <th>Due Date</th>
              <th>Type</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {mockSCNs.map((s, idx) => (
              <tr key={s.id} data-ocid={`demand.scn.item.${idx + 1}`}>
                <td className="font-mono text-xs text-gov-accent">{s.scnNo}</td>
                <td>{s.issueDate}</td>
                <td
                  className={
                    s.status === "Pending" ? "text-red-600 font-medium" : ""
                  }
                >
                  {s.dueDate}
                </td>
                <td>
                  <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">
                    {s.type}
                  </span>
                </td>
                <td className="text-xs">{s.subject}</td>
                <td>
                  <StatusBadge status={s.status} />
                </td>
                <td>
                  {s.status === "Pending" && (
                    <button
                      type="button"
                      onClick={() => {
                        setScnReply({
                          ...scnReply,
                          scnNo: s.scnNo,
                          selectedSCN: s.id,
                        });
                        setShowSCNReply(true);
                      }}
                      className="text-xs text-gov-accent hover:underline"
                      data-ocid={`demand.scn_reply_button.${idx + 1}`}
                    >
                      Reply
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>

      {/* SCN Reply Form */}
      {showSCNReply && (
        <SectionCard title="Reply to Show Cause Notice" className="mb-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="dmnd-ml-2-scn-number"
              >
                SCN Number <span className="text-red-500">*</span>
              </label>
              <input
                id="dmnd-ml-2-scn-number"
                value={scnReply.scnNo}
                onChange={(e) =>
                  setScnReply({ ...scnReply, scnNo: e.target.value })
                }
                placeholder="SCN No."
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="demand.scn_no_input"
              />
            </div>
          </div>
          <div className="mt-3">
            <label
              className="text-xs font-semibold text-gov-text block mb-1"
              htmlFor="dmnd-ml-3-grounds-of-reply"
            >
              Grounds of Reply <span className="text-red-500">*</span>
            </label>
            <textarea
              id="dmnd-ml-3-grounds-of-reply"
              value={scnReply.replyText}
              onChange={(e) =>
                setScnReply({ ...scnReply, replyText: e.target.value })
              }
              placeholder="State your grounds of reply in detail..."
              rows={5}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm resize-none"
              data-ocid="demand.scn_reply_textarea"
            />
          </div>
          <div className="flex gap-3 mt-4">
            <Button
              onClick={handleSCNReply}
              className="bg-gov-teal text-white text-sm"
              data-ocid="demand.scn_submit_button"
            >
              Submit Reply
            </Button>
            <Button
              onClick={() => setShowSCNReply(false)}
              variant="outline"
              className="text-sm"
              data-ocid="demand.scn_cancel_button"
            >
              Cancel
            </Button>
          </div>
        </SectionCard>
      )}

      {/* Recovery History */}
      <SectionCard title="Recovery Proceedings History">
        <table className="gov-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Description</th>
              <th>Date</th>
              <th>Amount (₹)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {mockRecovery.map((r, idx) => (
              <tr key={r.id} data-ocid={`demand.recovery.item.${idx + 1}`}>
                <td>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded font-medium ${r.type === "Attachment" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}
                  >
                    {r.type}
                  </span>
                </td>
                <td className="text-xs">{r.description}</td>
                <td>{r.date}</td>
                <td className="font-semibold">₹{r.amount.toLocaleString()}</td>
                <td>
                  <StatusBadge status={r.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}
