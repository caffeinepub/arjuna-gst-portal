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

type TDSRow = {
  id: string;
  deducteeGSTIN: string;
  contractValue: string;
  tdsRate: string;
  cgst: string;
  sgst: string;
  igst: string;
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

function calcTDS(contractValue: string, tdsRate: string) {
  const cv = Number.parseFloat(contractValue) || 0;
  const rate = Number.parseFloat(tdsRate) || 2;
  const total = (cv * rate) / 100;
  return { cgst: total / 2, sgst: total / 2, igst: 0 };
}

export default function GSTR7Page() {
  const { user } = useAuthStore();
  const [period, setPeriod] = useState("July 2024");
  const [fy, setFy] = useState("2024-25");
  const [rows, setRows] = useState<TDSRow[]>([
    {
      id: "1",
      deducteeGSTIN: "",
      contractValue: "",
      tdsRate: "2",
      cgst: "",
      sgst: "",
      igst: "",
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
        deducteeGSTIN: "",
        contractValue: "",
        tdsRate: "2",
        cgst: "",
        sgst: "",
        igst: "",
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

  const updateRow = (id: string, field: keyof TDSRow, value: string) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const updated = { ...r, [field]: value };
        if (field === "contractValue" || field === "tdsRate") {
          const calc = calcTDS(
            field === "contractValue" ? value : r.contractValue,
            field === "tdsRate" ? value : r.tdsRate,
          );
          updated.cgst = calc.cgst.toFixed(2);
          updated.sgst = calc.sgst.toFixed(2);
          updated.igst = calc.igst.toFixed(2);
        }
        return updated;
      }),
    );
  };

  const totalCGST = rows.reduce(
    (s, r) => s + (Number.parseFloat(r.cgst) || 0),
    0,
  );
  const totalSGST = rows.reduce(
    (s, r) => s + (Number.parseFloat(r.sgst) || 0),
    0,
  );
  const totalIGST = rows.reduce(
    (s, r) => s + (Number.parseFloat(r.igst) || 0),
    0,
  );

  const handleFile = () => {
    const hasEmpty = rows.some(
      (r) => !r.deducteeGSTIN.trim() || !r.contractValue.trim(),
    );
    if (hasEmpty) {
      toast.error(
        "Please fill all mandatory fields (Deductee GSTIN, Contract Value)",
      );
      return;
    }
    const arnCode = `AA${Math.floor(Math.random() * 9000000000 + 1000000000)}`;
    setArn(arnCode);
    setFiled(true);
    toast.success(`GSTR-7 filed successfully! ARN: ${arnCode}`);
  };

  const handleSaveDraft = () => {
    toast.success("GSTR-7 draft saved successfully");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="GSTR-7 — TDS Return"
        subtitle="Return for deductors of Tax Deducted at Source (TDS) under GST"
      />

      {filed && (
        <div className="mb-4 bg-green-50 border border-green-300 rounded p-4">
          <p className="text-green-800 font-semibold text-sm">
            ✓ GSTR-7 Filed Successfully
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
            <Label className="text-xs">GSTIN</Label>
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
                data-ocid="gstr7.fy.select"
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
                data-ocid="gstr7.period.select"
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
          ⚠ Due Date for GSTR-7 is 10th of the following month. Late filing
          attracts interest @ 18% p.a.
        </div>
      </SectionCard>

      <Tabs defaultValue="table3" className="mt-4">
        <TabsList className="bg-gov-light border border-gov-border rounded-none">
          <TabsTrigger
            value="table3"
            className="text-xs"
            data-ocid="gstr7.table3.tab"
          >
            Table 3 — TDS Details
          </TabsTrigger>
          <TabsTrigger
            value="table4"
            className="text-xs"
            data-ocid="gstr7.table4.tab"
          >
            Table 4 — Amendments
          </TabsTrigger>
          <TabsTrigger
            value="table5"
            className="text-xs"
            data-ocid="gstr7.table5.tab"
          >
            Table 5 — TDS Defaults
          </TabsTrigger>
          <TabsTrigger
            value="summary"
            className="text-xs"
            data-ocid="gstr7.summary.tab"
          >
            Summary
          </TabsTrigger>
        </TabsList>

        <TabsContent value="table3">
          <SectionCard title="Table 3 — Details of Tax Deducted at Source">
            <div className="overflow-x-auto">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>GSTIN of Deductee *</th>
                    <th>Contract Value (₹) *</th>
                    <th>TDS Rate (%)</th>
                    <th>CGST (₹)</th>
                    <th>SGST (₹)</th>
                    <th>IGST (₹)</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, idx) => (
                    <tr key={row.id} data-ocid={`gstr7.tds.item.${idx + 1}`}>
                      <td>{idx + 1}</td>
                      <td>
                        <input
                          className="w-full text-xs border border-gov-border px-1.5 py-1 font-mono"
                          value={row.deducteeGSTIN}
                          onChange={(e) =>
                            updateRow(
                              row.id,
                              "deducteeGSTIN",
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
                          value={row.contractValue}
                          onChange={(e) =>
                            updateRow(row.id, "contractValue", e.target.value)
                          }
                          placeholder="0.00"
                        />
                      </td>
                      <td>
                        <select
                          className="text-xs border border-gov-border px-1 py-1"
                          value={row.tdsRate}
                          onChange={(e) =>
                            updateRow(row.id, "tdsRate", e.target.value)
                          }
                        >
                          <option value="2">2%</option>
                          <option value="1">1%</option>
                        </select>
                      </td>
                      <td className="text-right">
                        <input
                          className="w-24 text-xs border border-gov-border px-1.5 py-1 text-right bg-gov-light"
                          value={row.cgst}
                          readOnly
                        />
                      </td>
                      <td className="text-right">
                        <input
                          className="w-24 text-xs border border-gov-border px-1.5 py-1 text-right bg-gov-light"
                          value={row.sgst}
                          readOnly
                        />
                      </td>
                      <td className="text-right">
                        <input
                          className="w-24 text-xs border border-gov-border px-1.5 py-1 text-right bg-gov-light"
                          value={row.igst}
                          readOnly
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => removeRow(row.id)}
                          className="text-red-600 hover:text-red-800"
                          data-ocid={`gstr7.tds.delete_button.${idx + 1}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-gov-light font-semibold">
                    <td colSpan={4}>Total</td>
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
              data-ocid="gstr7.add_row.button"
            >
              <Plus size={12} className="mr-1" /> Add Row
            </Button>
          </SectionCard>
        </TabsContent>

        <TabsContent value="table4">
          <SectionCard title="Table 4 — Amendment of Details of TDS in Table 3">
            <div className="flex items-center gap-3 mb-4">
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={amendments}
                  onChange={(e) => setAmendments(e.target.checked)}
                  className="border-gov-border"
                />
                <span>Have any amendments to report for previous periods?</span>
              </label>
            </div>
            {amendments ? (
              <div className="overflow-x-auto">
                <table className="gov-table">
                  <thead>
                    <tr>
                      <th>S.No</th>
                      <th>Original GSTIN</th>
                      <th>Revised GSTIN</th>
                      <th>Original Contract Value (₹)</th>
                      <th>Revised Contract Value (₹)</th>
                      <th>Diff CGST (₹)</th>
                      <th>Diff SGST (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        colSpan={7}
                        className="text-center text-gov-muted text-xs py-4"
                      >
                        No amendment records. Add rows to report amendments.
                      </td>
                    </tr>
                  </tbody>
                </table>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3 text-xs h-7 border-gov-border text-gov-accent"
                  onClick={() => toast.info("Amendment row added (demo)")}
                >
                  <Plus size={12} className="mr-1" /> Add Amendment Row
                </Button>
              </div>
            ) : (
              <p className="text-xs text-gov-muted text-center py-6">
                No amendments applicable for this period.
              </p>
            )}
          </SectionCard>
        </TabsContent>

        <TabsContent value="table5">
          <SectionCard title="Table 5 — TDS Defaults / Penalties">
            <div className="overflow-x-auto">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>CGST (₹)</th>
                    <th>SGST (₹)</th>
                    <th>IGST (₹)</th>
                    <th>CESS (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    "5A. TDS not deducted",
                    "5B. TDS short deducted",
                    "5C. TDS deducted but not paid",
                    "5D. Interest on late payment",
                    "5E. Late fee",
                  ].map((desc) => (
                    <tr key={desc}>
                      <td className="text-xs">{desc}</td>
                      {["cgst", "sgst", "igst", "cess"].map((f) => (
                        <td key={f}>
                          <input
                            className="w-24 text-xs border border-gov-border px-1.5 py-1 text-right"
                            type="number"
                            placeholder="0.00"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="summary">
          <SectionCard title="Summary of GSTR-7">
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
                  <td className="font-medium">Total TDS Deducted (Table 3)</td>
                  <td className="text-right">{totalCGST.toFixed(2)}</td>
                  <td className="text-right">{totalSGST.toFixed(2)}</td>
                  <td className="text-right">{totalIGST.toFixed(2)}</td>
                  <td className="text-right font-semibold">
                    {(totalCGST + totalSGST + totalIGST).toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-gov-light">
                  <td className="font-bold">Net TDS Payable</td>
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
          data-ocid="gstr7.save_draft.button"
          disabled={filed}
        >
          Save Draft
        </Button>
        <Button
          onClick={handleFile}
          className="text-xs h-8 bg-gov-accent hover:bg-gov-blue text-white"
          data-ocid="gstr7.file.button"
          disabled={filed}
        >
          File GSTR-7
        </Button>
      </div>
    </div>
  );
}
