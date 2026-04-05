import PageTitle from "@/components/common/PageTitle";
import { CheckCircle, Download, Info } from "lucide-react";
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

const mockData = [
  {
    gstin: "27AABCU9603R1ZX",
    name: "Tech Solutions Pvt Ltd",
    docType: "Invoice",
    docNo: "TS/2024/001",
    date: "05-Aug-2024",
    igst: 0,
    cgst: 13500,
    sgst: 13500,
    eligible: "Eligible",
    action: "ITC Available",
  },
  {
    gstin: "29AABCU9603R1ZY",
    name: "Infra Corp Ltd",
    docType: "Invoice",
    docNo: "IC/2024/045",
    date: "10-Aug-2024",
    igst: 14400,
    cgst: 0,
    sgst: 0,
    eligible: "Eligible",
    action: "ITC Available",
  },
  {
    gstin: "27AABCU9603R1ZZ",
    name: "Supplies India",
    docType: "Invoice",
    docNo: "SI/INV/789",
    date: "12-Aug-2024",
    igst: 0,
    cgst: 4050,
    sgst: 4050,
    eligible: "Ineligible",
    action: "Block - Sec 17(5)",
  },
  {
    gstin: "06AABCU9603R1ZM",
    name: "Haryana Trading Co",
    docType: "Invoice",
    docNo: "HT/2024/321",
    date: "15-Aug-2024",
    igst: 36000,
    cgst: 0,
    sgst: 0,
    eligible: "Eligible",
    action: "ITC Available",
  },
  {
    gstin: "19AABCU9603R1ZK",
    name: "West Bengal Enterprises",
    docType: "Invoice",
    docNo: "WBE/2024/056",
    date: "18-Aug-2024",
    igst: 17100,
    cgst: 0,
    sgst: 0,
    eligible: "Eligible",
    action: "ITC Available",
  },
  {
    gstin: "27AABCU9603R1ZX",
    name: "Tech Solutions Pvt Ltd",
    docType: "Credit Note",
    docNo: "CN/2024/001",
    date: "10-Aug-2024",
    igst: 0,
    cgst: -1350,
    sgst: -1350,
    eligible: "Eligible",
    action: "ITC Reversal",
  },
];

export default function GSTR2BPage() {
  const [month, setMonth] = useState("8");
  const [year, setYear] = useState("2024");
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? mockData : mockData.filter((r) => r.eligible === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle title="GSTR-2B" subtitle="Static Auto-Drafted ITC Statement" />

      <div className="flex items-center gap-2 mb-4 p-3 bg-green-50 border border-green-200 rounded-sm text-sm text-green-800">
        <CheckCircle size={16} className="flex-shrink-0" />
        GSTR-2B is a static statement generated on the 14th of every month. It
        reflects ITC available based on GSTR-1 filed by suppliers till the
        cut-off date.
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-sm p-3 mb-4 text-xs text-amber-800">
        <strong>Cut-off Date:</strong> Invoices in GSTR-1/IFF filed by suppliers
        between 14-Jul-2024 to 13-Aug-2024 are included in GSTR-2B for August
        2024.
      </div>

      {/* Period + Actions */}
      <div className="bg-white border border-gov-border shadow-xs rounded-sm p-4 mb-4 flex flex-wrap gap-4 items-end">
        <div>
          <label
            htmlFor="field-13"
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
            htmlFor="field-14"
            className="block text-xs font-medium text-gov-text mb-1"
          >
            Financial Year
          </label>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="border border-gov-border rounded px-3 py-1.5 text-sm"
          >
            {["2024", "2023", "2022"].map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 bg-gov-accent text-white px-4 py-1.5 rounded text-sm hover:bg-blue-700"
        >
          View Statement
        </button>
        <button
          type="button"
          className="flex items-center gap-2 border border-gov-border px-4 py-1.5 rounded text-sm hover:bg-gov-light"
        >
          <Download size={14} /> Download Excel
        </button>
        <button
          type="button"
          className="flex items-center gap-2 border border-gov-border px-4 py-1.5 rounded text-sm hover:bg-gov-light"
        >
          <Download size={14} /> Download PDF
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {[
          {
            label: "Total ITC Available",
            value: "₹83,550",
            color: "text-green-700",
            bg: "bg-green-50",
          },
          {
            label: "ITC Eligible",
            value: "₹75,450",
            color: "text-blue-700",
            bg: "bg-blue-50",
          },
          {
            label: "ITC Ineligible (Sec 17(5))",
            value: "₹8,100",
            color: "text-red-600",
            bg: "bg-red-50",
          },
          {
            label: "ITC Reversed",
            value: "₹2,700",
            color: "text-orange-700",
            bg: "bg-orange-50",
          },
        ].map((c) => (
          <div
            key={c.label}
            className={`border border-gov-border shadow-xs rounded-sm p-3 text-center ${c.bg}`}
          >
            <div className={`text-lg font-bold ${c.color}`}>{c.value}</div>
            <div className="text-xs text-gov-muted mt-1">{c.label}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="bg-white border border-gov-border shadow-xs rounded-sm">
        <div
          className="flex items-center justify-between px-4 py-3 border-b border-gov-border"
          style={{ backgroundColor: "#0B6FA6" }}
        >
          <h2 className="text-white font-semibold text-sm">
            ITC Statement Details
          </h2>
          <div className="flex gap-1">
            {["All", "Eligible", "Ineligible"].map((f) => (
              <button
                type="button"
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded text-xs font-medium ${
                  filter === f
                    ? "bg-white text-gov-navy"
                    : "text-white hover:bg-white/10"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="gov-table">
            <thead>
              <tr>
                <th>#</th>
                <th>GSTIN of Supplier</th>
                <th>Trade Name</th>
                <th>Doc Type</th>
                <th>Doc No.</th>
                <th>Date</th>
                <th>IGST (₹)</th>
                <th>CGST (₹)</th>
                <th>SGST (₹)</th>
                <th>Eligibility</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <tr key={r.docNo}>
                  <td>{i + 1}</td>
                  <td className="font-mono text-xs">{r.gstin}</td>
                  <td>{r.name}</td>
                  <td>{r.docType}</td>
                  <td className="text-gov-accent">{r.docNo}</td>
                  <td>{r.date}</td>
                  <td className="text-right">
                    {r.igst ? r.igst.toLocaleString("en-IN") : "-"}
                  </td>
                  <td className="text-right">
                    {r.cgst ? Math.abs(r.cgst).toLocaleString("en-IN") : "-"}
                  </td>
                  <td className="text-right">
                    {r.sgst ? Math.abs(r.sgst).toLocaleString("en-IN") : "-"}
                  </td>
                  <td>
                    <span
                      className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                        r.eligible === "Eligible"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {r.eligible}
                    </span>
                  </td>
                  <td className="text-xs text-gov-muted">{r.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
