import PageTitle from "@/components/common/PageTitle";
import { Eye, Info, Send } from "lucide-react";
import { useState } from "react";

const distributionData = [
  {
    gstin: "27AABCU9603R1Z1",
    name: "Branch - Mumbai",
    state: "Maharashtra",
    igst: 25000,
    cgst: 0,
    sgst: 0,
    total: 25000,
  },
  {
    gstin: "06AABCU9603R1Z2",
    name: "Branch - Gurugram",
    state: "Haryana",
    igst: 18000,
    cgst: 0,
    sgst: 0,
    total: 18000,
  },
  {
    gstin: "33AABCU9603R1Z3",
    name: "Branch - Chennai",
    state: "Tamil Nadu",
    igst: 12000,
    cgst: 0,
    sgst: 0,
    total: 12000,
  },
];

export default function GSTR6Page() {
  const [step, setStep] = useState(1);
  const [period, setPeriod] = useState("08/2024");

  const totalCredit = 60000;
  const distributed = distributionData.reduce((s, r) => s + r.total, 0);
  const balance = totalCredit - distributed;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="GSTR-6"
        subtitle="Input Service Distributor (ISD) Return"
      />

      <div className="flex items-center gap-2 mb-4 p-3 bg-blue-50 border border-blue-200 rounded-sm text-sm text-blue-800">
        <Info size={16} className="flex-shrink-0" />
        GSTR-6 is filed by Input Service Distributors (ISD) to distribute credit
        among branches on a monthly basis.
      </div>

      {/* Steps */}
      <div className="flex gap-0 mb-6">
        {[
          "ISD Details",
          "Credit Received",
          "Credit Distributed",
          "Preview & Submit",
        ].map((s, i) => (
          <div
            key={s}
            className={`flex-1 text-center py-2 text-xs font-semibold border ${
              step === i + 1
                ? "bg-gov-accent text-white border-gov-accent"
                : step > i + 1
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-gov-light text-gov-navy border-gov-border"
            }`}
          >
            {i + 1}. {s}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="bg-white border border-gov-border shadow-xs rounded-sm">
          <div
            className="px-4 py-3 border-b border-gov-border"
            style={{ backgroundColor: "#0B6FA6" }}
          >
            <h2 className="text-white font-semibold text-sm">ISD Details</h2>
          </div>
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="field-15"
                className="block text-xs font-medium text-gov-text mb-1"
              >
                GSTIN of ISD <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                defaultValue="27AABCU9603R1ZM"
                readOnly
              />
            </div>
            <div>
              <label
                htmlFor="field-16"
                className="block text-xs font-medium text-gov-text mb-1"
              >
                Legal Name
              </label>
              <input
                className="w-full border border-gov-border rounded px-3 py-2 text-sm bg-gray-50"
                defaultValue="ABC Technologies Pvt Ltd"
                readOnly
              />
            </div>
            <div>
              <label
                htmlFor="field-17"
                className="block text-xs font-medium text-gov-text mb-1"
              >
                Tax Period <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="field-18"
                className="block text-xs font-medium text-gov-text mb-1"
              >
                Nature of Business
              </label>
              <input
                className="w-full border border-gov-border rounded px-3 py-2 text-sm bg-gray-50"
                defaultValue="Input Service Distributor"
                readOnly
              />
            </div>
          </div>
          <div className="px-4 pb-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="bg-gov-accent text-white px-6 py-2 rounded text-sm hover:bg-blue-700"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white border border-gov-border shadow-xs rounded-sm">
          <div
            className="px-4 py-3 border-b border-gov-border"
            style={{ backgroundColor: "#0B6FA6" }}
          >
            <h2 className="text-white font-semibold text-sm">
              Credit Received
            </h2>
          </div>
          <div className="p-4">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>GSTIN of Supplier</th>
                  <th>Invoice No.</th>
                  <th>Invoice Date</th>
                  <th>Total Credit (₹)</th>
                  <th>IGST (₹)</th>
                  <th>CGST (₹)</th>
                  <th>SGST (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-mono text-xs">29AABCU9603R1ZY</td>
                  <td>SVC/2024/100</td>
                  <td>01-Aug-2024</td>
                  <td>60,000</td>
                  <td>60,000</td>
                  <td>-</td>
                  <td>-</td>
                </tr>
              </tbody>
            </table>
            <div className="mt-4 p-3 bg-gov-light rounded text-sm">
              <strong>Total Credit to Distribute:</strong> ₹60,000 (IGST)
            </div>
          </div>
          <div className="px-4 pb-4 flex gap-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="border border-gov-border px-6 py-2 rounded text-sm hover:bg-gov-light"
            >
              &larr; Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="bg-gov-accent text-white px-6 py-2 rounded text-sm hover:bg-blue-700"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white border border-gov-border shadow-xs rounded-sm">
          <div
            className="px-4 py-3 border-b border-gov-border"
            style={{ backgroundColor: "#0B6FA6" }}
          >
            <h2 className="text-white font-semibold text-sm">
              Credit Distribution to Branches
            </h2>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-blue-50 border border-blue-200 rounded p-3 text-center">
                <div className="text-lg font-bold text-blue-700">
                  ₹{totalCredit.toLocaleString("en-IN")}
                </div>
                <div className="text-xs text-gov-muted">Total Credit</div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded p-3 text-center">
                <div className="text-lg font-bold text-green-700">
                  ₹{distributed.toLocaleString("en-IN")}
                </div>
                <div className="text-xs text-gov-muted">Distributed</div>
              </div>
              <div
                className={`border rounded p-3 text-center ${balance > 0 ? "bg-orange-50 border-orange-200" : "bg-gray-50 border-gov-border"}`}
              >
                <div
                  className={`text-lg font-bold ${balance > 0 ? "text-orange-700" : "text-gov-muted"}`}
                >
                  ₹{balance.toLocaleString("en-IN")}
                </div>
                <div className="text-xs text-gov-muted">Balance</div>
              </div>
            </div>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>GSTIN of Recipient</th>
                  <th>Branch Name</th>
                  <th>State</th>
                  <th>IGST Distributed (₹)</th>
                  <th>CGST (₹)</th>
                  <th>SGST (₹)</th>
                  <th>Total (₹)</th>
                </tr>
              </thead>
              <tbody>
                {distributionData.map((r, i) => (
                  <tr key={r.gstin}>
                    <td>{i + 1}</td>
                    <td className="font-mono text-xs">{r.gstin}</td>
                    <td>{r.name}</td>
                    <td>{r.state}</td>
                    <td className="text-right">
                      {r.igst.toLocaleString("en-IN")}
                    </td>
                    <td className="text-right">-</td>
                    <td className="text-right">-</td>
                    <td className="text-right font-semibold">
                      {r.total.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 pb-4 flex gap-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="border border-gov-border px-6 py-2 rounded text-sm hover:bg-gov-light"
            >
              &larr; Back
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="bg-gov-accent text-white px-6 py-2 rounded text-sm hover:bg-blue-700"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <div className="bg-white border border-gov-border shadow-xs rounded-sm p-4">
            <h3 className="font-semibold text-gov-navy mb-3">
              Preview & Submit GSTR-6
            </h3>
            <table className="gov-table">
              <tbody>
                <tr>
                  <td className="font-medium">GSTIN</td>
                  <td>27AABCU9603R1ZM</td>
                </tr>
                <tr>
                  <td className="font-medium">Tax Period</td>
                  <td>{period}</td>
                </tr>
                <tr>
                  <td className="font-medium">Credit Received</td>
                  <td>₹60,000</td>
                </tr>
                <tr>
                  <td className="font-medium">Credit Distributed</td>
                  <td>₹55,000</td>
                </tr>
                <tr>
                  <td className="font-medium">No. of Recipients</td>
                  <td>3</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-white border border-gov-border shadow-xs rounded-sm p-4">
            <h3 className="font-semibold text-gov-navy mb-3">Filing Mode</h3>
            <div className="flex gap-4 mb-4">
              <label
                htmlFor="field-19"
                className="flex items-center gap-2 text-sm cursor-pointer"
              >
                <input type="radio" name="filing" defaultChecked />{" "}
                <span>EVC (Electronic Verification Code)</span>
              </label>
              <label
                htmlFor="field-20"
                className="flex items-center gap-2 text-sm cursor-pointer"
              >
                <input type="radio" name="filing" />{" "}
                <span>DSC (Digital Signature Certificate)</span>
              </label>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="flex items-center gap-2 border border-gov-border px-4 py-2 rounded text-sm hover:bg-gov-light"
              >
                <Eye size={14} /> Preview
              </button>
              <button
                type="button"
                className="flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded text-sm hover:bg-green-700"
              >
                <Send size={14} /> Submit GSTR-6
              </button>
            </div>
          </div>
          <div className="flex">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="border border-gov-border px-6 py-2 rounded text-sm hover:bg-gov-light"
            >
              &larr; Back
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
