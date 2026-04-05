import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

const tables = [
  {
    id: "4",
    title:
      "4 - Details of advances, inward and outward supplies made during the financial year on which tax is payable",
  },
  {
    id: "5",
    title:
      "5 - Details of outward supplies made during the financial year on which tax is NOT payable",
  },
  { id: "6", title: "6 - Details of ITC availed during the financial year" },
  {
    id: "7",
    title:
      "7 - Details of ITC reversed and ineligible ITC for the financial year",
  },
  { id: "8", title: "8 - Other ITC related information" },
  {
    id: "9",
    title:
      "9 - Details of tax paid as declared in returns filed during the financial year",
  },
  {
    id: "10-14",
    title:
      "10-14 - Particulars of transactions for previous FY declared in returns of April to September",
  },
  { id: "15", title: "15 - Particulars of demands and refunds" },
  {
    id: "16",
    title: "16 - Information on supplies received from composition taxpayers",
  },
  { id: "17", title: "17 - HSN wise summary of outward supplies" },
  { id: "18", title: "18 - HSN wise summary of inward supplies" },
];

export default function GSTR9Page() {
  const [fy, setFy] = useState("2023-24");
  const [activeTable, setActiveTable] = useState("4");
  const [status, setStatus] = useState<"pending" | "filed">("pending");

  const mockData: Record<
    string,
    { label: string; auto: string; declared: string }[]
  > = {
    "4": [
      {
        label: "4A - Supplies made to un-registered persons (B2C)",
        auto: "45,00,000",
        declared: "",
      },
      {
        label: "4B - Supplies made to registered persons (B2B)",
        auto: "1,20,00,000",
        declared: "",
      },
      {
        label: "4C - Zero rated supply made with payment (exports)",
        auto: "25,00,000",
        declared: "",
      },
      { label: "4D - Supply to SEZ with payment", auto: "0", declared: "" },
      { label: "4E - Deemed exports", auto: "0", declared: "" },
      {
        label: "4F - Advances on which tax has been paid",
        auto: "2,00,000",
        declared: "",
      },
      {
        label:
          "4G - Inward supplies on which tax is to be paid on reverse charge",
        auto: "5,00,000",
        declared: "",
      },
    ],
    "6": [
      {
        label: "6A - Total ITC available (IGST)",
        auto: "8,50,000",
        declared: "",
      },
      {
        label: "6B - Total ITC available (CGST)",
        auto: "3,25,000",
        declared: "",
      },
      {
        label: "6C - Total ITC available (SGST/UTGST)",
        auto: "3,25,000",
        declared: "",
      },
      { label: "6D - ITC on imports of goods", auto: "1,20,000", declared: "" },
      { label: "6E - ITC on import of services", auto: "45,000", declared: "" },
      { label: "6F - ITC on ISD", auto: "30,000", declared: "" },
    ],
    "9": [
      { label: "9A - IGST Tax Payable", auto: "12,40,000", declared: "" },
      { label: "9B - CGST Tax Payable", auto: "5,50,000", declared: "" },
      { label: "9C - SGST Tax Payable", auto: "5,50,000", declared: "" },
      { label: "9D - Cess Payable", auto: "0", declared: "" },
      { label: "9E - Interest Paid", auto: "0", declared: "" },
      { label: "9F - Late Fee Paid", auto: "0", declared: "" },
    ],
  };

  const currentData = mockData[activeTable];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="GSTR-9 - Annual Return"
          subtitle="Annual Return for Normal Taxpayers"
        />

        {status === "filed" && (
          <div className="bg-green-50 border border-green-300 rounded p-4 mb-4">
            <span className="font-semibold text-green-700">
              ✓ GSTR-9 Filed Successfully | ARN: ARN-2024-GSTR9-001
            </span>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded shadow-sm mb-4">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
            Return Details
          </div>
          <div className="p-4 grid grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="gstr9-1-financial-year"
                className="text-xs text-gray-600"
              >
                Financial Year
              </label>
              <select
                id="gstr9-1-financial-year"
                className="block border border-gray-300 rounded px-2 py-1.5 text-sm mt-1 w-full"
                value={fy}
                onChange={(e) => setFy(e.target.value)}
              >
                <option>2023-24</option>
                <option>2022-23</option>
                <option>2021-22</option>
              </select>
            </div>
            <div className="text-xs text-gray-600 self-end pb-2">
              GSTIN:{" "}
              <span className="font-mono font-bold text-gray-800">
                29AABCT1332L1ZD
              </span>
            </div>
            <div className="text-xs text-gray-600 self-end pb-2">
              Type:{" "}
              <span className="font-bold text-gray-800">Normal Taxpayer</span>
            </div>
            <div className="text-xs self-end pb-2">
              <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs">
                Due Date: 31-Dec-{fy.split("-")[1]}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {/* Left: Table List */}
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="px-3 py-2 bg-gov-navy text-white text-xs font-semibold">
              Tables
            </div>
            {tables.map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => setActiveTable(t.id)}
                className={`w-full text-left px-3 py-2 text-xs border-b border-gray-100 transition-colors ${
                  activeTable === t.id
                    ? "bg-blue-50 text-gov-navy font-semibold"
                    : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                Table {t.id}
              </button>
            ))}
          </div>

          {/* Right: Table Content */}
          <div className="col-span-3 bg-white border border-gray-200 rounded shadow-sm">
            <div className="px-4 py-3 bg-gov-light border-b border-gray-200">
              <div className="text-sm font-semibold text-gov-navy">
                {tables.find((t) => t.id === activeTable)?.title}
              </div>
            </div>
            <div className="p-4">
              {currentData ? (
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-gov-light">
                      <th className="border border-gray-300 px-3 py-2 text-left">
                        Description
                      </th>
                      <th className="border border-gray-300 px-3 py-2 text-center">
                        Auto-populated (₹)
                      </th>
                      <th className="border border-gray-300 px-3 py-2 text-center">
                        As Declared (₹)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentData.map((row, i) => (
                      <tr
                        key={row.label}
                        className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                      >
                        <td className="border border-gray-200 px-3 py-2">
                          {row.label}
                        </td>
                        <td className="border border-gray-200 px-3 py-2 text-right text-blue-700">
                          {row.auto}
                        </td>
                        <td className="border border-gray-200 px-3 py-2">
                          <input
                            type="text"
                            className="w-full border border-gray-300 rounded px-2 py-1 text-xs text-right"
                            placeholder={row.auto}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="p-4 bg-blue-50 rounded text-sm text-blue-700">
                  <p>
                    This table is auto-populated from your filed GSTR-1 and
                    GSTR-3B returns.
                  </p>
                  <p className="mt-2">
                    Data will be available after FY ends. Click &quot;Compute
                    Liability&quot; to generate a summary.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      toast.info("Computing from filed returns... (mock)")
                    }
                    className="mt-3 bg-gov-navy text-white text-xs px-3 py-1.5 rounded"
                  >
                    Compute Liability
                  </button>
                </div>
              )}
            </div>
            <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-3">
              <button
                type="button"
                onClick={() => toast.success("Draft saved")}
                className="bg-gray-500 text-white text-sm px-4 py-2 rounded"
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => {
                  setStatus("filed");
                  toast.success("GSTR-9 filed! ARN: ARN-2024-GSTR9-001");
                }}
                disabled={status === "filed"}
                className="bg-gov-navy text-white text-sm px-6 py-2 rounded disabled:opacity-60"
              >
                File GSTR-9
              </button>
              <button
                type="button"
                onClick={() => toast.info("PDF preview generated")}
                className="border border-gov-navy text-gov-navy text-sm px-4 py-2 rounded"
              >
                Preview Return
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
