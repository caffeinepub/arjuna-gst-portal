import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

const sections = [
  {
    id: "4A",
    title:
      "4A - Inward supplies from registered persons (including reverse charge)",
    cols: [
      "GSTIN",
      "Invoice No",
      "Invoice Date",
      "Invoice Value",
      "Taxable Value",
      "IGST",
      "CGST",
      "SGST",
    ],
  },
  {
    id: "4B",
    title: "4B - Inward supplies from unregistered persons (reverse charge)",
    cols: ["State", "Rate", "Taxable Value", "IGST", "CGST", "SGST"],
  },
  {
    id: "4C",
    title: "4C - Import of services",
    cols: ["Country", "Invoice No", "Invoice Date", "Taxable Value", "IGST"],
  },
  {
    id: "5",
    title: "5 - Outward supplies made by composition taxpayer",
    cols: ["Type", "Rate", "Taxable Value", "Tax Payable"],
  },
  {
    id: "6",
    title: "6 - Tax Payable and Tax Paid",
    cols: ["Description", "Tax Amount", "Interest", "Late Fee"],
  },
];

export default function GSTR4Page() {
  const [fy, setFy] = useState("2024-25");
  const [quarter, setQuarter] = useState("Q1 (Apr-Jun)");
  const [activeSection, setActiveSection] = useState("4A");
  const [status, setStatus] = useState<"draft" | "submitted">("draft");

  const handleSubmit = () => {
    toast.success("GSTR-4 submitted successfully! ARN: ARN-2024-GSTR4-001");
    setStatus("submitted");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="GSTR-4 - Annual Return (Composition Taxpayer)"
          subtitle="Annual return for taxpayers registered under Composition Scheme"
        />

        {status === "submitted" && (
          <div className="bg-green-50 border border-green-300 rounded p-4 mb-4 flex items-center gap-3">
            <span className="text-green-600 text-xl">✓</span>
            <div>
              <div className="font-semibold text-green-700">
                GSTR-4 Filed Successfully
              </div>
              <div className="text-sm text-green-600">
                ARN: ARN-2024-GSTR4-001 | Status: Filed
              </div>
            </div>
          </div>
        )}

        {/* Period Selection */}
        <div className="bg-white border border-gray-200 rounded shadow-sm mb-4">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
            Return Period
          </div>
          <div className="p-4 flex gap-6 items-center">
            <div>
              <label
                htmlFor="gstr4-1-financial-year"
                className="text-xs text-gray-600"
              >
                Financial Year
              </label>
              <select
                id="gstr4-1-financial-year"
                className="block border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                value={fy}
                onChange={(e) => setFy(e.target.value)}
              >
                <option>2024-25</option>
                <option>2023-24</option>
                <option>2022-23</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="gstr4-2-quarter"
                className="text-xs text-gray-600"
              >
                Quarter
              </label>
              <select
                id="gstr4-2-quarter"
                className="block border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                value={quarter}
                onChange={(e) => setQuarter(e.target.value)}
              >
                <option>Q1 (Apr-Jun)</option>
                <option>Q2 (Jul-Sep)</option>
                <option>Q3 (Oct-Dec)</option>
                <option>Q4 (Jan-Mar)</option>
              </select>
            </div>
            <div className="self-end">
              <div className="text-xs text-gray-500">
                GSTIN:{" "}
                <span className="font-mono font-bold">29AABCT1332L1ZD</span>
              </div>
              <div className="text-xs text-gray-500">
                Legal Name: <span className="font-bold">Test Taxpayer</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="flex flex-wrap border-b border-gray-200">
            {sections.map((s) => (
              <button
                type="button"
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className={`px-4 py-2 text-xs font-medium border-b-2 transition-colors ${
                  activeSection === s.id
                    ? "border-gov-navy text-gov-navy bg-blue-50"
                    : "border-transparent text-gray-600 hover:text-gov-navy"
                }`}
              >
                Table {s.id}
              </button>
            ))}
          </div>
          {sections
            .filter((s) => s.id === activeSection)
            .map((s) => (
              <div key={s.id} className="p-4">
                <div className="text-sm font-semibold text-gov-navy mb-3">
                  {s.title}
                </div>
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-gov-light">
                      <th className="border border-gray-300 px-2 py-2 text-left">
                        #
                      </th>
                      {s.cols.map((c) => (
                        <th
                          key={c}
                          className="border border-gray-300 px-2 py-2 text-left"
                        >
                          {c}
                        </th>
                      ))}
                      <th className="border border-gray-300 px-2 py-2">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        className="border border-gray-200 px-2 py-3 text-center text-gray-400"
                        colSpan={s.cols.length + 2}
                      >
                        No records found. Click Add to enter data.
                      </td>
                    </tr>
                  </tbody>
                </table>
                <button
                  type="button"
                  onClick={() => toast.info("Add row functionality (mock)")}
                  className="mt-3 text-xs bg-gov-navy text-white px-3 py-1.5 rounded"
                >
                  + Add Row
                </button>
              </div>
            ))}
          <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-3">
            <button
              type="button"
              onClick={() => toast.success("Draft saved successfully")}
              className="bg-gray-500 text-white text-sm px-4 py-2 rounded"
            >
              Save Draft
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={status === "submitted"}
              className="bg-gov-navy text-white text-sm px-6 py-2 rounded disabled:opacity-60"
            >
              File GSTR-4
            </button>
            <button
              type="button"
              onClick={() => toast.info("Preview generated")}
              className="border border-gov-navy text-gov-navy text-sm px-4 py-2 rounded"
            >
              Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
