import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

export default function ISDPage() {
  const [activeTab, setActiveTab] = useState<"distribution" | "register">(
    "distribution",
  );

  const branches = [
    { name: "Mumbai Branch", gstin: "27AABCT1332L1ZB", ratio: 40 },
    { name: "Delhi Branch", gstin: "07AABCT1332L1ZC", ratio: 35 },
    { name: "Bangalore Branch", gstin: "29AABCT1332L1ZD", ratio: 25 },
  ];

  const credits = [
    {
      month: "January 2024",
      igst: 120000,
      cgst: 55000,
      sgst: 55000,
      distributed: true,
    },
    {
      month: "February 2024",
      igst: 95000,
      cgst: 42000,
      sgst: 42000,
      distributed: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="Input Service Distributor (ISD)"
          subtitle="Distribute ITC of input services to branches via GSTR-6"
        />

        <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-4 text-sm text-blue-700">
          An Input Service Distributor (ISD) is an office of the supplier that
          receives tax invoices for input services used by its branches and
          distributes the ITC to those branches.
        </div>

        <div className="flex border-b border-gray-300 mb-4 bg-white">
          {(["distribution", "register"] as const).map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-6 py-3 text-sm font-medium border-b-2 ${
                activeTab === t
                  ? "border-gov-navy text-gov-navy bg-blue-50"
                  : "border-transparent text-gray-600"
              }`}
            >
              {t === "distribution" ? "ITC Distribution" : "Branch Register"}
            </button>
          ))}
        </div>

        {activeTab === "distribution" && (
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded shadow-sm">
              <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
                ITC Available for Distribution
              </div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gov-light">
                    {[
                      "Month",
                      "IGST (₹)",
                      "CGST (₹)",
                      "SGST (₹)",
                      "Total ITC (₹)",
                      "Status",
                      "Actions",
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
                  {credits.map((c, i) => (
                    <tr
                      key={c.month}
                      className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      <td className="border border-gray-200 px-3 py-2">
                        {c.month}
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-right">
                        {c.igst.toLocaleString()}
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-right">
                        {c.cgst.toLocaleString()}
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-right">
                        {c.sgst.toLocaleString()}
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-right font-bold">
                        {(c.igst + c.cgst + c.sgst).toLocaleString()}
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        <span
                          className={`px-2 py-0.5 rounded text-xs ${c.distributed ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
                        >
                          {c.distributed ? "Distributed" : "Pending"}
                        </span>
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        {!c.distributed && (
                          <button
                            type="button"
                            onClick={() =>
                              toast.success(
                                `ITC for ${c.month} distributed to all branches!`,
                              )
                            }
                            className="text-xs bg-gov-navy text-white px-2 py-1 rounded"
                          >
                            Distribute
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-white border border-gray-200 rounded shadow-sm">
              <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
                Distribution Ratio (Turnover Based)
              </div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gov-light">
                    {[
                      "Branch Name",
                      "GSTIN",
                      "Turnover Ratio (%)",
                      "IGST Share (₹)",
                      "CGST Share (₹)",
                      "SGST Share (₹)",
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
                  {branches.map((b, i) => (
                    <tr
                      key={`${b.gstin}-distr`}
                      className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      <td className="border border-gray-200 px-3 py-2">
                        {b.name}
                      </td>
                      <td className="border border-gray-200 px-3 py-2 font-mono">
                        {b.gstin}
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        {b.ratio}%
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-right">
                        {((120000 * b.ratio) / 100).toLocaleString()}
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-right">
                        {((55000 * b.ratio) / 100).toLocaleString()}
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-right">
                        {((55000 * b.ratio) / 100).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "register" && (
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold flex justify-between items-center">
              <span>Registered Branches</span>
              <button
                type="button"
                onClick={() => toast.info("Add branch form (mock)")}
                className="bg-gov-gold text-gov-navy text-xs px-3 py-1 rounded font-bold"
              >
                + Add Branch
              </button>
            </div>
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gov-light">
                  {[
                    "Branch Name",
                    "GSTIN",
                    "State",
                    "Turnover (₹)",
                    "Ratio (%)",
                    "Status",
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
                {branches.map((b, i) => (
                  <tr
                    key={b.gstin}
                    className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="border border-gray-200 px-3 py-2">
                      {b.name}
                    </td>
                    <td className="border border-gray-200 px-3 py-2 font-mono">
                      {b.gstin}
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      {["Maharashtra", "Delhi", "Karnataka"][i]}
                    </td>
                    <td className="border border-gray-200 px-3 py-2 text-right">
                      {["1,20,00,000", "1,05,00,000", "75,00,000"][i]}
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      {b.ratio}%
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs">
                        Active
                      </span>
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
