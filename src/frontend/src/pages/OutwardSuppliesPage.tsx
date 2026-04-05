import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

const mockOutward = [
  {
    inv: "INV-001",
    date: "2024-01-05",
    gstin: "27AAPFU0939F1ZV",
    name: "ABC Pvt Ltd",
    type: "B2B",
    taxable: 100000,
    igst: 18000,
    cgst: 0,
    sgst: 0,
    total: 118000,
  },
  {
    inv: "INV-002",
    date: "2024-01-10",
    gstin: "",
    name: "Retail Customer",
    type: "B2C",
    taxable: 50000,
    igst: 0,
    cgst: 4500,
    sgst: 4500,
    total: 59000,
  },
  {
    inv: "INV-003",
    date: "2024-01-15",
    gstin: "29AABCT1332L1ZD",
    name: "XYZ Corp",
    type: "B2B",
    taxable: 200000,
    igst: 0,
    cgst: 18000,
    sgst: 18000,
    total: 236000,
  },
  {
    inv: "INV-004",
    date: "2024-01-18",
    gstin: "06BZAHM6385P6Z2",
    name: "Export Customer",
    type: "Export",
    taxable: 500000,
    igst: 0,
    cgst: 0,
    sgst: 0,
    total: 500000,
  },
  {
    inv: "INV-005",
    date: "2024-01-22",
    gstin: "07AADCM6781E1ZW",
    name: "PQR Industries",
    type: "B2B",
    taxable: 75000,
    igst: 13500,
    cgst: 0,
    sgst: 0,
    total: 88500,
  },
];

export default function OutwardSuppliesPage() {
  const [filter, setFilter] = useState("All");
  const [period, setPeriod] = useState("January 2024");
  const filtered =
    filter === "All"
      ? mockOutward
      : mockOutward.filter((r) => r.type === filter);
  const totals = filtered.reduce(
    (acc, r) => ({
      taxable: acc.taxable + r.taxable,
      igst: acc.igst + r.igst,
      cgst: acc.cgst + r.cgst,
      sgst: acc.sgst + r.sgst,
      total: acc.total + r.total,
    }),
    { taxable: 0, igst: 0, cgst: 0, sgst: 0, total: 0 },
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="Outward Supplies Register"
          subtitle="Register of all outward taxable supplies (Sales)"
        />

        <div className="grid grid-cols-5 gap-3 mb-4">
          {[
            { label: "Total Invoices", val: filtered.length },
            {
              label: "Total Taxable Value",
              val: `₹${totals.taxable.toLocaleString()}`,
            },
            { label: "Total IGST", val: `₹${totals.igst.toLocaleString()}` },
            {
              label: "Total CGST+SGST",
              val: `₹${(totals.cgst + totals.sgst).toLocaleString()}`,
            },
            { label: "Grand Total", val: `₹${totals.total.toLocaleString()}` },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-white border border-gray-200 rounded p-3 shadow-sm text-center"
            >
              <div className="text-xs text-gray-500">{s.label}</div>
              <div className="font-bold text-gov-navy mt-1">{s.val}</div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold flex justify-between items-center">
            <span>Outward Supplies - {period}</span>
            <button
              type="button"
              onClick={() => toast.success("Exported to Excel (mock)")}
              className="bg-gov-gold text-gov-navy text-xs px-3 py-1 rounded font-bold"
            >
              Export Excel
            </button>
          </div>
          <div className="p-3 flex gap-3 border-b border-gray-200">
            <select
              className="border border-gray-300 rounded px-2 py-1.5 text-sm"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              {["January 2024", "February 2024", "March 2024"].map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
            <select
              className="border border-gray-300 rounded px-2 py-1.5 text-sm"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>B2B</option>
              <option>B2C</option>
              <option>Export</option>
            </select>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gov-light">
                {[
                  "Invoice No",
                  "Date",
                  "Buyer GSTIN",
                  "Buyer Name",
                  "Type",
                  "Taxable (₹)",
                  "IGST (₹)",
                  "CGST (₹)",
                  "SGST (₹)",
                  "Total (₹)",
                  "Actions",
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
                    {r.gstin || "-"}
                  </td>
                  <td className="border border-gray-200 px-2 py-1.5">
                    {r.name}
                  </td>
                  <td className="border border-gray-200 px-2 py-1.5">
                    <span
                      className={`px-1.5 py-0.5 rounded text-xs ${
                        r.type === "B2B"
                          ? "bg-blue-100 text-blue-700"
                          : r.type === "Export"
                            ? "bg-purple-100 text-purple-700"
                            : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {r.type}
                    </span>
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
                  <td className="border border-gray-200 px-2 py-1.5 text-right font-bold">
                    {r.total.toLocaleString()}
                  </td>
                  <td className="border border-gray-200 px-2 py-1.5">
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => toast.info("View invoice")}
                        className="text-xs text-blue-600 hover:underline"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => toast.info("Print")}
                        className="text-xs text-gray-600 hover:underline"
                      >
                        Print
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              <tr className="font-bold bg-gov-light">
                <td className="border border-gray-200 px-2 py-2" colSpan={5}>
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
                <td className="border border-gray-200 px-2 py-2 text-right">
                  {totals.total.toLocaleString()}
                </td>
                <td className="border border-gray-200 px-2 py-2" />
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
