import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

const mockInward = [
  {
    inv: "SINV-001",
    date: "2024-01-03",
    gstin: "27AAPFU0939F1ZV",
    name: "ABC Suppliers Ltd",
    taxable: 80000,
    igst: 14400,
    cgst: 0,
    sgst: 0,
    itcEligible: true,
    itcClaimed: 14400,
  },
  {
    inv: "SINV-002",
    date: "2024-01-08",
    gstin: "29AABCT1332L1ZD",
    name: "XYZ Raw Materials",
    taxable: 120000,
    igst: 0,
    cgst: 10800,
    sgst: 10800,
    itcEligible: true,
    itcClaimed: 21600,
  },
  {
    inv: "SINV-003",
    date: "2024-01-12",
    gstin: "06BZAHM6385P6Z2",
    name: "Capital Equipment Co",
    taxable: 500000,
    igst: 90000,
    cgst: 0,
    sgst: 0,
    itcEligible: false,
    itcClaimed: 0,
  },
  {
    inv: "SINV-004",
    date: "2024-01-20",
    gstin: "07AADCM6781E1ZW",
    name: "Office Supplies",
    taxable: 10000,
    igst: 0,
    cgst: 900,
    sgst: 900,
    itcEligible: true,
    itcClaimed: 1800,
  },
];

export default function InwardSuppliesPage() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All"
      ? mockInward
      : filter === "Eligible"
        ? mockInward.filter((r) => r.itcEligible)
        : mockInward.filter((r) => !r.itcEligible);
  const totals = filtered.reduce(
    (acc, r) => ({
      taxable: acc.taxable + r.taxable,
      igst: acc.igst + r.igst,
      cgst: acc.cgst + r.cgst,
      sgst: acc.sgst + r.sgst,
      itcClaimed: acc.itcClaimed + r.itcClaimed,
    }),
    { taxable: 0, igst: 0, cgst: 0, sgst: 0, itcClaimed: 0 },
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="Inward Supplies Register"
          subtitle="Register of all inward supplies (Purchases) with ITC details"
        />

        <div className="grid grid-cols-4 gap-3 mb-4">
          {[
            {
              label: "Total Purchases",
              val: `₹${totals.taxable.toLocaleString()}`,
            },
            {
              label: "Total GST Paid",
              val: `₹${(totals.igst + totals.cgst + totals.sgst).toLocaleString()}`,
            },
            {
              label: "ITC Available",
              val: `₹${totals.itcClaimed.toLocaleString()}`,
              green: true,
            },
            {
              label: "ITC Ineligible",
              val: `₹${(totals.igst + totals.cgst + totals.sgst - totals.itcClaimed).toLocaleString()}`,
              red: true,
            },
          ].map((s) => (
            <div
              key={s.label}
              className={`bg-white border rounded p-3 shadow-sm text-center ${
                s.green
                  ? "border-green-300"
                  : s.red
                    ? "border-red-300"
                    : "border-gray-200"
              }`}
            >
              <div className="text-xs text-gray-500">{s.label}</div>
              <div
                className={`font-bold mt-1 ${s.green ? "text-green-600" : s.red ? "text-red-600" : "text-gov-navy"}`}
              >
                {s.val}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold flex justify-between items-center">
            <span>Inward Supplies Register</span>
            <button
              type="button"
              onClick={() => toast.success("Exported to Excel (mock)")}
              className="bg-gov-gold text-gov-navy text-xs px-3 py-1 rounded font-bold"
            >
              Export
            </button>
          </div>
          <div className="p-3 flex gap-3 border-b border-gray-200">
            <select
              className="border border-gray-300 rounded px-2 py-1.5 text-sm"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>Eligible</option>
              <option>Ineligible</option>
            </select>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gov-light">
                {[
                  "Invoice No",
                  "Date",
                  "Supplier GSTIN",
                  "Supplier Name",
                  "Taxable (₹)",
                  "IGST (₹)",
                  "CGST (₹)",
                  "SGST (₹)",
                  "ITC Eligible",
                  "ITC Claimed (₹)",
                ].map((h) => (
                  <th
                    key={h}
                    className="border border-gray-300 px-2 py-2 text-left"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <tr
                  key={r.inv}
                  className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="border border-gray-200 px-2 py-1.5 text-blue-700 font-medium">
                    {r.inv}
                  </td>
                  <td className="border border-gray-200 px-2 py-1.5">
                    {r.date}
                  </td>
                  <td className="border border-gray-200 px-2 py-1.5 font-mono">
                    {r.gstin}
                  </td>
                  <td className="border border-gray-200 px-2 py-1.5">
                    {r.name}
                  </td>
                  <td className="border border-gray-200 px-2 py-1.5 text-right">
                    {r.taxable.toLocaleString()}
                  </td>
                  <td className="border border-gray-200 px-2 py-1.5 text-right">
                    {r.igst.toLocaleString()}
                  </td>
                  <td className="border border-gray-200 px-2 py-1.5 text-right">
                    {r.cgst.toLocaleString()}
                  </td>
                  <td className="border border-gray-200 px-2 py-1.5 text-right">
                    {r.sgst.toLocaleString()}
                  </td>
                  <td className="border border-gray-200 px-2 py-1.5 text-center">
                    <span
                      className={`px-1.5 py-0.5 rounded ${r.itcEligible ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}
                    >
                      {r.itcEligible ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="border border-gray-200 px-2 py-1.5 text-right font-medium text-green-700">
                    {r.itcClaimed.toLocaleString()}
                  </td>
                </tr>
              ))}
              <tr className="font-bold bg-gov-light">
                <td colSpan={4} className="border border-gray-200 px-2 py-2">
                  Total
                </td>
                <td className="border border-gray-200 px-2 py-2 text-right">
                  {totals.taxable.toLocaleString()}
                </td>
                <td className="border border-gray-200 px-2 py-2 text-right">
                  {totals.igst.toLocaleString()}
                </td>
                <td className="border border-gray-200 px-2 py-2 text-right">
                  {totals.cgst.toLocaleString()}
                </td>
                <td className="border border-gray-200 px-2 py-2 text-right">
                  {totals.sgst.toLocaleString()}
                </td>
                <td className="border border-gray-200 px-2 py-2" />
                <td className="border border-gray-200 px-2 py-2 text-right text-green-700">
                  {totals.itcClaimed.toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
