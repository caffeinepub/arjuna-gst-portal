import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

export default function CMP08Page() {
  const [quarter, setQuarter] = useState("Q1 (Apr-Jun 2024)");
  const [form, setForm] = useState({
    outward: "",
    inward: "",
    tax: "",
    interest: "",
    lateFee: "",
    other: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const taxRate = 0.01;
  const outward = Number.parseFloat(form.outward) || 0;
  const inward = Number.parseFloat(form.inward) || 0;
  const net = outward + inward;
  const computedTax = (net * taxRate).toFixed(2);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="GST CMP-08 - Self-Assessed Tax Payment"
          subtitle="Quarterly statement-cum-challan for Composition Taxpayers"
        />

        <div className="bg-yellow-50 border border-yellow-300 rounded p-3 mb-4 text-sm text-yellow-800">
          <strong>Important:</strong> CMP-08 is a quarterly statement for
          composition taxpayers to pay their self-assessed tax. Due date: 18th
          of the month following the quarter.
        </div>

        {submitted && (
          <div className="bg-green-50 border border-green-300 rounded p-4 mb-4">
            <div className="font-semibold text-green-700">
              ✓ GST CMP-08 Filed Successfully
            </div>
            <div className="text-sm text-green-600 mt-1">
              ARN: ARN-2024-CMP08-001 | Payment Status: Paid
            </div>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
            CMP-08 - Self Assessment Details
          </div>
          <div className="p-4">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <label htmlFor="cmp08-gstin" className="text-xs text-gray-600">
                  GSTIN
                </label>
                <input
                  id="cmp08-gstin"
                  className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                  value="29AABCT1332L1ZD"
                  readOnly
                />
              </div>
              <div>
                <label
                  htmlFor="cmp08-quarter"
                  className="text-xs text-gray-600"
                >
                  Quarter
                </label>
                <select
                  id="cmp08-quarter"
                  className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                  value={quarter}
                  onChange={(e) => setQuarter(e.target.value)}
                >
                  <option>Q1 (Apr-Jun 2024)</option>
                  <option>Q2 (Jul-Sep 2024)</option>
                  <option>Q3 (Oct-Dec 2024)</option>
                  <option>Q4 (Jan-Mar 2024)</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="cmp08-taxrate"
                  className="text-xs text-gray-600"
                >
                  Tax Rate
                </label>
                <input
                  id="cmp08-taxrate"
                  className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                  value="1% (Composition Rate)"
                  readOnly
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-gray-50 p-4 rounded border border-gray-200">
                <h4 className="text-sm font-semibold text-gov-navy mb-3">
                  A. Tax on Outward Supplies (Turnover)
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="cmp08-outward"
                      className="text-xs text-gray-600"
                    >
                      Aggregate Turnover (Outward) (₹) *
                    </label>
                    <input
                      id="cmp08-outward"
                      type="number"
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                      value={form.outward}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, outward: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cmp08-inward"
                      className="text-xs text-gray-600"
                    >
                      Inward Supplies (Reverse Charge) (₹)
                    </label>
                    <input
                      id="cmp08-inward"
                      type="number"
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                      value={form.inward}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, inward: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cmp08-net"
                      className="text-xs text-gray-600"
                    >
                      Net Taxable Turnover (₹)
                    </label>
                    <input
                      id="cmp08-net"
                      type="number"
                      className="w-full border border-gray-300 bg-gray-100 rounded px-2 py-1.5 text-sm"
                      value={net || ""}
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded border border-gray-200">
                <h4 className="text-sm font-semibold text-gov-navy mb-3">
                  B. Tax Payable
                </h4>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <label
                      htmlFor="cmp08-tax"
                      className="text-xs text-gray-600"
                    >
                      Tax Payable (Auto) (₹)
                    </label>
                    <input
                      id="cmp08-tax"
                      className="w-full border border-gray-300 bg-gray-100 rounded px-2 py-1.5 text-sm"
                      value={computedTax}
                      readOnly
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cmp08-interest"
                      className="text-xs text-gray-600"
                    >
                      Interest (₹)
                    </label>
                    <input
                      id="cmp08-interest"
                      type="number"
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                      value={form.interest}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, interest: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cmp08-latefee"
                      className="text-xs text-gray-600"
                    >
                      Late Fee (₹)
                    </label>
                    <input
                      id="cmp08-latefee"
                      type="number"
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                      value={form.lateFee}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, lateFee: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cmp08-other"
                      className="text-xs text-gray-600"
                    >
                      Other (₹)
                    </label>
                    <input
                      id="cmp08-other"
                      type="number"
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                      value={form.other}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, other: e.target.value }))
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded border border-blue-200 flex justify-between items-center">
                <span className="text-sm font-semibold text-gov-navy">
                  Total Amount Payable
                </span>
                <span className="text-lg font-bold text-gov-navy">
                  ₹
                  {(
                    Number.parseFloat(computedTax) +
                    (Number.parseFloat(form.interest) || 0) +
                    (Number.parseFloat(form.lateFee) || 0)
                  ).toFixed(2)}
                </span>
              </div>
            </div>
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
                toast.success("CMP-08 filed and challan generated!");
              }}
              disabled={submitted}
              className="bg-gov-navy text-white text-sm px-6 py-2 rounded disabled:opacity-60"
            >
              File & Pay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
