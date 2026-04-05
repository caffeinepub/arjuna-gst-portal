import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

export default function NilReturnPage() {
  const [returnType, setReturnType] = useState("GSTR-1");
  const [period, setPeriod] = useState("January 2024");
  const [reason, setReason] = useState("");
  const [filed, setFiled] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="Nil Return Filing"
          subtitle="File nil return when there are no transactions for the period"
        />

        <div className="bg-yellow-50 border border-yellow-300 rounded p-3 mb-4 text-sm text-yellow-800">
          <strong>Note:</strong> A Nil return is to be filed when you have NIL
          outward supplies AND NIL inward supplies attracting reverse charge AND
          NIL ITC claims AND NIL tax liability for the period.
        </div>

        {filed ? (
          <div className="bg-white border border-gray-200 rounded shadow-sm p-8 text-center">
            <div className="text-green-500 text-5xl mb-3">✓</div>
            <h3 className="text-xl font-bold text-green-700">
              Nil Return Filed Successfully!
            </h3>
            <div className="mt-4 bg-gray-50 rounded p-4 inline-block text-left">
              <div className="text-sm">
                <span className="text-gray-500">Return Type:</span>{" "}
                <span className="font-bold">{returnType}</span>
              </div>
              <div className="text-sm mt-1">
                <span className="text-gray-500">Period:</span>{" "}
                <span className="font-bold">{period}</span>
              </div>
              <div className="text-sm mt-1">
                <span className="text-gray-500">ARN:</span>{" "}
                <span className="font-mono font-bold">
                  ARN-NIL-{Date.now()}
                </span>
              </div>
              <div className="text-sm mt-1">
                <span className="text-gray-500">Filing Date:</span>{" "}
                <span className="font-bold">
                  {new Date().toLocaleDateString("en-IN")}
                </span>
              </div>
            </div>
            <div className="flex gap-3 justify-center mt-4">
              <button
                type="button"
                onClick={() => toast.success("ARN downloaded")}
                className="bg-gov-navy text-white text-sm px-4 py-2 rounded"
              >
                Download Receipt
              </button>
              <button
                type="button"
                onClick={() => setFiled(false)}
                className="bg-gray-200 text-gray-700 text-sm px-4 py-2 rounded"
              >
                File Another
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
              Nil Return Details
            </div>
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="nilret-1-gstin"
                    className="text-xs font-medium text-gray-700"
                  >
                    GSTIN
                  </label>
                  <input
                    id="nilret-1-gstin"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value="29AABCT1332L1ZD"
                    readOnly
                  />
                </div>
                <div>
                  <label
                    htmlFor="nilret-2-return-type"
                    className="text-xs font-medium text-gray-700"
                  >
                    Return Type *
                  </label>
                  <select
                    id="nilret-2-return-type"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={returnType}
                    onChange={(e) => setReturnType(e.target.value)}
                  >
                    <option>GSTR-1</option>
                    <option>GSTR-3B</option>
                    <option>GSTR-4</option>
                    <option>GSTR-5</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="nilret-3-tax-period"
                    className="text-xs font-medium text-gray-700"
                  >
                    Tax Period *
                  </label>
                  <select
                    id="nilret-3-tax-period"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                  >
                    {[
                      "January 2024",
                      "February 2024",
                      "March 2024",
                      "April 2024",
                    ].map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded border border-gray-200">
                <h4 className="text-sm font-semibold text-gov-navy mb-3">
                  Confirmation Checklist
                </h4>
                {[
                  "There are no outward taxable supplies during this period",
                  "There are no inward supplies attracting reverse charge",
                  "No ITC is being claimed for this period",
                  "There is no tax liability for this period",
                ].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-2 mb-2 cursor-pointer"
                  >
                    <input type="checkbox" className="rounded" required />
                    <span className="text-sm text-gray-700">{item}</span>
                  </label>
                ))}
              </div>

              <div>
                <label
                  htmlFor="nilret-4-reason-for-nil-retur"
                  className="text-xs font-medium text-gray-700"
                >
                  Reason for Nil Return (Optional)
                </label>
                <textarea
                  id="nilret-4-reason-for-nil-retur"
                  rows={3}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm mt-1"
                  placeholder="e.g., Business was dormant, seasonal business, etc."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFiled(true);
                    toast.success(
                      `Nil ${returnType} for ${period} filed successfully!`,
                    );
                  }}
                  className="bg-gov-navy text-white text-sm px-6 py-2 rounded"
                >
                  File Nil Return
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
