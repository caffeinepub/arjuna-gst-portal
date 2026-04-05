import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRight, RefreshCw } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { useAuthStore } from "../stores/authStore";

type TaxHead = "CGST" | "SGST" | "IGST" | "CESS";

const TAX_HEADS: TaxHead[] = ["CGST", "SGST", "IGST", "CESS"];

const HEAD_COLORS: Record<TaxHead, string> = {
  CGST: "bg-blue-50 border-blue-200 text-blue-800",
  SGST: "bg-green-50 border-green-200 text-green-800",
  IGST: "bg-purple-50 border-purple-200 text-purple-800",
  CESS: "bg-amber-50 border-amber-200 text-amber-800",
};

type TransferRecord = {
  id: string;
  date: string;
  from: TaxHead;
  to: TaxHead;
  amount: number;
  refNo: string;
  status: string;
};

export default function PMT09Page() {
  const { user } = useAuthStore();

  const [balances, setBalances] = useState<Record<TaxHead, number>>({
    CGST: 45230.5,
    SGST: 45230.5,
    IGST: 12500.0,
    CESS: 3200.0,
  });

  const [fromHead, setFromHead] = useState<TaxHead>("CGST");
  const [toHead, setToHead] = useState<TaxHead>("IGST");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const [history, setHistory] = useState<TransferRecord[]>([
    {
      id: "1",
      date: "2024-07-15",
      from: "CGST",
      to: "IGST",
      amount: 5000,
      refNo: "PMT09/2024/00123",
      status: "Processed",
    },
    {
      id: "2",
      date: "2024-06-20",
      from: "SGST",
      to: "CGST",
      amount: 2500,
      refNo: "PMT09/2024/00098",
      status: "Processed",
    },
  ]);

  const handleTransfer = () => {
    const amt = Number.parseFloat(amount);
    if (!amount || Number.isNaN(amt) || amt <= 0) {
      toast.error("Please enter a valid transfer amount");
      return;
    }
    if (fromHead === toHead) {
      toast.error("From and To heads must be different");
      return;
    }
    if (amt > balances[fromHead]) {
      toast.error(
        `Insufficient balance in ${fromHead}. Available: ₹${balances[fromHead].toLocaleString()}`,
      );
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const refNo = `PMT09/${new Date().getFullYear()}/${Math.floor(Math.random() * 90000 + 10000)}`;
      setBalances((prev) => ({
        ...prev,
        [fromHead]: prev[fromHead] - amt,
        [toHead]: prev[toHead] + amt,
      }));
      const record: TransferRecord = {
        id: Date.now().toString(),
        date: new Date().toISOString().split("T")[0],
        from: fromHead,
        to: toHead,
        amount: amt,
        refNo,
        status: "Processed",
      };
      setHistory((prev) => [record, ...prev]);
      setAmount("");
      setReason("");
      setLoading(false);
      toast.success(`Transfer successful! Reference: ${refNo}`);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="PMT-09 — Transfer Amount in Electronic Cash Ledger"
        subtitle="Transfer balance between tax heads in your Electronic Cash Ledger"
      />

      {/* Current Balances */}
      <SectionCard title="Current Balance in Electronic Cash Ledger">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {TAX_HEADS.map((head) => (
            <div
              key={head}
              className={`border rounded p-4 text-center ${HEAD_COLORS[head]}`}
            >
              <p className="text-xs font-semibold mb-1">{head}</p>
              <p className="text-xl font-bold">
                ₹
                {balances[head].toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </p>
              <p className="text-xs opacity-70 mt-0.5">Available Balance</p>
            </div>
          ))}
        </div>
        <div className="mt-3 text-xs text-gov-muted">
          GSTIN:{" "}
          <span className="font-mono font-medium">
            {user?.gstin || "07AABCU9603R1ZX"}
          </span>
        </div>
      </SectionCard>

      {/* Transfer Form */}
      <SectionCard title="Transfer Amount" className="mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <Label className="text-xs font-medium text-gov-text">
                  Transfer From
                </Label>
                <Select
                  value={fromHead}
                  onValueChange={(v) => setFromHead(v as TaxHead)}
                >
                  <SelectTrigger
                    className="mt-1 text-xs h-8"
                    data-ocid="pmt09.from.select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {TAX_HEADS.map((h) => (
                      <SelectItem key={h} value={h} className="text-xs">
                        {h} (₹{balances[h].toLocaleString()})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-gov-muted mt-0.5">
                  Available: ₹
                  {balances[fromHead].toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </p>
              </div>

              <div className="pb-6">
                <ArrowRight size={18} className="text-gov-muted" />
              </div>

              <div className="flex-1">
                <Label className="text-xs font-medium text-gov-text">
                  Transfer To
                </Label>
                <Select
                  value={toHead}
                  onValueChange={(v) => setToHead(v as TaxHead)}
                >
                  <SelectTrigger
                    className="mt-1 text-xs h-8"
                    data-ocid="pmt09.to.select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {TAX_HEADS.filter((h) => h !== fromHead).map((h) => (
                      <SelectItem key={h} value={h} className="text-xs">
                        {h}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label className="text-xs font-medium text-gov-text">
                Amount to Transfer (₹) *
              </Label>
              <Input
                type="number"
                className="mt-1 text-xs h-8"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                min="1"
                max={balances[fromHead]}
                data-ocid="pmt09.amount.input"
              />
            </div>

            <div>
              <Label className="text-xs font-medium text-gov-text">
                Reason for Transfer
              </Label>
              <Input
                className="mt-1 text-xs h-8"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Optional reason"
                data-ocid="pmt09.reason.input"
              />
            </div>

            <Button
              onClick={handleTransfer}
              disabled={loading}
              className="w-full bg-gov-accent hover:bg-gov-blue text-white text-xs h-8"
              data-ocid="pmt09.transfer.button"
            >
              {loading ? (
                <>
                  <RefreshCw size={13} className="mr-1.5 animate-spin" />{" "}
                  Processing...
                </>
              ) : (
                <>Submit Transfer</>
              )}
            </Button>
          </div>

          <div className="bg-gov-light border border-gov-border rounded p-4">
            <h4 className="text-xs font-bold text-gov-navy mb-3">
              Important Notes
            </h4>
            <ul className="text-xs text-gov-text space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-gov-teal font-bold mt-0.5">•</span>
                Transfer is only allowed within the same GSTIN
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gov-teal font-bold mt-0.5">•</span>
                Cannot transfer more than available balance
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gov-teal font-bold mt-0.5">•</span>
                Transfer from CESS head is restricted to CESS liabilities only
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gov-teal font-bold mt-0.5">•</span>
                Once transferred, the balance cannot be reversed without filing
                rectification
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gov-teal font-bold mt-0.5">•</span>
                Transfer will be visible in Electronic Cash Ledger immediately
              </li>
            </ul>
          </div>
        </div>
      </SectionCard>

      {/* Transfer History */}
      <SectionCard title="Transfer History" className="mt-4">
        {history.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Date</th>
                  <th>From Head</th>
                  <th>To Head</th>
                  <th>Amount (₹)</th>
                  <th>Reference No.</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {history.map((rec, idx) => (
                  <tr key={rec.id} data-ocid={`pmt09.history.item.${idx + 1}`}>
                    <td>{idx + 1}</td>
                    <td>{rec.date}</td>
                    <td>
                      <span className="font-medium text-gov-accent">
                        {rec.from}
                      </span>
                    </td>
                    <td>
                      <span className="font-medium text-green-700">
                        {rec.to}
                      </span>
                    </td>
                    <td className="text-right font-medium">
                      ₹{rec.amount.toLocaleString()}
                    </td>
                    <td className="font-mono text-xs">{rec.refNo}</td>
                    <td>
                      <StatusBadge status={rec.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p
            className="text-xs text-gov-muted text-center py-6"
            data-ocid="pmt09.history.empty_state"
          >
            No transfer history found.
          </p>
        )}
      </SectionCard>
    </div>
  );
}
