import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

export default function GSTR5Page() {
  const [period, setPeriod] = useState("January 2024");
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="GSTR-5 - Non-Resident Taxable Person"
          subtitle="Monthly return for non-resident taxable persons making taxable supplies in India"
        />

        <div className="bg-orange-50 border border-orange-300 rounded p-3 mb-4 text-sm text-orange-800">
          <strong>Note:</strong> GSTR-5 must be filed within 20 days after the
          end of the month or within 7 days after the last day of validity of
          registration, whichever is earlier.
        </div>

        <div className="bg-white border border-gray-200 rounded shadow-sm mb-4">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
            Return Details
          </div>
          <div className="p-4 grid grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="gstr5-1-arn-temporary-regist"
                className="text-xs text-gray-600"
              >
                ARN (Temporary Registration)
              </label>
              <input
                id="gstr5-1-arn-temporary-regist"
                className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                value="ARN-NR-2024-001"
                readOnly
              />
            </div>
            <div>
              <label
                htmlFor="gstr5-2-tax-period"
                className="text-xs text-gray-600"
              >
                Tax Period
              </label>
              <select
                id="gstr5-2-tax-period"
                className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
              >
                {["January 2024", "February 2024", "March 2024"].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="gstr5-3-country"
                className="text-xs text-gray-600"
              >
                Country
              </label>
              <input
                id="gstr5-3-country"
                className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                value="United States"
                readOnly
              />
            </div>
            <div>
              <label
                htmlFor="gstr5-4-validity"
                className="text-xs text-gray-600"
              >
                Validity
              </label>
              <input
                id="gstr5-4-validity"
                className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                value="2024-03-31"
                readOnly
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => setStep(s)}
              className={`px-4 py-2 text-xs rounded font-medium border ${
                step === s
                  ? "bg-gov-navy text-white border-gov-navy"
                  : "bg-white text-gray-600 border-gray-300 hover:border-gov-navy"
              }`}
            >
              {
                [
                  "Outward Supplies",
                  "Imports",
                  "Amendments",
                  "Tax Paid",
                  "Refund",
                ][s - 1]
              }
            </button>
          ))}
        </div>

        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="px-4 py-3 bg-gov-light border-b border-gray-200">
            <span className="text-sm font-semibold text-gov-navy">
              {
                [
                  "Table 5 - Taxable Outward Supplies",
                  "Table 6 - Imported Goods & Services",
                  "Table 7 - Amendments",
                  "Table 8 - Tax Payable & Paid",
                  "Table 9 - Refund/Excess Payment",
                ][step - 1]
              }
            </span>
          </div>
          <div className="p-4">
            {step === 4 ? (
              <div className="space-y-3">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-gov-light">
                      {[
                        "Description",
                        "IGST (₹)",
                        "Cess (₹)",
                        "Interest (₹)",
                        "Late Fee (₹)",
                        "Total (₹)",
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
                    {[
                      "Tax on Outward Supplies",
                      "Tax on Imports",
                      "Total Tax Payable",
                    ].map((row) => (
                      <tr key={row} className="bg-white">
                        <td className="border border-gray-200 px-3 py-2">
                          {row}
                        </td>
                        {["igst", "cgst", "sgst", "cess", "total"].map(
                          (col) => (
                            <td
                              key={`${row}-${col}`}
                              className="border border-gray-200 px-3 py-2"
                            >
                              <input
                                type="number"
                                className="w-full border border-gray-300 rounded px-1 py-0.5 text-right"
                                defaultValue="0"
                              />
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-6 text-gray-500 text-sm">
                <p>
                  No data entered. Click &apos;Add Row&apos; to enter details.
                </p>
                <button
                  type="button"
                  onClick={() => toast.info("Add row (mock)")}
                  className="mt-3 bg-gov-navy text-white text-xs px-3 py-1.5 rounded"
                >
                  + Add Row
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
                setSubmitted(true);
                toast.success("GSTR-5 filed! ARN: ARN-GSTR5-2024-001");
              }}
              disabled={submitted}
              className="bg-gov-navy text-white text-sm px-6 py-2 rounded disabled:opacity-60"
            >
              {submitted ? "Filed" : "File GSTR-5"}
            </button>
          </div>
          {submitted && (
            <div className="p-3 m-4 bg-green-50 border border-green-200 rounded text-sm text-green-700 font-semibold">
              ✓ Filed | ARN: ARN-GSTR5-2024-001
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
