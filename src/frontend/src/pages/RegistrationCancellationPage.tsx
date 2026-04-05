import PageStepper from "@/components/common/PageStepper";
import PageTitle from "@/components/common/PageTitle";
import { AlertTriangle, Send } from "lucide-react";
import { useState } from "react";

const STEPS = [
  { label: "Basic Details" },
  { label: "Reason & Date" },
  { label: "Stock Details" },
  { label: "Declaration & Submit" },
];

const reasons = [
  "Business has been discontinued",
  "Business has been transferred, amalgamated, merged or demerged",
  "Change in constitution of business",
  "Opted for composition scheme",
  "Turnover below threshold limit",
  "The business is not liable to be registered under GST",
  "Death of proprietor",
  "Other",
];

export default function RegistrationCancellationPage() {
  const [step, setStep] = useState(1);
  const [reason, setReason] = useState("");
  const [effectiveDate, setEffectiveDate] = useState("");
  const [stockValue, setStockValue] = useState({
    inputs: "",
    capitalGoods: "",
    finishedGoods: "",
  });
  const [declared, setDeclared] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const taxOnInputs = stockValue.inputs
    ? Math.round(Number(stockValue.inputs) * 0.18)
    : 0;
  const taxOnCapital = stockValue.capitalGoods
    ? Math.round(Number(stockValue.capitalGoods) * 0.18)
    : 0;
  const taxOnFinished = stockValue.finishedGoods
    ? Math.round(Number(stockValue.finishedGoods) * 0.18)
    : 0;
  const totalTax = taxOnInputs + taxOnCapital + taxOnFinished;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="Cancellation of Registration"
        subtitle="Application for Cancellation of GST Registration (REG-16)"
      />

      <div className="flex items-start gap-2 mb-4 p-3 bg-amber-50 border border-amber-200 rounded-sm text-sm text-amber-800">
        <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
        Once registration is cancelled, you cannot file returns or generate
        e-Way Bills. Ensure all pending returns are filed before applying.
      </div>

      <PageStepper steps={STEPS} currentStep={step} />

      {submitted ? (
        <div className="bg-white border border-gov-border shadow-xs rounded-sm p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send size={28} className="text-green-600" />
          </div>
          <h3 className="text-lg font-bold text-gov-navy mb-2">
            Cancellation Application Submitted
          </h3>
          <p className="text-sm text-gov-muted mb-1">
            Application Reference Number (ARN):{" "}
            <strong className="text-gov-accent">AA270924012345A</strong>
          </p>
          <p className="text-xs text-gov-muted">
            The GST officer will process your application within 30 days. You
            will be notified via email/SMS.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-gov-border shadow-xs rounded-sm">
          {step === 1 && (
            <>
              <div
                className="px-4 py-3 border-b border-gov-border"
                style={{ backgroundColor: "#0B6FA6" }}
              >
                <h2 className="text-white font-semibold text-sm">
                  Basic Details
                </h2>
              </div>
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-gov-text mb-1">
                    GSTIN
                  </p>
                  <input
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    defaultValue="27AABCU9603R1ZX"
                    readOnly
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-gov-text mb-1">
                    Legal Name
                  </p>
                  <input
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm bg-gray-50"
                    defaultValue="ABC Enterprises"
                    readOnly
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-gov-text mb-1">
                    Trade Name
                  </p>
                  <input
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm bg-gray-50"
                    defaultValue="ABC Traders"
                    readOnly
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-gov-text mb-1">
                    Registration Date
                  </p>
                  <input
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm bg-gray-50"
                    defaultValue="01-Jul-2017"
                    readOnly
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-gov-text mb-1">
                    Type of Cancellation <span className="text-red-500">*</span>
                  </p>
                  <select className="w-full border border-gov-border rounded px-3 py-2 text-sm">
                    <option>Voluntary (by Taxpayer)</option>
                    <option>Suo-Moto (by Tax Officer)</option>
                  </select>
                </div>
                <div>
                  <p className="text-xs font-medium text-gov-text mb-1">
                    Last Tax Period Filed
                  </p>
                  <input
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    defaultValue="July 2024"
                  />
                </div>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <div
                className="px-4 py-3 border-b border-gov-border"
                style={{ backgroundColor: "#0B6FA6" }}
              >
                <h2 className="text-white font-semibold text-sm">
                  Reason & Effective Date
                </h2>
              </div>
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <p className="text-xs font-medium text-gov-text mb-1">
                    Reason for Cancellation{" "}
                    <span className="text-red-500">*</span>
                  </p>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  >
                    <option value="">-- Select Reason --</option>
                    {reasons.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <p className="text-xs font-medium text-gov-text mb-1">
                    Desired Effective Date{" "}
                    <span className="text-red-500">*</span>
                  </p>
                  <input
                    type="date"
                    value={effectiveDate}
                    onChange={(e) => setEffectiveDate(e.target.value)}
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-gov-text mb-1">
                    Date of Cancellation Order (if Suo-Moto)
                  </p>
                  <input
                    type="date"
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  />
                </div>
                {reason && (
                  <div className="md:col-span-2">
                    <p className="text-xs font-medium text-gov-text mb-1">
                      Additional Details
                    </p>
                    <textarea
                      rows={3}
                      className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                      placeholder="Provide any additional information..."
                    />
                  </div>
                )}
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <div
                className="px-4 py-3 border-b border-gov-border"
                style={{ backgroundColor: "#0B6FA6" }}
              >
                <h2 className="text-white font-semibold text-sm">
                  Stock Details on Date of Cancellation
                </h2>
              </div>
              <div className="p-4">
                <p className="text-xs text-gov-muted mb-4">
                  Provide details of inputs, semi-finished and finished goods,
                  capital goods held as on the effective date of cancellation.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-xs font-medium text-gov-text mb-1">
                      Inputs / Raw Materials (₹)
                    </p>
                    <input
                      type="number"
                      className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                      placeholder="0.00"
                      value={stockValue.inputs}
                      onChange={(e) =>
                        setStockValue({ ...stockValue, inputs: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gov-text mb-1">
                      Capital Goods (₹)
                    </p>
                    <input
                      type="number"
                      className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                      placeholder="0.00"
                      value={stockValue.capitalGoods}
                      onChange={(e) =>
                        setStockValue({
                          ...stockValue,
                          capitalGoods: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gov-text mb-1">
                      Finished Goods (₹)
                    </p>
                    <input
                      type="number"
                      className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                      placeholder="0.00"
                      value={stockValue.finishedGoods}
                      onChange={(e) =>
                        setStockValue({
                          ...stockValue,
                          finishedGoods: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="bg-gov-light border border-gov-border rounded p-4">
                  <h3 className="text-xs font-bold text-gov-navy mb-2">
                    ITC Reversal Calculation (@ 18%)
                  </h3>
                  <div className="gov-table-wrap overflow-x-auto">
                    <table className="w-full text-sm">
                      <tbody>
                        <tr className="border-b border-gov-border">
                          <td className="py-1 text-gov-text">Tax on Inputs</td>
                          <td className="text-right font-medium">
                            ₹{taxOnInputs.toLocaleString("en-IN")}
                          </td>
                        </tr>
                        <tr className="border-b border-gov-border">
                          <td className="py-1 text-gov-text">
                            Tax on Capital Goods
                          </td>
                          <td className="text-right font-medium">
                            ₹{taxOnCapital.toLocaleString("en-IN")}
                          </td>
                        </tr>
                        <tr className="border-b border-gov-border">
                          <td className="py-1 text-gov-text">
                            Tax on Finished Goods
                          </td>
                          <td className="text-right font-medium">
                            ₹{taxOnFinished.toLocaleString("en-IN")}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-1 font-bold text-gov-navy">
                            Total ITC to Reverse
                          </td>
                          <td className="text-right font-bold text-red-600">
                            ₹{totalTax.toLocaleString("en-IN")}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}
          {step === 4 && (
            <>
              <div
                className="px-4 py-3 border-b border-gov-border"
                style={{ backgroundColor: "#0B6FA6" }}
              >
                <h2 className="text-white font-semibold text-sm">
                  Declaration & Submit
                </h2>
              </div>
              <div className="p-4 space-y-4">
                <div className="bg-gray-50 border border-gov-border rounded p-3 text-xs text-gov-text space-y-1">
                  <p>
                    <strong>Summary:</strong>
                  </p>
                  <p>Reason: {reason || "Not specified"}</p>
                  <p>Effective Date: {effectiveDate || "Not specified"}</p>
                  <p>
                    Total ITC to Reverse: ₹{totalTax.toLocaleString("en-IN")}
                  </p>
                </div>
                <label className="flex items-start gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-0.5"
                    checked={declared}
                    onChange={(e) => setDeclared(e.target.checked)}
                  />
                  <span>
                    I hereby declare that the information furnished in this
                    application is true and correct to the best of my knowledge
                    and belief.
                  </span>
                </label>
                <div>
                  <p className="text-xs font-medium text-gov-text mb-2">
                    Verification Method
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <label className="flex items-center gap-2 text-sm">
                      <input type="radio" name="verify" defaultChecked /> EVC
                      (OTP based)
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                      <input type="radio" name="verify" /> DSC (Digital
                      Signature)
                    </label>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  disabled={!declared}
                  className="flex items-center gap-2 bg-red-600 text-white px-6 py-2 rounded text-sm hover:bg-red-700 disabled:opacity-50"
                >
                  <Send size={14} /> Submit Cancellation Application
                </button>
              </div>
            </>
          )}
          <div className="px-4 pb-4 flex gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="border border-gov-border px-6 py-2 rounded text-sm hover:bg-gov-light"
              >
                &larr; Back
              </button>
            )}
            {step < 4 && (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="bg-gov-accent text-white px-6 py-2 rounded text-sm hover:bg-blue-700"
              >
                Save & Continue &rarr;
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
