import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

const invoiceData = [
  {
    irn: "a5c12345678901234567890",
    date: "2024-01-15",
    buyer: "ABC Pvt Ltd",
    amount: 118000,
    status: "Active",
    type: "INV",
  },
  {
    irn: "b7d98765432109876543210",
    date: "2024-01-18",
    buyer: "XYZ Corp",
    amount: 59000,
    status: "Active",
    type: "INV",
  },
  {
    irn: "c9e11111222223333344444",
    date: "2024-01-20",
    buyer: "PQR Industries",
    amount: 236000,
    status: "Cancelled",
    type: "INV",
  },
  {
    irn: "d2f55555666667777788888",
    date: "2024-02-01",
    buyer: "MNO Traders",
    amount: 47200,
    status: "Active",
    type: "CRN",
  },
];

export default function EInvoiceReportsPage() {
  const [reportType, setReportType] = useState("summary");
  const [period, setPeriod] = useState("January 2024");

  const active = invoiceData.filter((i) => i.status === "Active").length;
  const cancelled = invoiceData.filter((i) => i.status === "Cancelled").length;
  const total = invoiceData.reduce(
    (a, r) => a + (r.status === "Active" ? r.amount : 0),
    0,
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="e-Invoice Reports"
          subtitle="Summary and detail reports for generated e-Invoices"
        />

        <div className="grid grid-cols-4 gap-4 mb-4">
          {[
            {
              label: "Total e-Invoices",
              val: invoiceData.length,
              color: "text-gov-navy",
            },
            { label: "Active IRNs", val: active, color: "text-green-600" },
            { label: "Cancelled IRNs", val: cancelled, color: "text-red-600" },
            {
              label: "Total Invoice Value",
              val: `₹${total.toLocaleString()}`,
              color: "text-gov-navy",
            },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-white border border-gray-200 rounded p-4 shadow-sm text-center"
            >
              <div className="text-xs text-gray-500">{s.label}</div>
              <div className={`text-xl font-bold mt-1 ${s.color}`}>{s.val}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mb-4">
          <select
            className="border border-gray-300 rounded px-3 py-2 text-sm"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            {["January 2024", "February 2024", "March 2024"].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
          <div className="flex border border-gray-300 rounded overflow-hidden">
            {(["summary", "detail"] as const).map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setReportType(t)}
                className={`px-4 py-2 text-sm ${
                  reportType === t
                    ? "bg-gov-navy text-white"
                    : "bg-white text-gray-600"
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)} Report
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => toast.success("Excel report downloaded (mock)")}
            className="bg-gov-gold text-gov-navy text-sm px-4 py-2 rounded font-bold"
          >
            Export Excel
          </button>
        </div>

        {reportType === "summary" && (
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
              Summary Report - {period}
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gov-light">
                  {[
                    "Document Type",
                    "Total Count",
                    "Active",
                    "Cancelled",
                    "Total Value (₹)",
                  ].map((h) => (
                    <th
                      key={h}
                      className="border border-gray-300 px-4 py-2 text-left text-xs"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    type: "Invoice (INV)",
                    total: 3,
                    active: 2,
                    cancelled: 1,
                    val: 413000,
                  },
                  {
                    type: "Credit Note (CRN)",
                    total: 1,
                    active: 1,
                    cancelled: 0,
                    val: 47200,
                  },
                  {
                    type: "Debit Note (DBN)",
                    total: 0,
                    active: 0,
                    cancelled: 0,
                    val: 0,
                  },
                ].map((r, i) => (
                  <tr
                    key={r.type}
                    className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="border border-gray-200 px-4 py-2 text-xs">
                      {r.type}
                    </td>
                    <td className="border border-gray-200 px-4 py-2 text-xs text-center">
                      {r.total}
                    </td>
                    <td className="border border-gray-200 px-4 py-2 text-xs text-center text-green-600 font-medium">
                      {r.active}
                    </td>
                    <td className="border border-gray-200 px-4 py-2 text-xs text-center text-red-600">
                      {r.cancelled}
                    </td>
                    <td className="border border-gray-200 px-4 py-2 text-xs text-right">
                      {r.val.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {reportType === "detail" && (
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
              Detail Report - {period}
            </div>
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gov-light">
                  {[
                    "IRN (Short)",
                    "Date",
                    "Type",
                    "Buyer",
                    "Amount (₹)",
                    "Status",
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
                {invoiceData.map((r, i) => (
                  <tr
                    key={r.irn}
                    className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="border border-gray-200 px-2 py-1.5 font-mono">
                      {r.irn.substring(0, 12)}...
                    </td>
                    <td className="border border-gray-200 px-2 py-1.5">
                      {r.date}
                    </td>
                    <td className="border border-gray-200 px-2 py-1.5">
                      {r.type}
                    </td>
                    <td className="border border-gray-200 px-2 py-1.5">
                      {r.buyer}
                    </td>
                    <td className="border border-gray-200 px-2 py-1.5 text-right">
                      {r.amount.toLocaleString()}
                    </td>
                    <td className="border border-gray-200 px-2 py-1.5">
                      <span
                        className={`px-1.5 py-0.5 rounded ${r.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="border border-gray-200 px-2 py-1.5">
                      <button
                        type="button"
                        onClick={() => toast.info("View full IRN details")}
                        className="text-xs text-blue-600 hover:underline"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
