import PageTitle from "@/components/common/PageTitle";
import { Download, Info, RefreshCw } from "lucide-react";
import { useState } from "react";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const b2bData = [
  {
    gstin: "27AABCU9603R1ZX",
    name: "Tech Solutions Pvt Ltd",
    invNo: "TS/2024/001",
    date: "05-Aug-2024",
    taxable: 150000,
    igst: 0,
    cgst: 13500,
    sgst: 13500,
    cess: 0,
  },
  {
    gstin: "29AABCU9603R1ZY",
    name: "Infra Corp Ltd",
    invNo: "IC/2024/045",
    date: "10-Aug-2024",
    taxable: 80000,
    igst: 14400,
    cgst: 0,
    sgst: 0,
    cess: 0,
  },
  {
    gstin: "27AABCU9603R1ZZ",
    name: "Supplies India",
    invNo: "SI/INV/789",
    date: "12-Aug-2024",
    taxable: 45000,
    igst: 0,
    cgst: 4050,
    sgst: 4050,
    cess: 0,
  },
  {
    gstin: "06AABCU9603R1ZM",
    name: "Haryana Trading Co",
    invNo: "HT/2024/321",
    date: "15-Aug-2024",
    taxable: 200000,
    igst: 36000,
    cgst: 0,
    sgst: 0,
    cess: 0,
  },
  {
    gstin: "19AABCU9603R1ZK",
    name: "West Bengal Enterprises",
    invNo: "WBE/2024/056",
    date: "18-Aug-2024",
    taxable: 95000,
    igst: 17100,
    cgst: 0,
    sgst: 0,
    cess: 0,
  },
  {
    gstin: "27AABCU9603R1ZA",
    name: "Mumbai Materials",
    invNo: "MM/2024/100",
    date: "20-Aug-2024",
    taxable: 67500,
    igst: 0,
    cgst: 6075,
    sgst: 6075,
    cess: 0,
  },
  {
    gstin: "32AABCU9603R1ZB",
    name: "Kerala Goods Pvt Ltd",
    invNo: "KG/2024/203",
    date: "22-Aug-2024",
    taxable: 120000,
    igst: 0,
    cgst: 10800,
    sgst: 10800,
    cess: 0,
  },
  {
    gstin: "08AABCU9603R1ZC",
    name: "Rajasthan Wholesale",
    invNo: "RW/2024/567",
    date: "25-Aug-2024",
    taxable: 55000,
    igst: 9900,
    cgst: 0,
    sgst: 0,
    cess: 0,
  },
  {
    gstin: "33AABCU9603R1ZD",
    name: "Tamil Nadu Traders",
    invNo: "TNT/2024/890",
    date: "27-Aug-2024",
    taxable: 180000,
    igst: 0,
    cgst: 16200,
    sgst: 16200,
    cess: 0,
  },
  {
    gstin: "27AABCU9603R1ZE",
    name: "Pune Auto Parts",
    invNo: "PAP/2024/112",
    date: "28-Aug-2024",
    taxable: 35000,
    igst: 0,
    cgst: 2100,
    sgst: 2100,
    cess: 1750,
  },
];

const cdnData = [
  {
    gstin: "27AABCU9603R1ZX",
    name: "Tech Solutions Pvt Ltd",
    docNo: "CN/2024/001",
    type: "Credit Note",
    date: "10-Aug-2024",
    taxable: -15000,
    igst: 0,
    cgst: -1350,
    sgst: -1350,
  },
  {
    gstin: "29AABCU9603R1ZY",
    name: "Infra Corp Ltd",
    docNo: "DN/2024/002",
    type: "Debit Note",
    date: "15-Aug-2024",
    taxable: 8000,
    igst: 1440,
    cgst: 0,
    sgst: 0,
  },
];

type TabKey = "b2b" | "cdn" | "isd" | "impg" | "imps";

export default function GSTR2APage() {
  const [tab, setTab] = useState<TabKey>("b2b");
  const [month, setMonth] = useState("8");
  const [year, setYear] = useState("2024");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "b2b", label: "B2B Invoices" },
    { key: "cdn", label: "Credit/Debit Notes" },
    { key: "isd", label: "ISD Credits" },
    { key: "impg", label: "Import of Goods" },
    { key: "imps", label: "Import of Services" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="GSTR-2A"
        subtitle="Auto-Populated Inward Supply Statement (Read-only - based on counter-party filings)"
      />

      <div className="flex items-center gap-2 mb-4 p-3 bg-blue-50 border border-blue-200 rounded-sm text-sm text-blue-800">
        <Info size={16} className="flex-shrink-0" />
        GSTR-2A is a dynamic, auto-populated statement generated from GSTR-1
        filed by your suppliers. It is read-only and for reference only.
      </div>

      {/* Filters */}
      <div className="bg-white border border-gov-border shadow-xs rounded-sm p-4 mb-4 flex flex-wrap gap-4 items-end">
        <div>
          <label
            htmlFor="field-11"
            className="block text-xs font-medium text-gov-text mb-1"
          >
            Tax Period (Month)
          </label>
          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="border border-gov-border rounded px-3 py-1.5 text-sm"
          >
            {months.map((m, i) => (
              <option key={m} value={i + 1}>
                {m}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="field-12"
            className="block text-xs font-medium text-gov-text mb-1"
          >
            Financial Year
          </label>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="border border-gov-border rounded px-3 py-1.5 text-sm"
          >
            {["2024", "2023", "2022", "2021"].map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 bg-gov-accent text-white px-4 py-1.5 rounded text-sm hover:bg-blue-700"
        >
          <RefreshCw size={14} /> Refresh
        </button>
        <button
          type="button"
          className="flex items-center gap-2 border border-gov-border px-4 py-1.5 rounded text-sm hover:bg-gov-light"
        >
          <Download size={14} /> Download
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {[
          { label: "Total Suppliers", value: "10", color: "text-gov-navy" },
          { label: "Total Invoices", value: "10", color: "text-green-700" },
          {
            label: "Total Taxable Value",
            value: "₹10,27,500",
            color: "text-blue-700",
          },
          {
            label: "Total ITC Available",
            value: "₹1,85,850",
            color: "text-orange-700",
          },
        ].map((c) => (
          <div
            key={c.label}
            className="bg-white border border-gov-border shadow-xs rounded-sm p-3 text-center"
          >
            <div className={`text-lg font-bold ${c.color}`}>{c.value}</div>
            <div className="text-xs text-gov-muted mt-1">{c.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white border border-gov-border shadow-xs rounded-sm">
        <div className="flex border-b border-gov-border overflow-x-auto">
          {tabs.map((t) => (
            <button
              type="button"
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                tab === t.key
                  ? "border-gov-accent text-gov-accent"
                  : "border-transparent text-gov-muted hover:text-gov-navy"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          {tab === "b2b" && (
            <table className="gov-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>GSTIN of Supplier</th>
                  <th>Trade Name</th>
                  <th>Invoice No.</th>
                  <th>Invoice Date</th>
                  <th>Taxable Value (₹)</th>
                  <th>IGST (₹)</th>
                  <th>CGST (₹)</th>
                  <th>SGST (₹)</th>
                  <th>Cess (₹)</th>
                </tr>
              </thead>
              <tbody>
                {b2bData.map((r, i) => (
                  <tr key={r.invNo}>
                    <td>{i + 1}</td>
                    <td className="font-mono text-xs">{r.gstin}</td>
                    <td>{r.name}</td>
                    <td className="text-gov-accent">{r.invNo}</td>
                    <td>{r.date}</td>
                    <td className="text-right">
                      {r.taxable.toLocaleString("en-IN")}
                    </td>
                    <td className="text-right">{r.igst || "-"}</td>
                    <td className="text-right">{r.cgst || "-"}</td>
                    <td className="text-right">{r.sgst || "-"}</td>
                    <td className="text-right">{r.cess || "-"}</td>
                  </tr>
                ))}
                <tr className="bg-gov-light font-semibold text-xs">
                  <td colSpan={5} className="text-right">
                    TOTAL
                  </td>
                  <td className="text-right">
                    {b2bData
                      .reduce((s, r) => s + r.taxable, 0)
                      .toLocaleString("en-IN")}
                  </td>
                  <td className="text-right">
                    {b2bData
                      .reduce((s, r) => s + r.igst, 0)
                      .toLocaleString("en-IN")}
                  </td>
                  <td className="text-right">
                    {b2bData
                      .reduce((s, r) => s + r.cgst, 0)
                      .toLocaleString("en-IN")}
                  </td>
                  <td className="text-right">
                    {b2bData
                      .reduce((s, r) => s + r.sgst, 0)
                      .toLocaleString("en-IN")}
                  </td>
                  <td className="text-right">
                    {b2bData
                      .reduce((s, r) => s + r.cess, 0)
                      .toLocaleString("en-IN")}
                  </td>
                </tr>
              </tbody>
            </table>
          )}
          {tab === "cdn" && (
            <table className="gov-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>GSTIN of Supplier</th>
                  <th>Trade Name</th>
                  <th>Doc No.</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Taxable Value (₹)</th>
                  <th>IGST (₹)</th>
                  <th>CGST (₹)</th>
                  <th>SGST (₹)</th>
                </tr>
              </thead>
              <tbody>
                {cdnData.map((r, i) => (
                  <tr key={r.docNo}>
                    <td>{i + 1}</td>
                    <td className="font-mono text-xs">{r.gstin}</td>
                    <td>{r.name}</td>
                    <td className="text-gov-accent">{r.docNo}</td>
                    <td>
                      <span
                        className={`px-1.5 py-0.5 rounded text-xs font-medium ${r.type === "Credit Note" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}
                      >
                        {r.type}
                      </span>
                    </td>
                    <td>{r.date}</td>
                    <td className="text-right">
                      {r.taxable.toLocaleString("en-IN")}
                    </td>
                    <td className="text-right">{r.igst || "-"}</td>
                    <td className="text-right">{r.cgst || "-"}</td>
                    <td className="text-right">{r.sgst || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {(tab === "isd" || tab === "impg" || tab === "imps") && (
            <div className="p-8 text-center text-gov-muted">
              <Info size={32} className="mx-auto mb-3 text-gray-300" />
              <p className="text-sm">
                No records found for the selected period.
              </p>
              <p className="text-xs mt-1">
                Data will be auto-populated when suppliers file their returns.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
