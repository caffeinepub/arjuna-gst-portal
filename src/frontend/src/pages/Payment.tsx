import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, CreditCard, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { useLedgerStore } from "../stores/ledgerStore";
import { usePaymentStore } from "../stores/paymentStore";

export default function Payment() {
  const {
    challans,
    cashBalance,
    createChallan,
    topUpCashLedger,
    markChallaPaid,
  } = usePaymentStore();
  const { addTransaction } = useLedgerStore();
  const [topUpAmount, setTopUpAmount] = useState("");
  const [showChallanForm, setShowChallanForm] = useState(false);
  const [challanForm, setChallanForm] = useState({
    cgst: "",
    sgst: "",
    igst: "",
    cess: "",
  });
  const [paymentConfirm, setPaymentConfirm] = useState<string | null>(null);

  const handleTopUp = () => {
    const amount = Number.parseFloat(topUpAmount);
    if (!amount || amount <= 0) {
      toast.error("Invalid amount");
      return;
    }
    topUpCashLedger(amount);
    addTransaction("cashLedger", {
      date: new Date().toISOString().split("T")[0],
      description: "Electronic Cash Ledger Top Up",
      credit: amount,
      debit: 0,
      balance: cashBalance + amount,
      type: "CGST",
    });
    toast.success(
      `₹${amount.toLocaleString()} added to Electronic Cash Ledger`,
    );
    setTopUpAmount("");
  };

  const handleCreateChallan = () => {
    const cgst = Number.parseFloat(challanForm.cgst) || 0;
    const sgst = Number.parseFloat(challanForm.sgst) || 0;
    const igst = Number.parseFloat(challanForm.igst) || 0;
    const cess = Number.parseFloat(challanForm.cess) || 0;
    const total = cgst + sgst + igst + cess;
    if (total <= 0) {
      toast.error("Enter at least one tax amount");
      return;
    }
    const challan = createChallan({
      date: new Date().toISOString().split("T")[0],
      cgst,
      sgst,
      igst,
      cess,
      total,
      mode: "",
    });
    toast.success(`Challan created. CPIN: ${challan.cpin}`);
    setShowChallanForm(false);
    setChallanForm({ cgst: "", sgst: "", igst: "", cess: "" });
  };

  const handleMockPayment = (id: string) => {
    markChallaPaid(id);
    setPaymentConfirm(id);
    toast.success("Payment successful!");
    setTimeout(() => setPaymentConfirm(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Payment"
        subtitle="Manage payments, challans, and Electronic Cash Ledger"
        icon={<CreditCard size={20} />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Cash Balance */}
          <div className="bg-gov-navy text-white rounded-sm p-5">
            <p className="text-sm text-gray-300 mb-1">
              Electronic Cash Ledger Balance
            </p>
            <p className="text-3xl font-bold text-gov-gold">
              ₹{cashBalance.toLocaleString()}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Available for payment against GST liability
            </p>
          </div>

          {/* Top Up */}
          <SectionCard title="Top Up Cash Ledger">
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <Label className="text-xs">Amount (₹)</Label>
                <Input
                  type="number"
                  value={topUpAmount}
                  onChange={(e) => setTopUpAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="mt-1"
                  data-ocid="payment.topup_input"
                />
              </div>
              <Button
                onClick={handleTopUp}
                className="bg-gov-accent text-white"
                data-ocid="payment.topup_button"
              >
                Top Up
              </Button>
            </div>
            <div className="grid grid-cols-4 gap-2 mt-3">
              {[5000, 10000, 25000, 50000].map((amt) => (
                <button
                  type="button"
                  key={amt}
                  onClick={() => setTopUpAmount(amt.toString())}
                  className="border border-gov-border rounded text-xs py-2 hover:bg-gov-light text-gov-accent font-medium"
                >
                  ₹{(amt / 1000).toFixed(0)}K
                </button>
              ))}
            </div>
          </SectionCard>

          {/* Create Challan */}
          <SectionCard
            title="Create Challan (PMT-06)"
            headerAction={
              <Button
                onClick={() => setShowChallanForm(!showChallanForm)}
                className="bg-gov-teal text-white text-xs py-1 px-3 h-auto"
                data-ocid="payment.create_challan_button"
              >
                <Plus size={12} className="mr-1" /> New Challan
              </Button>
            }
          >
            {showChallanForm && (
              <div className="mb-4 p-4 bg-gov-light rounded border border-gov-border">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                  {[
                    { key: "cgst", label: "CGST (₹)" },
                    { key: "sgst", label: "SGST (₹)" },
                    { key: "igst", label: "IGST (₹)" },
                    { key: "cess", label: "Cess (₹)" },
                  ].map((f) => (
                    <div key={f.key}>
                      <Label className="text-xs">{f.label}</Label>
                      <Input
                        type="number"
                        value={challanForm[f.key as keyof typeof challanForm]}
                        onChange={(e) =>
                          setChallanForm({
                            ...challanForm,
                            [f.key]: e.target.value,
                          })
                        }
                        className="mt-1 text-sm"
                        data-ocid={`payment.${f.key}_input`}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={handleCreateChallan}
                    className="bg-gov-teal text-white text-sm"
                    data-ocid="payment.submit_challan_button"
                  >
                    Create Challan
                  </Button>
                  <Button
                    onClick={() => setShowChallanForm(false)}
                    variant="outline"
                    className="text-sm"
                    data-ocid="payment.cancel_challan_button"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            {/* Challan History */}
            <table className="gov-table">
              <thead>
                <tr>
                  <th>CPIN</th>
                  <th>Date</th>
                  <th>CGST</th>
                  <th>SGST</th>
                  <th>IGST</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {challans.map((c, idx) => (
                  <tr key={c.id} data-ocid={`payment.challan.item.${idx + 1}`}>
                    <td className="font-mono text-xs">{c.cpin}</td>
                    <td>{c.date}</td>
                    <td>₹{c.cgst.toLocaleString()}</td>
                    <td>₹{c.sgst.toLocaleString()}</td>
                    <td>₹{c.igst.toLocaleString()}</td>
                    <td className="font-medium">₹{c.total.toLocaleString()}</td>
                    <td>
                      {paymentConfirm === c.id ? (
                        <span
                          className="flex items-center gap-1 text-green-600 text-xs"
                          data-ocid={`payment.success_state.${idx + 1}`}
                        >
                          <CheckCircle size={12} /> Paid
                        </span>
                      ) : (
                        <StatusBadge status={c.status} />
                      )}
                    </td>
                    <td>
                      {c.status === "Pending" && (
                        <button
                          type="button"
                          onClick={() => handleMockPayment(c.id)}
                          className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                          data-ocid={`payment.pay_button.${idx + 1}`}
                        >
                          Pay Now
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </div>

        <div className="space-y-4">
          <SectionCard title="Payment Summary">
            <div className="space-y-3">
              {[
                { label: "Total Challans", value: challans.length },
                {
                  label: "Paid",
                  value: challans.filter((c) => c.status === "Paid").length,
                },
                {
                  label: "Pending",
                  value: challans.filter((c) => c.status === "Pending").length,
                },
                {
                  label: "Total Amount Paid",
                  value: `₹${challans
                    .filter((c) => c.status === "Paid")
                    .reduce((s, c) => s + c.total, 0)
                    .toLocaleString()}`,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between py-2 border-b border-gov-border last:border-0"
                >
                  <span className="text-xs text-gov-muted">{row.label}</span>
                  <span className="text-xs font-bold text-gov-navy">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </SectionCard>
          <SectionCard title="Payment Modes">
            <ul className="text-xs text-gov-text space-y-2">
              {[
                "Net Banking",
                "RTGS/NEFT",
                "OTC (Bank)",
                "Credit/Debit Card",
                "IMPS",
              ].map((mode) => (
                <li
                  key={mode}
                  className="flex items-center gap-2 py-1 border-b border-gov-border last:border-0"
                >
                  <span className="text-gov-teal">•</span> {mode}
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
