import PageStepper from "@/components/common/PageStepper";
import PageTitle from "@/components/common/PageTitle";
import { AlertTriangle, Send } from "lucide-react";
import { useState } from "react";

const STEPS = [
  { label: "Registration Details" },
  { label: "Stock on Hand" },
  { label: "Tax Computation" },
  { label: "Declaration" },
];

export default function GSTR10Page() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [stock, setStock] = useState({
    inputs: "",
    capitalGoods: "",
    semiFinished: "",
    finishedGoods: "",
  });
  const [declared, setDeclared] = useState(false);

  const totalStock = Object.values(stock).reduce(
    (s, v) => s + (Number(v) || 0),
    0,
  );
  const taxPayable = Math.round(totalStock * 0.18);
  const itcReversed = Math.round(totalStock * 0.18 * 0.8);
  const netPayable = taxPayable - itcReversed;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="GSTR-10"
        subtitle="Final Return - To be filed after cancellation of GST Registration"
      />

      <div className="flex items-start gap-2 mb-4 p-3 bg-red-50 border border-red-200 rounded-sm text-sm text-red-800">
        <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
        GSTR-10 must be filed within 3 months from the date of cancellation
        order. Failure to file will result in best judgment assessment.
      </div>

      <PageStepper steps={STEPS} currentStep={step} />

      {submitted ? (
        <div className="bg-white border border-gov-border shadow-xs rounded-sm p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send size={28} className="text-green-600" />
          </div>
          <h3 className="text-lg font-bold text-gov-navy mb-2">
            GSTR-10 Filed Successfully!
          </h3>
          <p className="text-sm text-gov-muted">
            ARN: <strong className="text-gov-accent">AA270924GSTR10001</strong>
          </p>
          <p className="text-xs text-gov-muted mt-1">
            Net tax paid: ₹{netPayable.toLocaleString("en-IN")}. Acknowledgement
            sent to registered email.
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
                  Registration Details
                </h2>
              </div>
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: "GSTIN", value: "27AABCU9603R1ZX", readOnly: true },
                  {
                    label: "Legal Name",
                    value: "ABC Enterprises",
                    readOnly: true,
                  },
                ].map((f) => (
                  <div key={f.label}>
                    <p className="text-xs font-medium text-gov-text mb-1">
                      {f.label}
                    </p>
                    <input
                      className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                      defaultValue={f.value}
                      readOnly={f.readOnly}
                    />
                  </div>
                ))}
                <div>
                  <p className="text-xs font-medium text-gov-text mb-1">
                    Date of Cancellation Order
                  </p>
                  <input
                    type="date"
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    defaultValue="2024-08-15"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-gov-text mb-1">
                    Effective Date of Cancellation
                  </p>
                  <input
                    type="date"
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    defaultValue="2024-09-01"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-gov-text mb-1">
                    Last Return Filed (GSTIN)
                  </p>
                  <input
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    defaultValue="July 2024 (GSTR-3B)"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-gov-text mb-1">
                    Bank Account (for refund if any)
                  </p>
                  <input
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    placeholder="Account No."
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
                  Details of Stock Held on Effective Date
                </h2>
              </div>
              <div className="p-4">
                <p className="text-xs text-gov-muted mb-4">
                  Enter the value of goods held in stock on the effective date
                  of cancellation.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: "Inputs / Raw Materials", key: "inputs" },
                    { label: "Capital Goods", key: "capitalGoods" },
                    { label: "Semi-Finished Goods", key: "semiFinished" },
                    { label: "Finished Goods", key: "finishedGoods" },
                  ].map((f) => (
                    <div key={f.key}>
                      <p className="text-xs font-medium text-gov-text mb-1">
                        {f.label} (Value ₹)
                      </p>
                      <input
                        type="number"
                        value={stock[f.key as keyof typeof stock]}
                        onChange={(e) =>
                          setStock({ ...stock, [f.key]: e.target.value })
                        }
                        className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                        placeholder="0.00"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-gov-light rounded text-sm">
                  <strong>Total Stock Value:</strong> ₹
                  {totalStock.toLocaleString("en-IN")}
                </div>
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
                  Tax Computation
                </h2>
              </div>
              <div className="p-4">
                <div className="gov-table-wrap overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gov-light">
                      <tr>
                        <th className="text-left px-3 py-2">Particulars</th>
                        <th className="text-right px-3 py-2">Amount (₹)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gov-border">
                        <td className="px-3 py-2">Total value of stock</td>
                        <td className="text-right px-3 py-2">
                          {totalStock.toLocaleString("en-IN")}
                        </td>
                      </tr>
                      <tr className="border-b border-gov-border">
                        <td className="px-3 py-2">
                          Tax payable (@ 18% on stock value)
                        </td>
                        <td className="text-right px-3 py-2 text-red-600 font-medium">
                          {taxPayable.toLocaleString("en-IN")}
                        </td>
                      </tr>
                      <tr className="border-b border-gov-border">
                        <td className="px-3 py-2">
                          ITC to be reversed (on eligible goods)
                        </td>
                        <td className="text-right px-3 py-2 text-orange-700">
                          -{itcReversed.toLocaleString("en-IN")}
                        </td>
                      </tr>
                      <tr className="bg-gov-light font-bold">
                        <td className="px-3 py-2">Net Tax Payable</td>
                        <td className="text-right px-3 py-2 text-gov-accent">
                          ₹{netPayable.toLocaleString("en-IN")}
                        </td>
                      </tr>
                    </tbody>
                  </table>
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
                <div className="bg-gray-50 border border-gov-border rounded p-3 text-xs space-y-1">
                  <p>
                    Total Stock Value: ₹{totalStock.toLocaleString("en-IN")}
                  </p>
                  <p>Tax Payable: ₹{taxPayable.toLocaleString("en-IN")}</p>
                  <p>ITC Reversed: ₹{itcReversed.toLocaleString("en-IN")}</p>
                  <p className="font-bold">
                    Net Payable: ₹{netPayable.toLocaleString("en-IN")}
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
                    I declare that the details furnished above are true and
                    correct and that I am authorized to file this final return.
                  </span>
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="verify" defaultChecked /> EVC
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="verify" /> DSC
                  </label>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  disabled={!declared}
                  className="flex items-center gap-2 bg-gov-accent text-white px-6 py-2 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
                >
                  <Send size={14} /> File GSTR-10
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
                Next &rarr;
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
