import PageTitle from "@/components/common/PageTitle";
import { Calculator, Send } from "lucide-react";
import { useState } from "react";

const causes = [
  "Audit under Section 65",
  "Special Audit under Section 66",
  "Investigation/Search under Section 67",
  "Inspection under Section 71",
  "On own ascertainment before issue of Show Cause Notice",
  "On own ascertainment after issue of Show Cause Notice",
  "Voluntary payment for short-paid tax",
];

export default function VoluntaryPaymentPage() {
  const [cause, setCause] = useState("");
  const [period, setPeriod] = useState("");
  const [igst, setIgst] = useState("");
  const [cgst, setCgst] = useState("");
  const [sgst, setSgst] = useState("");
  const [cess, setCess] = useState("");
  const [showCalc, setShowCalc] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const totalTax =
    (Number(igst) || 0) +
    (Number(cgst) || 0) +
    (Number(sgst) || 0) +
    (Number(cess) || 0);
  const interest = Math.round((totalTax * 0.18 * 30) / 365);
  const penalty = cause.includes("after issue")
    ? Math.round(totalTax * 0.25)
    : 0;
  const netPayable = totalTax + interest + penalty;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="Voluntary Payment (DRC-03)"
        subtitle="Payment of tax, interest and penalty on voluntary basis or on direction"
      />

      {submitted ? (
        <div className="bg-white border border-gov-border shadow-xs rounded-sm p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send size={28} className="text-green-600" />
          </div>
          <h3 className="text-lg font-bold text-gov-navy mb-2">
            DRC-03 Submitted Successfully
          </h3>
          <p className="text-sm text-gov-muted mb-1">
            Payment Reference No.:{" "}
            <strong className="text-gov-accent">
              DRC03/2024/{Math.floor(100000 + Math.random() * 900000)}
            </strong>
          </p>
          <p className="text-xs text-gov-muted">
            Challan will be generated. Complete payment within 15 days.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 border border-gov-border px-4 py-2 rounded text-sm hover:bg-gov-light"
          >
            File Another
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Form */}
          <div className="bg-white border border-gov-border shadow-xs rounded-sm">
            <div
              className="px-4 py-3 border-b border-gov-border"
              style={{ backgroundColor: "#0B6FA6" }}
            >
              <h2 className="text-white font-semibold text-sm">
                DRC-03 Details
              </h2>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="field-1"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  GSTIN <span className="text-red-500">*</span>
                </label>
                <input
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  defaultValue="27AABCU9603R1ZX"
                />
              </div>
              <div>
                <label
                  htmlFor="field-2"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  Legal Name
                </label>
                <input
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm bg-gray-50"
                  defaultValue="ABC Enterprises"
                  readOnly
                />
              </div>
              <div className="md:col-span-2">
                <label
                  htmlFor="field-3"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  Cause of Payment <span className="text-red-500">*</span>
                </label>
                <select
                  value={cause}
                  onChange={(e) => setCause(e.target.value)}
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                >
                  <option value="">-- Select Cause --</option>
                  {causes.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="field-4"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  Tax Period (From) <span className="text-red-500">*</span>
                </label>
                <input
                  type="month"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="field-5"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  Tax Period (To)
                </label>
                <input
                  type="month"
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="field-6"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  Section Under Which Paid
                </label>
                <select className="w-full border border-gov-border rounded px-3 py-2 text-sm">
                  <option>
                    Section 73 (Fraud/Wilful misstatement not involved)
                  </option>
                  <option>
                    Section 74 (Fraud/Wilful misstatement involved)
                  </option>
                  <option>Section 76 (TCS)</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="field-7"
                  className="block text-xs font-medium text-gov-text mb-1"
                >
                  SCN Reference No. (if any)
                </label>
                <input
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  placeholder="Leave blank if voluntary"
                />
              </div>
            </div>
          </div>

          {/* Tax Heads */}
          <div className="bg-white border border-gov-border shadow-xs rounded-sm">
            <div className="px-4 py-3 border-b border-gov-border bg-gov-navy">
              <h2 className="text-white font-semibold text-sm">
                Tax / Interest / Penalty Breakup
              </h2>
            </div>
            <div className="p-4">
              <table className="w-full text-sm mb-4">
                <thead>
                  <tr className="bg-gov-light">
                    <th className="text-left px-3 py-2 text-xs font-semibold text-gov-navy">
                      Tax Head
                    </th>
                    <th className="text-right px-3 py-2 text-xs font-semibold text-gov-navy">
                      Tax (₹)
                    </th>
                    <th className="text-right px-3 py-2 text-xs font-semibold text-gov-navy">
                      Interest (₹)
                    </th>
                    <th className="text-right px-3 py-2 text-xs font-semibold text-gov-navy">
                      Penalty (₹)
                    </th>
                    <th className="text-right px-3 py-2 text-xs font-semibold text-gov-navy">
                      Total (₹)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      label: "Integrated Tax (IGST)",
                      val: igst,
                      setter: setIgst,
                    },
                    { label: "Central Tax (CGST)", val: cgst, setter: setCgst },
                    {
                      label: "State/UT Tax (SGST/UTGST)",
                      val: sgst,
                      setter: setSgst,
                    },
                    { label: "GST Cess", val: cess, setter: setCess },
                  ].map((row) => {
                    const tax = Number(row.val) || 0;
                    const rowInterest = Math.round((tax * 0.18 * 30) / 365);
                    const rowPenalty = cause.includes("after issue")
                      ? Math.round(tax * 0.25)
                      : 0;
                    return (
                      <tr
                        key={row.label}
                        className="border-b border-gov-border"
                      >
                        <td className="px-3 py-2">{row.label}</td>
                        <td className="px-3 py-2">
                          <input
                            type="number"
                            value={row.val}
                            onChange={(e) => row.setter(e.target.value)}
                            className="w-28 border border-gov-border rounded px-2 py-1 text-sm text-right"
                            placeholder="0.00"
                          />
                        </td>
                        <td className="text-right px-3 py-2 text-gov-muted">
                          {rowInterest
                            ? rowInterest.toLocaleString("en-IN")
                            : "-"}
                        </td>
                        <td className="text-right px-3 py-2 text-red-600">
                          {rowPenalty
                            ? rowPenalty.toLocaleString("en-IN")
                            : "-"}
                        </td>
                        <td className="text-right px-3 py-2 font-medium">
                          {(tax + rowInterest + rowPenalty).toLocaleString(
                            "en-IN",
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="bg-gov-navy text-white rounded p-4">
                <div className="grid grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold">
                      ₹{totalTax.toLocaleString("en-IN")}
                    </div>
                    <div className="text-xs text-gray-300">Total Tax</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-yellow-400">
                      ₹{interest.toLocaleString("en-IN")}
                    </div>
                    <div className="text-xs text-gray-300">Interest</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-red-400">
                      ₹{penalty.toLocaleString("en-IN")}
                    </div>
                    <div className="text-xs text-gray-300">Penalty</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-green-400">
                      ₹{netPayable.toLocaleString("en-IN")}
                    </div>
                    <div className="text-xs text-gray-300">Net Payable</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setShowCalc(!showCalc)}
              className="flex items-center gap-2 border border-gov-border px-4 py-2 rounded text-sm hover:bg-gov-light"
            >
              <Calculator size={14} /> Interest Calculator
            </button>
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              disabled={!cause || netPayable === 0}
              className="flex items-center gap-2 bg-gov-accent text-white px-6 py-2 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
            >
              <Send size={14} /> Submit & Create Challan
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
