import PageTitle from "@/components/common/PageTitle";
import { Download, Filter } from "lucide-react";
import { useState } from "react";

type MatchStatus = "Matched" | "Mismatched" | "Missing in 2A" | "Excess in 2A";

const mockData: Array<{
  invNo: string;
  supplierGstin: string;
  supplierName: string;
  gstr1: number;
  gstr2a: number;
  diff: number;
  status: MatchStatus;
}> = [
  {
    invNo: "TS/2024/001",
    supplierGstin: "27AABCU9603R1ZX",
    supplierName: "Tech Solutions",
    gstr1: 27000,
    gstr2a: 27000,
    diff: 0,
    status: "Matched",
  },
  {
    invNo: "IC/2024/045",
    supplierGstin: "29AABCU9603R1ZY",
    supplierName: "Infra Corp",
    gstr1: 14400,
    gstr2a: 0,
    diff: -14400,
    status: "Missing in 2A",
  },
  {
    invNo: "SI/INV/789",
    supplierGstin: "27AABCU9603R1ZZ",
    supplierName: "Supplies India",
    gstr1: 8100,
    gstr2a: 8100,
    diff: 0,
    status: "Matched",
  },
  {
    invNo: "HT/2024/321",
    supplierGstin: "06AABCU9603R1ZM",
    supplierName: "Haryana Trading",
    gstr1: 36000,
    gstr2a: 38000,
    diff: 2000,
    status: "Mismatched",
  },
  {
    invNo: "WBE/2024/056",
    supplierGstin: "19AABCU9603R1ZK",
    supplierName: "WB Enterprises",
    gstr1: 17100,
    gstr2a: 17100,
    diff: 0,
    status: "Matched",
  },
  {
    invNo: "MM/2024/100",
    supplierGstin: "27AABCU9603R1ZA",
    supplierName: "Mumbai Materials",
    gstr1: 0,
    gstr2a: 12150,
    diff: 12150,
    status: "Excess in 2A",
  },
  {
    invNo: "KG/2024/203",
    supplierGstin: "32AABCU9603R1ZB",
    supplierName: "Kerala Goods",
    gstr1: 21600,
    gstr2a: 21600,
    diff: 0,
    status: "Matched",
  },
  {
    invNo: "RW/2024/567",
    supplierGstin: "08AABCU9603R1ZC",
    supplierName: "Rajasthan Wholesale",
    gstr1: 9900,
    gstr2a: 0,
    diff: -9900,
    status: "Missing in 2A",
  },
  {
    invNo: "TNT/2024/890",
    supplierGstin: "33AABCU9603R1ZD",
    supplierName: "Tamil Nadu Traders",
    gstr1: 32400,
    gstr2a: 32400,
    diff: 0,
    status: "Matched",
  },
  {
    invNo: "PAP/2024/112",
    supplierGstin: "27AABCU9603R1ZE",
    supplierName: "Pune Auto Parts",
    gstr1: 8200,
    gstr2a: 6200,
    diff: -2000,
    status: "Mismatched",
  },
];

const statusStyle: Record<MatchStatus, string> = {
  Matched: "bg-green-100 text-green-700",
  Mismatched: "bg-yellow-100 text-yellow-700",
  "Missing in 2A": "bg-red-100 text-red-600",
  "Excess in 2A": "bg-blue-100 text-blue-700",
};

export default function MatchMismatchPage() {
  const [period, setPeriod] = useState("08/2024");
  const [filter, setFilter] = useState<"All" | MatchStatus>("All");

  const filtered =
    filter === "All" ? mockData : mockData.filter((r) => r.status === filter);

  const matched = mockData
    .filter((r) => r.status === "Matched")
    .reduce((s, r) => s + r.gstr1, 0);
  const mismatched = mockData
    .filter((r) => r.status === "Mismatched")
    .reduce((s, r) => s + Math.abs(r.diff), 0);
  const missing = mockData
    .filter((r) => r.status === "Missing in 2A")
    .reduce((s, r) => s + Math.abs(r.diff), 0);
  const excess = mockData
    .filter((r) => r.status === "Excess in 2A")
    .reduce((s, r) => s + r.diff, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="ITC Match / Mismatch Report"
        subtitle="Reconcile inward supplies between your books and GSTR-2A"
      />

      {/* Period */}
      <div className="bg-white border border-gov-border shadow-xs rounded-sm p-4 mb-4 flex flex-wrap gap-4 items-end">
        <div>
          <label
            htmlFor="field-29"
            className="block text-xs font-medium text-gov-text mb-1"
          >
            Tax Period (MM/YYYY)
          </label>
          <input
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="border border-gov-border rounded px-3 py-1.5 text-sm"
            placeholder="08/2024"
          />
        </div>
        <button
          type="button"
          className="bg-gov-accent text-white px-4 py-1.5 rounded text-sm hover:bg-blue-700"
        >
          Generate Report
        </button>
        <button
          type="button"
          className="flex items-center gap-2 border border-gov-border px-4 py-1.5 rounded text-sm hover:bg-gov-light"
        >
          <Download size={14} /> Export Excel
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {[
          {
            label: "Matched",
            value: `₹${matched.toLocaleString("en-IN")}`,
            count: mockData.filter((r) => r.status === "Matched").length,
            color: "text-green-700",
            bg: "bg-green-50 border-green-200",
          },
          {
            label: "Mismatched",
            value: `₹${mismatched.toLocaleString("en-IN")}`,
            count: mockData.filter((r) => r.status === "Mismatched").length,
            color: "text-yellow-700",
            bg: "bg-yellow-50 border-yellow-200",
          },
          {
            label: "Missing in GSTR-2A",
            value: `₹${missing.toLocaleString("en-IN")}`,
            count: mockData.filter((r) => r.status === "Missing in 2A").length,
            color: "text-red-600",
            bg: "bg-red-50 border-red-200",
          },
          {
            label: "Excess in GSTR-2A",
            value: `₹${excess.toLocaleString("en-IN")}`,
            count: mockData.filter((r) => r.status === "Excess in 2A").length,
            color: "text-blue-700",
            bg: "bg-blue-50 border-blue-200",
          },
        ].map((c) => (
          <div
            key={c.label}
            className={`border rounded-sm p-3 text-center ${c.bg}`}
          >
            <div className={`text-lg font-bold ${c.color}`}>{c.value}</div>
            <div className="text-xs text-gov-muted">{c.label}</div>
            <div className={`text-xs font-medium ${c.color}`}>
              {c.count} invoices
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-gov-border shadow-xs rounded-sm">
        <div
          className="flex items-center justify-between px-4 py-3 border-b border-gov-border"
          style={{ backgroundColor: "#0B6FA6" }}
        >
          <h2 className="text-white font-semibold text-sm">
            Detailed Report - {period}
          </h2>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-white" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as typeof filter)}
              className="text-xs bg-white/20 text-white border border-white/30 rounded px-2 py-1"
            >
              <option value="All">All</option>
              <option value="Matched">Matched</option>
              <option value="Mismatched">Mismatched</option>
              <option value="Missing in 2A">Missing in 2A</option>
              <option value="Excess in 2A">Excess in 2A</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="gov-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Invoice No.</th>
                <th>Supplier GSTIN</th>
                <th>Supplier Name</th>
                <th>In GSTR-3B (₹)</th>
                <th>In GSTR-2A (₹)</th>
                <th>Difference (₹)</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <tr key={r.invNo}>
                  <td>{i + 1}</td>
                  <td className="text-gov-accent">{r.invNo}</td>
                  <td className="font-mono text-xs">{r.supplierGstin}</td>
                  <td>{r.supplierName}</td>
                  <td className="text-right">
                    {r.gstr1 ? r.gstr1.toLocaleString("en-IN") : "-"}
                  </td>
                  <td className="text-right">
                    {r.gstr2a ? r.gstr2a.toLocaleString("en-IN") : "-"}
                  </td>
                  <td
                    className={`text-right font-medium ${r.diff < 0 ? "text-red-600" : r.diff > 0 ? "text-blue-600" : "text-green-600"}`}
                  >
                    {r.diff === 0
                      ? "-"
                      : (r.diff > 0 ? "+" : "") +
                        r.diff.toLocaleString("en-IN")}
                  </td>
                  <td>
                    <span
                      className={`px-1.5 py-0.5 rounded text-xs font-medium ${statusStyle[r.status]}`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td>
                    {r.status !== "Matched" && (
                      <div className="flex gap-1">
                        <button
                          type="button"
                          className="text-xs text-green-600 hover:underline"
                        >
                          Accept
                        </button>
                        <button
                          type="button"
                          className="text-xs text-red-600 hover:underline"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
