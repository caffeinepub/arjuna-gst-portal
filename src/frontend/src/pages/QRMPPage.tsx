import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

export default function QRMPPage() {
  const [enrolled, setEnrolled] = useState(false);
  const [preference, setPreference] = useState("IFF");
  const currentStatus = enrolled ? "Opted-In" : "Not Enrolled";

  const quarters = [
    {
      q: "Q1 (Apr-Jun 2024)",
      status: "Filed",
      method: "IFF",
      arn: "ARN-QRMP-001",
      dueDate: "2024-07-22",
    },
    {
      q: "Q2 (Jul-Sep 2024)",
      status: "Filed",
      method: "B2B IFF",
      arn: "ARN-QRMP-002",
      dueDate: "2024-10-22",
    },
    {
      q: "Q3 (Oct-Dec 2024)",
      status: "Pending",
      method: "-",
      arn: "-",
      dueDate: "2025-01-22",
    },
    {
      q: "Q4 (Jan-Mar 2025)",
      status: "Upcoming",
      method: "-",
      arn: "-",
      dueDate: "2025-04-22",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="QRMP Scheme"
          subtitle="Quarterly Return Monthly Payment of Tax"
        />

        <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-4 text-sm text-blue-700">
          The QRMP (Quarterly Return Monthly Payment) scheme allows eligible
          taxpayers (aggregate annual turnover up to ₹5 crore) to file GSTR-1
          and GSTR-3B quarterly while paying tax monthly.
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          {[
            {
              label: "Current Enrollment Status",
              value: currentStatus,
              color: enrolled ? "text-green-600" : "text-red-600",
            },
            {
              label: "Annual Turnover",
              value: "₹4,20,00,000",
              color: "text-gov-navy",
            },
            {
              label: "Upload Frequency",
              value: preference,
              color: "text-gov-navy",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white border border-gray-200 rounded p-4 shadow-sm"
            >
              <div className="text-xs text-gray-500">{item.label}</div>
              <div className={`text-lg font-bold mt-1 ${item.color}`}>
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Enrollment Card */}
        {!enrolled && (
          <div className="bg-white border border-gray-200 rounded shadow-sm mb-4">
            <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
              Opt-In to QRMP Scheme
            </div>
            <div className="p-4">
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700">
                  Invoice Upload Preference
                </p>
                <div className="mt-2 space-y-2">
                  {[
                    {
                      val: "IFF",
                      desc: "Invoice Furnishing Facility (IFF) - Upload B2B invoices monthly",
                    },
                    {
                      val: "NONE",
                      desc: "No IFF - Upload all invoices with quarterly GSTR-1",
                    },
                  ].map((opt) => (
                    <label
                      key={opt.val}
                      className="flex items-start gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="pref"
                        value={opt.val}
                        checked={preference === opt.val}
                        onChange={(e) => setPreference(e.target.value)}
                        className="mt-0.5"
                      />
                      <div>
                        <div className="text-sm font-medium">{opt.val}</div>
                        <div className="text-xs text-gray-500">{opt.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEnrolled(true);
                  toast.success("Successfully enrolled in QRMP Scheme!");
                }}
                className="bg-gov-navy text-white text-sm px-6 py-2 rounded"
              >
                Opt-In to QRMP
              </button>
            </div>
          </div>
        )}

        {enrolled && (
          <div className="bg-green-50 border border-green-300 rounded p-3 mb-4 flex items-center justify-between">
            <span className="text-green-700 font-semibold">
              ✓ Enrolled in QRMP Scheme
            </span>
            <button
              type="button"
              onClick={() => {
                setEnrolled(false);
                toast.info("Opted out of QRMP Scheme");
              }}
              className="text-sm text-red-600 border border-red-300 px-3 py-1 rounded"
            >
              Opt-Out
            </button>
          </div>
        )}

        {/* Quarter Status Table */}
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
            Quarterly Filing Status
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gov-light">
                {[
                  "Quarter",
                  "Method",
                  "ARN",
                  "Due Date",
                  "Status",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="border border-gray-300 px-3 py-2 text-left text-xs"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {quarters.map((q, i) => (
                <tr
                  key={q.q}
                  className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="border border-gray-200 px-3 py-2 text-xs">
                    {q.q}
                  </td>
                  <td className="border border-gray-200 px-3 py-2 text-xs">
                    {q.method}
                  </td>
                  <td className="border border-gray-200 px-3 py-2 text-xs font-mono">
                    {q.arn}
                  </td>
                  <td className="border border-gray-200 px-3 py-2 text-xs">
                    {q.dueDate}
                  </td>
                  <td className="border border-gray-200 px-3 py-2 text-xs">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${
                        q.status === "Filed"
                          ? "bg-green-100 text-green-700"
                          : q.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {q.status}
                    </span>
                  </td>
                  <td className="border border-gray-200 px-3 py-2 text-xs">
                    {q.status === "Pending" && (
                      <button
                        type="button"
                        onClick={() =>
                          toast.info("Redirecting to GSTR-1 filing...")
                        }
                        className="text-xs text-blue-600 hover:underline"
                      >
                        File Now
                      </button>
                    )}
                    {q.status === "Filed" && (
                      <button
                        type="button"
                        onClick={() => toast.info("View receipt")}
                        className="text-xs text-gray-600 hover:underline"
                      >
                        View
                      </button>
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
