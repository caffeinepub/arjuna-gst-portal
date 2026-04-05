import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

const amnestySchemelist = [
  {
    id: "AM-2023-01",
    name: "GSTR-3B Amnesty Scheme 2023",
    desc: "Waiver of late fee for pending GSTR-3B returns from July 2017 to April 2023",
    eligibleReturns: "GSTR-3B (Jul 2017 to Apr 2023)",
    lastDate: "31-Aug-2023",
    maxFee: "₹10,000 per return",
    status: "Closed",
  },
  {
    id: "AM-2024-01",
    name: "One-Time Amnesty 2024 - GSTR-1 & GSTR-3B",
    desc: "Late fee waiver for GSTR-1 and GSTR-3B from FY 2017-18 to 2021-22",
    eligibleReturns: "GSTR-1, GSTR-3B (2017-18 to 2021-22)",
    lastDate: "30-Jun-2024",
    maxFee: "₹10,000 (nil returns), ₹20,000 (others)",
    status: "Active",
  },
];

export default function AmnestyPage() {
  const [selectedScheme, setSelectedScheme] = useState<string | null>(null);
  const [returns, setReturns] = useState<
    { type: string; period: string; lateFee: string; checked: boolean }[]
  >([
    {
      type: "GSTR-3B",
      period: "January 2022",
      lateFee: "10000",
      checked: false,
    },
    {
      type: "GSTR-3B",
      period: "February 2022",
      lateFee: "10000",
      checked: false,
    },
    { type: "GSTR-1", period: "March 2022", lateFee: "5000", checked: false },
  ]);
  const [applied, setApplied] = useState(false);

  const activeScheme = amnestySchemelist.find((s) => s.id === selectedScheme);
  const selected = returns.filter((r) => r.checked);
  const totalLateFee = selected.reduce(
    (a, r) => a + Number.parseFloat(r.lateFee),
    0,
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="GST Amnesty / Late Fee Waiver Scheme"
          subtitle="Apply for late fee waiver under available amnesty schemes"
        />

        <div className="grid grid-cols-2 gap-4 mb-4">
          {amnestySchemelist.map((s) => (
            <button
              type="button"
              key={s.id}
              className={`bg-white border-2 rounded p-4 cursor-pointer transition-all text-left w-full ${
                selectedScheme === s.id
                  ? "border-gov-navy bg-blue-50"
                  : "border-gray-200 hover:border-gov-navy"
              }`}
              onClick={() => setSelectedScheme(s.id)}
            >
              <div className="flex justify-between items-start">
                <div className="font-semibold text-sm text-gov-navy">
                  {s.name}
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded font-medium ${
                    s.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {s.status}
                </span>
              </div>
              <div className="text-xs text-gray-600 mt-2">{s.desc}</div>
              <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                <div>
                  <span className="text-gray-500">Eligible:</span>{" "}
                  {s.eligibleReturns}
                </div>
                <div>
                  <span className="text-gray-500">Last Date:</span>{" "}
                  <span className="font-medium text-red-600">{s.lastDate}</span>
                </div>
                <div>
                  <span className="text-gray-500">Max Fee:</span> {s.maxFee}
                </div>
              </div>
            </button>
          ))}
        </div>

        {activeScheme && activeScheme.status === "Active" && (
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
              Apply - {activeScheme.name}
            </div>
            {applied ? (
              <div className="p-6 text-center">
                <div className="text-green-500 text-4xl mb-2">✓</div>
                <div className="font-bold text-green-700 text-lg">
                  Amnesty Scheme Applied!
                </div>
                <div className="text-sm text-green-600 mt-1">
                  Late fee waived: ₹{totalLateFee.toLocaleString()} | Reference:
                  AMN-{Date.now()}
                </div>
              </div>
            ) : (
              <div className="p-4">
                <p className="text-sm text-gray-600 mb-4">
                  Select pending returns to apply the amnesty late fee waiver:
                </p>
                <table className="w-full text-xs mb-4">
                  <thead>
                    <tr className="bg-gov-light">
                      {[
                        "",
                        "Return Type",
                        "Period",
                        "Original Late Fee (₹)",
                        "Waived Amount (₹)",
                      ].map((h) => (
                        <th
                          key={h}
                          className="border border-gray-300 px-3 py-2 text-left"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {returns.map((r, i) => (
                      <tr
                        key={`${r.type}-${r.period}`}
                        className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                      >
                        <td className="border border-gray-200 px-3 py-2">
                          <input
                            type="checkbox"
                            checked={r.checked}
                            onChange={() =>
                              setReturns((p) =>
                                p.map((item, j) =>
                                  j === i
                                    ? { ...item, checked: !item.checked }
                                    : item,
                                ),
                              )
                            }
                          />
                        </td>
                        <td className="border border-gray-200 px-3 py-2 font-medium">
                          {r.type}
                        </td>
                        <td className="border border-gray-200 px-3 py-2">
                          {r.period}
                        </td>
                        <td className="border border-gray-200 px-3 py-2 text-right text-red-600">
                          {Number.parseFloat(r.lateFee).toLocaleString()}
                        </td>
                        <td className="border border-gray-200 px-3 py-2 text-right text-green-600">
                          {r.checked
                            ? Number.parseFloat(r.lateFee).toLocaleString()
                            : 0}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="font-bold bg-gov-light">
                      <td
                        colSpan={3}
                        className="border border-gray-200 px-3 py-2"
                      >
                        Total Waiver
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-right text-red-600">
                        {returns
                          .reduce((a, r) => a + Number.parseFloat(r.lateFee), 0)
                          .toLocaleString()}
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-right text-green-600">
                        {totalLateFee.toLocaleString()}
                      </td>
                    </tr>
                  </tfoot>
                </table>
                <button
                  type="button"
                  onClick={() => {
                    if (selected.length === 0) {
                      toast.error("Select at least one return");
                      return;
                    }
                    setApplied(true);
                    toast.success("Amnesty scheme applied!");
                  }}
                  className="bg-gov-navy text-white text-sm px-6 py-2 rounded"
                >
                  Apply Amnesty Waiver
                </button>
              </div>
            )}
          </div>
        )}

        {selectedScheme && activeScheme?.status === "Closed" && (
          <div className="bg-red-50 border border-red-200 rounded p-4 text-red-700 text-sm">
            This amnesty scheme is closed and no longer accepting applications.
          </div>
        )}
      </div>
    </div>
  );
}
