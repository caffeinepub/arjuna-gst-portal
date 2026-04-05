import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@tanstack/react-router";
import { ExternalLink, FileText, Plus, Save, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import {
  allReturnTypes,
  financialYears,
  months,
  returnTypes,
} from "../data/constants";
import { useAuthStore } from "../stores/authStore";
import { useReturnStore } from "../stores/returnStore";

type TDSRow = {
  deductorGSTIN: string;
  deducteeGSTIN: string;
  contractValue: string;
  tdsRate: string;
  cgst: string;
  sgst: string;
  igst: string;
  reason: string;
};
type TCSRow = {
  ecomGSTIN: string;
  netSupplies: string;
  tcsRate: string;
  tcsCollected: string;
  month: string;
};
type GSTR4Row = {
  type: string;
  taxableValue: string;
  cgst: string;
  sgst: string;
  igst: string;
};

export default function ReturnsFiling() {
  const { returns, createReturn, submitReturn } = useReturnStore();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState("GSTR3B");
  const [selectedPeriod, setSelectedPeriod] = useState("Apr 2024");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    totalTaxableValue: "",
    cgst: "",
    sgst: "",
    igst: "",
    cess: "",
  });

  const [gstr4Rows, setGstr4Rows] = useState<GSTR4Row[]>([
    {
      type: "B2B Supplies (Registered)",
      taxableValue: "",
      cgst: "",
      sgst: "",
      igst: "",
    },
    {
      type: "B2C Supplies (Unregistered)",
      taxableValue: "",
      cgst: "",
      sgst: "",
      igst: "",
    },
    {
      type: "Inward Supplies from Registered",
      taxableValue: "",
      cgst: "",
      sgst: "",
      igst: "",
    },
    {
      type: "Inward Supplies from Unregistered",
      taxableValue: "",
      cgst: "",
      sgst: "",
      igst: "",
    },
  ]);

  const [tdsRows, setTdsRows] = useState<TDSRow[]>([
    {
      deductorGSTIN: "",
      deducteeGSTIN: "",
      contractValue: "",
      tdsRate: "2",
      cgst: "",
      sgst: "",
      igst: "",
      reason: "",
    },
  ]);

  const [tcsRows, setTcsRows] = useState<TCSRow[]>([
    {
      ecomGSTIN: "",
      netSupplies: "",
      tcsRate: "1",
      tcsCollected: "",
      month: "April",
    },
  ]);

  const [gstr10, setGstr10] = useState({
    reasonForCancellation: "",
    effectiveDate: "",
    stockIGST: "",
    stockCGST: "",
    stockSGST: "",
  });
  const [gstr11, setGstr11] = useState({
    uinNo: "",
    supplierGSTIN: "",
    invoiceNo: "",
    invoiceDate: "",
    taxableValue: "",
    igst: "",
  });

  const userReturns = returns.filter(
    (r) => !user?.gstin || r.gstin === user.gstin,
  );
  const filteredReturns = userReturns.filter((r) => r.returnType === activeTab);

  const handleSubmitReturn = (id: string) => {
    submitReturn(id);
    toast.success("Return submitted successfully!");
  };

  const handleCreateReturn = () => {
    createReturn({
      gstin: user?.gstin || "07AABCU9603R1ZX",
      returnType: activeTab,
      period: selectedPeriod,
      filingDate: null,
      status: "Draft",
      totalTaxableValue: Number.parseFloat(form.totalTaxableValue) || 0,
      cgst: Number.parseFloat(form.cgst) || 0,
      sgst: Number.parseFloat(form.sgst) || 0,
      igst: Number.parseFloat(form.igst) || 0,
      cess: Number.parseFloat(form.cess) || 0,
      totalTax:
        (Number.parseFloat(form.cgst) || 0) +
        (Number.parseFloat(form.sgst) || 0) +
        (Number.parseFloat(form.igst) || 0),
    });
    toast.success("Return saved as draft!");
    setShowForm(false);
    setForm({ totalTaxableValue: "", cgst: "", sgst: "", igst: "", cess: "" });
  };

  const handleSpecialSubmit = (returnType: string) => {
    toast.success(
      `${returnType} saved as draft! ARN will be generated upon submission.`,
    );
  };

  const renderReturnTable = (rt: (typeof allReturnTypes)[0]) => (
    <SectionCard title={`${rt.value.replace("GSTR", "GSTR-")} Returns`}>
      <table className="gov-table">
        <thead>
          <tr>
            <th>Period</th>
            <th>Taxable Value</th>
            <th>CGST</th>
            <th>SGST</th>
            <th>IGST</th>
            <th>Status</th>
            <th>Filing Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredReturns.length === 0 ? (
            <tr>
              <td
                colSpan={8}
                className="text-center py-6 text-gov-muted"
                data-ocid="returns.empty_state"
              >
                No returns for selected criteria
              </td>
            </tr>
          ) : (
            filteredReturns.map((r, idx) => (
              <tr key={r.id} data-ocid={`returns.item.${idx + 1}`}>
                <td className="font-medium">{r.period}</td>
                <td>₹{r.totalTaxableValue.toLocaleString()}</td>
                <td>₹{r.cgst.toLocaleString()}</td>
                <td>₹{r.sgst.toLocaleString()}</td>
                <td>₹{r.igst.toLocaleString()}</td>
                <td>
                  <StatusBadge status={r.status} />
                </td>
                <td>{r.filingDate || "-"}</td>
                <td>
                  {r.status === "Draft" && (
                    <button
                      type="button"
                      onClick={() => handleSubmitReturn(r.id)}
                      className="text-xs bg-gov-accent text-white px-2 py-1 rounded hover:bg-gov-blue"
                      data-ocid={`returns.submit_button.${idx + 1}`}
                    >
                      <Send size={10} className="inline mr-1" />
                      Submit
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </SectionCard>
  );

  const updateTdsRow = (i: number, field: keyof TDSRow, val: string) =>
    setTdsRows((p) =>
      p.map((r, idx) => (idx === i ? { ...r, [field]: val } : r)),
    );

  const updateTcsRow = (i: number, field: keyof TCSRow, val: string) =>
    setTcsRows((p) =>
      p.map((r, idx) => (idx === i ? { ...r, [field]: val } : r)),
    );

  const updateGstr4Row = (i: number, field: keyof GSTR4Row, val: string) =>
    setGstr4Rows((p) =>
      p.map((r, idx) => (idx === i ? { ...r, [field]: val } : r)),
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Returns Filing"
        subtitle="File your GST returns - GSTR-1, GSTR-3B, GSTR-4, GSTR-7, GSTR-8, GSTR-9, GSTR-10, GSTR-11, GSTR-9C"
        icon={<FileText size={20} />}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="overflow-x-auto mb-4">
          <TabsList className="bg-gov-light border border-gov-border flex-nowrap min-w-max">
            {allReturnTypes.map((rt) => (
              <TabsTrigger
                key={rt.value}
                value={rt.value}
                className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white whitespace-nowrap"
                data-ocid={`returns.${rt.value.toLowerCase()}.tab`}
              >
                {rt.value.replace("GSTR", "GSTR-")}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {/* Standard tabs: GSTR1, GSTR3B, GSTR9, GSTR2A, GSTR2B */}
        {returnTypes.map((rt) => (
          <TabsContent key={rt.value} value={rt.value}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <select
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="border border-gov-border rounded px-3 py-2 text-sm"
                    data-ocid="returns.period_select"
                  >
                    {months.map((m) => (
                      <option key={m}>{m} 2024</option>
                    ))}
                    {financialYears.map((y) => (
                      <option key={y}>FY {y}</option>
                    ))}
                  </select>
                  {["GSTR1", "GSTR3B", "GSTR9"].includes(rt.value) && (
                    <Button
                      onClick={() => setShowForm(true)}
                      className="bg-gov-accent hover:bg-gov-blue text-white text-xs"
                      data-ocid="returns.create_button"
                    >
                      <Plus size={14} className="mr-1" /> Create{" "}
                      {rt.value.replace("GSTR", "GSTR-")}
                    </Button>
                  )}
                </div>
                {renderReturnTable(rt)}
                {showForm && (
                  <SectionCard
                    title={`Create ${rt.value.replace("GSTR", "GSTR-")} - ${selectedPeriod}`}
                  >
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        {
                          key: "totalTaxableValue",
                          label: "Total Taxable Value (₹)",
                          id: "rf-txval",
                        },
                        { key: "cgst", label: "CGST (₹)", id: "rf-cgst" },
                        { key: "sgst", label: "SGST (₹)", id: "rf-sgst" },
                        { key: "igst", label: "IGST (₹)", id: "rf-igst" },
                        { key: "cess", label: "Cess (₹)", id: "rf-cess" },
                      ].map((f) => (
                        <div key={f.key}>
                          <label
                            htmlFor={f.id}
                            className="text-xs font-medium text-gov-text"
                          >
                            {f.label}
                          </label>
                          <input
                            id={f.id}
                            type="number"
                            value={form[f.key as keyof typeof form]}
                            onChange={(e) =>
                              setForm({ ...form, [f.key]: e.target.value })
                            }
                            className="mt-1 w-full border border-gov-border rounded px-3 py-2 text-sm"
                            data-ocid={`returns.${f.key}_input`}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3 mt-4">
                      <Button
                        onClick={handleCreateReturn}
                        className="bg-gov-teal text-white text-sm"
                        data-ocid="returns.save_button"
                      >
                        <Save size={14} className="mr-1" /> Save Draft
                      </Button>
                      <Button
                        onClick={() => setShowForm(false)}
                        variant="outline"
                        className="text-sm"
                        data-ocid="returns.cancel_button"
                      >
                        Cancel
                      </Button>
                    </div>
                  </SectionCard>
                )}
              </div>
              <div>
                <SectionCard title="Return Information">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-gov-navy">
                      {rt.label}
                    </p>
                    <div className="flex justify-between">
                      <span className="text-xs text-gov-muted">Due Date:</span>
                      <span className="text-xs font-medium text-red-600">
                        {rt.dueDate}
                      </span>
                    </div>
                    <div className="mt-3 space-y-1 bg-gov-light rounded p-2">
                      {[
                        {
                          label: "Draft",
                          count: filteredReturns.filter(
                            (r) => r.status === "Draft",
                          ).length,
                        },
                        {
                          label: "Submitted",
                          count: filteredReturns.filter(
                            (r) => r.status === "Submitted",
                          ).length,
                        },
                        {
                          label: "Filed",
                          count: filteredReturns.filter(
                            (r) => r.status === "Filed",
                          ).length,
                        },
                      ].map((s) => (
                        <div key={s.label} className="flex justify-between">
                          <span className="text-xs text-gov-muted">
                            {s.label}:
                          </span>
                          <span className="text-xs font-bold text-gov-navy">
                            {s.count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </SectionCard>
              </div>
            </div>
          </TabsContent>
        ))}

        {/* GSTR-4: Composition Quarterly */}
        <TabsContent value="GSTR4">
          <SectionCard title="GSTR-4 - Composition Scheme Quarterly Return">
            <div className="bg-blue-50 border border-blue-200 rounded p-3 text-xs text-blue-700 mb-4">
              <strong>GSTR-4</strong> is filed quarterly by taxpayers under
              Composition Scheme. Due: 18th of month following quarter end.
            </div>
            <div className="flex gap-3 mb-4">
              <select
                className="border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="returns.gstr4.quarter_select"
              >
                <option>Apr-Jun 2024</option>
                <option>Jul-Sep 2024</option>
                <option>Oct-Dec 2024</option>
                <option>Jan-Mar 2025</option>
              </select>
              <select
                className="border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="returns.gstr4.fy_select"
              >
                {financialYears.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </div>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Nature of Supplies</th>
                  <th>Taxable Value (₹)</th>
                  <th>CGST (₹)</th>
                  <th>SGST (₹)</th>
                  <th>IGST (₹)</th>
                </tr>
              </thead>
              <tbody>
                {gstr4Rows.map((row, i) => (
                  <tr key={row.type}>
                    <td className="font-medium text-xs">{row.type}</td>
                    {(["taxableValue", "cgst", "sgst", "igst"] as const).map(
                      (field) => (
                        <td key={field}>
                          <input
                            type="number"
                            value={row[field]}
                            onChange={(e) =>
                              updateGstr4Row(i, field, e.target.value)
                            }
                            className="w-full border-0 outline-none text-sm"
                            placeholder="0"
                            aria-label={field}
                            data-ocid={`returns.gstr4.${field}_input`}
                          />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex gap-3 mt-4">
              <Button
                onClick={() => handleSpecialSubmit("GSTR-4")}
                className="bg-gov-teal text-white text-sm"
                data-ocid="returns.gstr4.save_button"
              >
                <Save size={14} className="mr-1" /> Save GSTR-4
              </Button>
              <Button
                onClick={() =>
                  toast.success(
                    `GSTR-4 filed successfully! ARN: AA07${Math.random().toString().slice(2, 10)}`,
                  )
                }
                className="bg-gov-accent text-white text-sm"
                data-ocid="returns.gstr4.submit_button"
              >
                <Send size={14} className="mr-1" /> File GSTR-4
              </Button>
            </div>
          </SectionCard>
        </TabsContent>

        {/* GSTR-7: TDS */}
        <TabsContent value="GSTR7">
          <SectionCard title="GSTR-7 - TDS Return (Tax Deducted at Source)">
            <div className="bg-blue-50 border border-blue-200 rounded p-3 text-xs text-blue-700 mb-4">
              <strong>GSTR-7</strong> is filed by tax deductors who deduct TDS
              at 2% on payments to suppliers. Due: 10th of next month.
            </div>
            <div className="flex gap-3 mb-4">
              <select
                className="border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="returns.gstr7.month_select"
              >
                {months.map((m) => (
                  <option key={m}>{m} 2024</option>
                ))}
              </select>
            </div>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Deductor GSTIN</th>
                  <th>Deductee GSTIN</th>
                  <th>Contract Value (₹)</th>
                  <th>TDS Rate</th>
                  <th>CGST TDS (₹)</th>
                  <th>SGST TDS (₹)</th>
                  <th>IGST TDS (₹)</th>
                  <th>Reason</th>
                </tr>
              </thead>
              <tbody>
                {tdsRows.map((row, i) => {
                  return (
                    <tr key={row.deductorGSTIN + row.deducteeGSTIN + String(i)}>
                      <td>
                        <input
                          aria-label="Deductor GSTIN"
                          type="text"
                          value={row.deductorGSTIN}
                          onChange={(e) =>
                            updateTdsRow(i, "deductorGSTIN", e.target.value)
                          }
                          className="w-full border-0 outline-none text-xs font-mono"
                          placeholder="GSTIN"
                          data-ocid="returns.gstr7.deductor_input"
                        />
                      </td>
                      <td>
                        <input
                          aria-label="Deductee GSTIN"
                          type="text"
                          value={row.deducteeGSTIN}
                          onChange={(e) =>
                            updateTdsRow(i, "deducteeGSTIN", e.target.value)
                          }
                          className="w-full border-0 outline-none text-xs font-mono"
                          placeholder="GSTIN"
                          data-ocid="returns.gstr7.deductee_input"
                        />
                      </td>
                      <td>
                        <input
                          aria-label="Contract value"
                          type="number"
                          value={row.contractValue}
                          onChange={(e) =>
                            updateTdsRow(i, "contractValue", e.target.value)
                          }
                          className="w-full border-0 outline-none text-sm"
                          placeholder="0"
                          data-ocid="returns.gstr7.contract_input"
                        />
                      </td>
                      <td>
                        <select
                          aria-label="TDS Rate"
                          value={row.tdsRate}
                          onChange={(e) =>
                            updateTdsRow(i, "tdsRate", e.target.value)
                          }
                          className="border-0 outline-none text-xs"
                          data-ocid="returns.gstr7.rate_select"
                        >
                          <option value="2">2%</option>
                          <option value="1">1%</option>
                        </select>
                      </td>
                      <td>
                        <input
                          aria-label="CGST"
                          type="number"
                          value={row.cgst}
                          onChange={(e) =>
                            updateTdsRow(i, "cgst", e.target.value)
                          }
                          className="w-full border-0 outline-none text-sm"
                          placeholder="0"
                          data-ocid="returns.gstr7.cgst_input"
                        />
                      </td>
                      <td>
                        <input
                          aria-label="SGST"
                          type="number"
                          value={row.sgst}
                          onChange={(e) =>
                            updateTdsRow(i, "sgst", e.target.value)
                          }
                          className="w-full border-0 outline-none text-sm"
                          placeholder="0"
                          data-ocid="returns.gstr7.sgst_input"
                        />
                      </td>
                      <td>
                        <input
                          aria-label="IGST"
                          type="number"
                          value={row.igst}
                          onChange={(e) =>
                            updateTdsRow(i, "igst", e.target.value)
                          }
                          className="w-full border-0 outline-none text-sm"
                          placeholder="0"
                          data-ocid="returns.gstr7.igst_input"
                        />
                      </td>
                      <td>
                        <input
                          aria-label="Reason"
                          type="text"
                          value={row.reason}
                          onChange={(e) =>
                            updateTdsRow(i, "reason", e.target.value)
                          }
                          className="w-full border-0 outline-none text-xs"
                          placeholder="Reason"
                          data-ocid="returns.gstr7.reason_input"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="flex gap-3 mt-4">
              <Button
                variant="outline"
                onClick={() =>
                  setTdsRows((p) => [
                    ...p,
                    {
                      deductorGSTIN: "",
                      deducteeGSTIN: "",
                      contractValue: "",
                      tdsRate: "2",
                      cgst: "",
                      sgst: "",
                      igst: "",
                      reason: "",
                    },
                  ])
                }
                className="text-xs"
                data-ocid="returns.gstr7.add_row_button"
              >
                <Plus size={12} className="mr-1" /> Add Row
              </Button>
              <Button
                onClick={() => handleSpecialSubmit("GSTR-7")}
                className="bg-gov-teal text-white text-sm"
                data-ocid="returns.gstr7.save_button"
              >
                <Save size={14} className="mr-1" /> Save Draft
              </Button>
              <Button
                onClick={() =>
                  toast.success(
                    `GSTR-7 filed! ARN: AA07${Math.random().toString().slice(2, 10)}`,
                  )
                }
                className="bg-gov-accent text-white text-sm"
                data-ocid="returns.gstr7.submit_button"
              >
                <Send size={14} className="mr-1" /> File GSTR-7
              </Button>
            </div>
          </SectionCard>
        </TabsContent>

        {/* GSTR-8: TCS */}
        <TabsContent value="GSTR8">
          <SectionCard title="GSTR-8 - TCS Return (Tax Collected at Source)">
            <div className="bg-blue-50 border border-blue-200 rounded p-3 text-xs text-blue-700 mb-4">
              <strong>GSTR-8</strong> is filed by e-commerce operators who
              collect TCS at 1% on net taxable supplies made through their
              platform.
            </div>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>E-Commerce GSTIN</th>
                  <th>Month</th>
                  <th>Net Taxable Supplies (₹)</th>
                  <th>TCS Rate (%)</th>
                  <th>TCS Collected (₹)</th>
                </tr>
              </thead>
              <tbody>
                {tcsRows.map((row, i) => {
                  return (
                    <tr key={row.ecomGSTIN + row.month + String(i)}>
                      <td>
                        <input
                          aria-label="E-Commerce GSTIN"
                          type="text"
                          value={row.ecomGSTIN}
                          onChange={(e) =>
                            updateTcsRow(i, "ecomGSTIN", e.target.value)
                          }
                          className="w-full border-0 outline-none text-xs font-mono"
                          placeholder="GSTIN"
                          data-ocid="returns.gstr8.ecom_input"
                        />
                      </td>
                      <td>
                        <select
                          aria-label="Month"
                          value={row.month}
                          onChange={(e) =>
                            updateTcsRow(i, "month", e.target.value)
                          }
                          className="border-0 outline-none text-xs"
                          data-ocid="returns.gstr8.month_select"
                        >
                          {months.map((m) => (
                            <option key={m}>{m}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <input
                          aria-label="Net supplies"
                          type="number"
                          value={row.netSupplies}
                          onChange={(e) =>
                            updateTcsRow(i, "netSupplies", e.target.value)
                          }
                          className="w-full border-0 outline-none text-sm"
                          placeholder="0"
                          data-ocid="returns.gstr8.supplies_input"
                        />
                      </td>
                      <td>
                        <select
                          aria-label="TCS Rate"
                          value={row.tcsRate}
                          onChange={(e) =>
                            updateTcsRow(i, "tcsRate", e.target.value)
                          }
                          className="border-0 outline-none text-xs"
                          data-ocid="returns.gstr8.rate_select"
                        >
                          <option value="1">1%</option>
                          <option value="0.5">0.5%</option>
                        </select>
                      </td>
                      <td>
                        <input
                          aria-label="TCS collected"
                          type="number"
                          value={row.tcsCollected}
                          onChange={(e) =>
                            updateTcsRow(i, "tcsCollected", e.target.value)
                          }
                          className="w-full border-0 outline-none text-sm"
                          placeholder="0"
                          data-ocid="returns.gstr8.tcs_input"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="flex gap-3 mt-4">
              <Button
                onClick={() => handleSpecialSubmit("GSTR-8")}
                className="bg-gov-teal text-white text-sm"
                data-ocid="returns.gstr8.save_button"
              >
                <Save size={14} className="mr-1" /> Save Draft
              </Button>
              <Button
                onClick={() =>
                  toast.success(
                    `GSTR-8 filed! ARN: AA07${Math.random().toString().slice(2, 10)}`,
                  )
                }
                className="bg-gov-accent text-white text-sm"
                data-ocid="returns.gstr8.submit_button"
              >
                <Send size={14} className="mr-1" /> File GSTR-8
              </Button>
            </div>
          </SectionCard>
        </TabsContent>

        {/* GSTR-10: Final Return */}
        <TabsContent value="GSTR10">
          <SectionCard title="GSTR-10 - Final Return (Post Registration Cancellation)">
            <div className="bg-red-50 border border-red-200 rounded p-3 text-xs text-red-700 mb-4">
              <strong>GSTR-10</strong> must be filed within 3 months of
              cancellation of GST registration. This is a one-time return.
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  className="text-xs font-semibold text-gov-text block mb-1"
                  htmlFor="gstr10-reason"
                >
                  Reason for Cancellation{" "}
                  <span className="text-red-500">*</span>
                </label>
                <select
                  id="gstr10-reason"
                  value={gstr10.reasonForCancellation}
                  onChange={(e) =>
                    setGstr10({
                      ...gstr10,
                      reasonForCancellation: e.target.value,
                    })
                  }
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="returns.gstr10.reason_select"
                >
                  <option value="">-- Select --</option>
                  <option>Business discontinued</option>
                  <option>Transfer/merger</option>
                  <option>Change in constitution</option>
                  <option>Turnover below threshold</option>
                  <option>Others</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="return-1-effective-date-of-ca"
                  className="text-xs font-semibold text-gov-text block mb-1"
                >
                  Effective Date of Cancellation
                </label>
                <input
                  id="gstr10-date"
                  type="date"
                  value={gstr10.effectiveDate}
                  onChange={(e) =>
                    setGstr10({ ...gstr10, effectiveDate: e.target.value })
                  }
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="returns.gstr10.date_input"
                />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-xs font-semibold text-gov-navy mb-2">
                Stock Details on Cancellation Date
              </p>
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>Tax Type</th>
                    <th>ITC to be Reversed (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      ["stockIGST", "IGST"],
                      ["stockCGST", "CGST"],
                      ["stockSGST", "SGST"],
                    ] as const
                  ).map(([key, label]) => (
                    <tr key={key}>
                      <td>{label}</td>
                      <td>
                        <input
                          aria-label={label}
                          type="number"
                          value={gstr10[key]}
                          onChange={(e) =>
                            setGstr10({ ...gstr10, [key]: e.target.value })
                          }
                          className="w-full border-0 outline-none text-sm"
                          placeholder="0"
                          data-ocid={`returns.gstr10.${key}_input`}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex gap-3 mt-4">
              <Button
                onClick={() =>
                  toast.success(
                    `GSTR-10 filed! ARN: AA07${Math.random().toString().slice(2, 10)}`,
                  )
                }
                className="bg-gov-accent text-white text-sm"
                data-ocid="returns.gstr10.submit_button"
              >
                <Send size={14} className="mr-1" /> File GSTR-10 (Final Return)
              </Button>
            </div>
          </SectionCard>
        </TabsContent>

        {/* GSTR-11: UIN */}
        <TabsContent value="GSTR11">
          <SectionCard title="GSTR-11 - Inward Supplies Statement for UIN Holders">
            <div className="bg-blue-50 border border-blue-200 rounded p-3 text-xs text-blue-700 mb-4">
              <strong>GSTR-11</strong> is filed by UIN holders (foreign
              embassies, UN bodies) to claim refund of GST paid on inward
              supplies.
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  key: "uinNo",
                  label: "UIN Number",
                  id: "g11-uin",
                  type: "text",
                  placeholder: "e.g., 0007UN00XXXXX1Z2",
                  required: true,
                },
                {
                  key: "supplierGSTIN",
                  label: "Supplier GSTIN",
                  id: "g11-sup",
                  type: "text",
                  placeholder: "Supplier GSTIN",
                  required: false,
                },
                {
                  key: "invoiceNo",
                  label: "Invoice Number",
                  id: "g11-inv",
                  type: "text",
                  placeholder: "Invoice No.",
                  required: false,
                },
                {
                  key: "invoiceDate",
                  label: "Invoice Date",
                  id: "g11-date",
                  type: "date",
                  placeholder: "",
                  required: false,
                },
                {
                  key: "taxableValue",
                  label: "Taxable Value (₹)",
                  id: "g11-val",
                  type: "number",
                  placeholder: "0",
                  required: false,
                },
                {
                  key: "igst",
                  label: "IGST (₹)",
                  id: "g11-igst",
                  type: "number",
                  placeholder: "0",
                  required: false,
                },
              ].map((f) => (
                <div key={f.key}>
                  <label
                    htmlFor={f.id}
                    className="text-xs font-semibold text-gov-text block mb-1"
                  >
                    {f.label}{" "}
                    {f.required && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    id={f.id}
                    type={f.type}
                    value={gstr11[f.key as keyof typeof gstr11]}
                    onChange={(e) =>
                      setGstr11({ ...gstr11, [f.key]: e.target.value })
                    }
                    placeholder={f.placeholder}
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    data-ocid={`returns.gstr11.${f.key}_input`}
                  />
                </div>
              ))}
              <div>
                <label
                  htmlFor="g11-month"
                  className="text-xs font-semibold text-gov-text block mb-1"
                >
                  Month
                </label>
                <select
                  id="g11-month"
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="returns.gstr11.month_select"
                >
                  {months.map((m) => (
                    <option key={m}>{m} 2024</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <Button
                onClick={() => handleSpecialSubmit("GSTR-11")}
                className="bg-gov-teal text-white text-sm"
                data-ocid="returns.gstr11.save_button"
              >
                <Save size={14} className="mr-1" /> Save Draft
              </Button>
              <Button
                onClick={() =>
                  toast.success(
                    `GSTR-11 filed! ARN: AA07${Math.random().toString().slice(2, 10)}`,
                  )
                }
                className="bg-gov-accent text-white text-sm"
                data-ocid="returns.gstr11.submit_button"
              >
                <Send size={14} className="mr-1" /> File GSTR-11
              </Button>
            </div>
          </SectionCard>
        </TabsContent>

        {/* GSTR-9C */}
        <TabsContent value="GSTR9C">
          <SectionCard title="GSTR-9C - Reconciliation Statement">
            <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs text-yellow-800 mb-4">
              <strong>GSTR-9C</strong> is an auditor-certified reconciliation
              statement. Applicable for taxpayers with turnover above ₹2 Crore.
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/gstr9c"
                className="flex items-center gap-2 bg-gov-accent text-white px-4 py-2 rounded text-sm hover:bg-gov-blue"
                data-ocid="returns.gstr9c.go_button"
              >
                <ExternalLink size={14} /> Open GSTR-9C Filing Form
              </Link>
              <span className="text-xs text-gov-muted">
                Full reconciliation statement with multi-part form
              </span>
            </div>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
