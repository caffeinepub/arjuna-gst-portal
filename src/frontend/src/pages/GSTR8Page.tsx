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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { useAuthStore } from "../stores/authStore";

type TCSRow = {
  id: string;
  sellerGSTIN: string;
  netSupplies: string;
  tcsRate: string;
  tcsCGST: string;
  tcsSGST: string;
  tcsIGST: string;
};

const MONTHS = [
  "April 2024",
  "May 2024",
  "June 2024",
  "July 2024",
  "August 2024",
  "September 2024",
  "October 2024",
  "November 2024",
  "December 2024",
  "January 2025",
  "February 2025",
  "March 2025",
];

function calcTCS(netSupplies: string, tcsRate: string) {
  const ns = Number.parseFloat(netSupplies) || 0;
  const rate = Number.parseFloat(tcsRate) || 1;
  const total = (ns * rate) / 100;
  return { cgst: total / 2, sgst: total / 2, igst: 0 };
}

export default function GSTR8Page() {
  const { user } = useAuthStore();
  const [period, setPeriod] = useState("July 2024");
  const [fy, setFy] = useState("2024-25");
  const [rows, setRows] = useState<TCSRow[]>([
    {
      id: "1",
      sellerGSTIN: "",
      netSupplies: "",
      tcsRate: "1",
      tcsCGST: "",
      tcsSGST: "",
      tcsIGST: "",
    },
  ]);
  const [amendments, setAmendments] = useState(false);
  const [filed, setFiled] = useState(false);
  const [arn, setArn] = useState("");

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sellerGSTIN: "",
        netSupplies: "",
        tcsRate: "1",
        tcsCGST: "",
        tcsSGST: "",
        tcsIGST: "",
      },
    ]);
  };

  const removeRow = (id: string) => {
    if (rows.length === 1) {
      toast.error("At least one row required");
      return;
    }
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const updateRow = (id: string, field: keyof TCSRow, value: string) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const updated = { ...r, [field]: value };
        if (field === "netSupplies" || field === "tcsRate") {
          const calc = calcTCS(
            field === "netSupplies" ? value : r.netSupplies,
            field === "tcsRate" ? value : r.tcsRate,
          );
          updated.tcsCGST = calc.cgst.toFixed(2);
          updated.tcsSGST = calc.sgst.toFixed(2);
          updated.tcsIGST = calc.igst.toFixed(2);
        }
        return updated;
      }),
    );
  };

  const totalCGST = rows.reduce(
    (s, r) => s + (Number.parseFloat(r.tcsCGST) || 0),
    0,
  );
  const totalSGST = rows.reduce(
    (s, r) => s + (Number.parseFloat(r.tcsSGST) || 0),
    0,
  );
  const totalIGST = rows.reduce(
    (s, r) => s + (Number.parseFloat(r.tcsIGST) || 0),
    0,
  );

  const handleFile = () => {
    const hasEmpty = rows.some(
      (r) => !r.sellerGSTIN.trim() || !r.netSupplies.trim(),
    );
    if (hasEmpty) {
      toast.error(
        "Please fill all mandatory fields (Seller GSTIN, Net Supplies Value)",
      );
      return;
    }
    const arnCode = `AA${Math.floor(Math.random() * 9000000000 + 1000000000)}`;
    setArn(arnCode);
    setFiled(true);
    toast.success(`GSTR-8 filed successfully! ARN: ${arnCode}`);
  };

  const handleSaveDraft = () => {
    toast.success("GSTR-8 draft saved successfully");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="GSTR-8 — TCS Return"
        subtitle="Return for e-Commerce operators collecting Tax Collected at Source (TCS)"
      />

      {filed && (
        <div className="mb-4 bg-green-50 border border-green-300 rounded p-4">
          <p className="text-green-800 font-semibold text-sm">
            ✓ GSTR-8 Filed Successfully
          </p>
          <p className="text-green-700 text-xs mt-1">
            ARN: <span className="font-mono font-bold">{arn}</span> | Period:{" "}
            {period} | FY: {fy}
          </p>
        </div>
      )}

      <SectionCard title="Filing Details">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <Label className="text-xs">GSTIN of e-Commerce Operator</Label>
            <Input
              className="mt-1 text-xs h-8 font-mono"
              value={user?.gstin || "07AABCU9603R1ZX"}
              readOnly
            />
          </div>
          <div>
            <Label className="text-xs">Financial Year</Label>
            <Select value={fy} onValueChange={setFy}>
              <SelectTrigger
                className="mt-1 text-xs h-8"
                data-ocid="gstr8.fy.select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {["2023-24", "2024-25", "2025-26"].map((y) => (
                  <SelectItem key={y} value={y} className="text-xs">
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">Tax Period</Label>
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger
                className="mt-1 text-xs h-8"
                data-ocid="gstr8.period.select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MONTHS.map((m) => (
                  <SelectItem key={m} value={m} className="text-xs">
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">Status</Label>
            <div className="mt-1">
              <StatusBadge status={filed ? "Filed" : "Draft"} />
            </div>
          </div>
        </div>
        <div className="mt-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded px-3 py-2">
          ⚠ Due Date for GSTR-8 is 10th of the following month. TCS is collected
          at 1% (0.5% CGST + 0.5% SGST or 1% IGST).
        </div>
      </SectionCard>

      <Tabs defaultValue="table3" className="mt-4">
        <TabsList className="bg-gov-light border border-gov-border rounded-none">
          <TabsTrigger
            value="table3"
            className="text-xs"
            data-ocid="gstr8.table3.tab"
          >
            Table 3 — TCS Details
          </TabsTrigger>
          <TabsTrigger
            value="table4"
            className="text-xs"
            data-ocid="gstr8.table4.tab"
          >
            Table 4 — Amendments
          </TabsTrigger>
          <TabsTrigger
            value="summary"
            className="text-xs"
            data-ocid="gstr8.summary.tab"
          >
            Summary
          </TabsTrigger>
        </TabsList>

        <TabsContent value="table3">
          <SectionCard title="Table 3 — Details of Supplies made through e-Commerce Platform">
            <div className="overflow-x-auto">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>GSTIN of Seller *</th>
                    <th>Net Value of Supplies (₹) *</th>
                    <th>TCS Rate (%)</th>
                    <th>TCS CGST (₹)</th>
                    <th>TCS SGST (₹)</th>
                    <th>TCS IGST (₹)</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, idx) => (
                    <tr key={row.id} data-ocid={`gstr8.tcs.item.${idx + 1}`}>
                      <td>{idx + 1}</td>
                      <td>
                        <input
                          className="w-full text-xs border border-gov-border px-1.5 py-1 font-mono"
                          value={row.sellerGSTIN}
                          onChange={(e) =>
                            updateRow(
                              row.id,
                              "sellerGSTIN",
                              e.target.value.toUpperCase(),
                            )
                          }
                          placeholder="27AABCU9603R1Z5"
                          maxLength={15}
                        />
                      </td>
                      <td>
                        <input
                          className="w-full text-xs border border-gov-border px-1.5 py-1 text-right"
                          type="number"
                          value={row.netSupplies}
                          onChange={(e) =>
                            updateRow(row.id, "netSupplies", e.target.value)
                          }
                          placeholder="0.00"
                        />
                      </td>
                      <td>
                        <select
                          className="text-xs border border-gov-border px-1 py-1"
                          value={row.tcsRate}
                          onChange={(e) =>
                            updateRow(row.id, "tcsRate", e.target.value)
                          }
                        >
                          <option value="1">1%</option>
                          <option value="0.5">0.5%</option>
                        </select>
                      </td>
                      <td className="text-right">
                        <input
                          className="w-24 text-xs border border-gov-border px-1.5 py-1 text-right bg-gov-light"
                          value={row.tcsCGST}
                          readOnly
                        />
                      </td>
                      <td className="text-right">
                        <input
                          className="w-24 text-xs border border-gov-border px-1.5 py-1 text-right bg-gov-light"
                          value={row.tcsSGST}
                          readOnly
                        />
                      </td>
                      <td className="text-right">
                        <input
                          className="w-24 text-xs border border-gov-border px-1.5 py-1 text-right bg-gov-light"
                          value={row.tcsIGST}
                          readOnly
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => removeRow(row.id)}
                          className="text-red-600 hover:text-red-800"
                          data-ocid={`gstr8.tcs.delete_button.${idx + 1}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-gov-light font-semibold">
                    <td colSpan={4}>Total TCS Collected</td>
                    <td className="text-right">₹{totalCGST.toFixed(2)}</td>
                    <td className="text-right">₹{totalSGST.toFixed(2)}</td>
                    <td className="text-right">₹{totalIGST.toFixed(2)}</td>
                    <td />
                  </tr>
                </tbody>
              </table>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-3 text-xs h-7 border-gov-border text-gov-accent"
              onClick={addRow}
              data-ocid="gstr8.add_row.button"
            >
              <Plus size={12} className="mr-1" /> Add Row
            </Button>
          </SectionCard>
        </TabsContent>

        <TabsContent value="table4">
          <SectionCard title="Table 4 — Amendment of Details of TCS in Table 3">
            <div className="flex items-center gap-3 mb-4">
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={amendments}
                  onChange={(e) => setAmendments(e.target.checked)}
                />
                <span>Have any amendments to report for previous periods?</span>
              </label>
            </div>
            {amendments ? (
              <div className="overflow-x-auto">
                <table className="gov-table">
                  <thead>
                    <tr>
                      <th>Original Period</th>
                      <th>Original GSTIN</th>
                      <th>Revised Supplies (₹)</th>
                      <th>Diff TCS CGST (₹)</th>
                      <th>Diff TCS SGST (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        colSpan={5}
                        className="text-center text-gov-muted text-xs py-4"
                      >
                        No amendment records. Add rows to report amendments.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-xs text-gov-muted text-center py-6">
                No amendments applicable for this period.
              </p>
            )}
          </SectionCard>
        </TabsContent>

        <TabsContent value="summary">
          <SectionCard title="Summary of GSTR-8">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>CGST (₹)</th>
                  <th>SGST (₹)</th>
                  <th>IGST (₹)</th>
                  <th>Total (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Net Value of Taxable Supplies</td>
                  <td className="text-right">-</td>
                  <td className="text-right">-</td>
                  <td className="text-right">-</td>
                  <td className="text-right">
                    {rows
                      .reduce(
                        (s, r) => s + (Number.parseFloat(r.netSupplies) || 0),
                        0,
                      )
                      .toFixed(2)}
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">Total TCS Collected (Table 3)</td>
                  <td className="text-right">{totalCGST.toFixed(2)}</td>
                  <td className="text-right">{totalSGST.toFixed(2)}</td>
                  <td className="text-right">{totalIGST.toFixed(2)}</td>
                  <td className="text-right font-semibold">
                    {(totalCGST + totalSGST + totalIGST).toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-gov-light">
                  <td className="font-bold">Net TCS Payable</td>
                  <td className="text-right font-bold">
                    {totalCGST.toFixed(2)}
                  </td>
                  <td className="text-right font-bold">
                    {totalSGST.toFixed(2)}
                  </td>
                  <td className="text-right font-bold">
                    {totalIGST.toFixed(2)}
                  </td>
                  <td className="text-right font-bold">
                    {(totalCGST + totalSGST + totalIGST).toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </table>
          </SectionCard>
        </TabsContent>
      </Tabs>

      <div className="flex gap-3 mt-4">
        <Button
          onClick={handleSaveDraft}
          variant="outline"
          className="text-xs h-8 border-gov-border"
          data-ocid="gstr8.save_draft.button"
          disabled={filed}
        >
          Save Draft
        </Button>
        <Button
          onClick={handleFile}
          className="text-xs h-8 bg-gov-accent hover:bg-gov-blue text-white"
          data-ocid="gstr8.file.button"
          disabled={filed}
        >
          File GSTR-8
        </Button>
      </div>
    </div>
  );
}
