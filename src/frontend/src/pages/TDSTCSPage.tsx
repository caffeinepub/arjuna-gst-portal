import PageTitle from "@/components/common/PageTitle";
import { Download, Info, Send } from "lucide-react";
import { useState } from "react";

const tdsData = [
  {
    gstin: "27AABCU9603R1ZX",
    name: "Tech Solutions Pvt Ltd",
    contract: 500000,
    payment: 250000,
    tds: 2500,
    period: "Aug 2024",
    cert: "TDS/2024/001",
  },
  {
    gstin: "29AABCU9603R1ZY",
    name: "Infra Corp Ltd",
    contract: 800000,
    payment: 400000,
    tds: 4000,
    period: "Aug 2024",
    cert: "TDS/2024/002",
  },
  {
    gstin: "33AABCU9603R1ZD",
    name: "Tamil Nadu Traders",
    contract: 300000,
    payment: 150000,
    tds: 1500,
    period: "Aug 2024",
    cert: "TDS/2024/003",
  },
];

const tcsData = [
  {
    gstin: "27AAACG0569P1Z3",
    name: "Amazon Seller Services",
    netSupply: 1200000,
    tcs: 12000,
    period: "Aug 2024",
    return: "GSTR-8",
  },
  {
    gstin: "07AABCS0781D1ZL",
    name: "Flipkart Commerce",
    netSupply: 850000,
    tcs: 8500,
    period: "Aug 2024",
    return: "GSTR-8",
  },
];

export default function TDSTCSPage() {
  const [tab, setTab] = useState<"tds" | "tcs">("tds");
  const [month, setMonth] = useState("August 2024");

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="TDS / TCS Compliance"
        subtitle="Tax Deducted at Source (Sec 51) & Tax Collected at Source (Sec 52)"
      />

      <div className="flex items-center gap-2 mb-4 p-3 bg-blue-50 border border-blue-200 rounded-sm text-sm text-blue-800">
        <Info size={16} className="flex-shrink-0" />
        TDS under Section 51 applies to notified government/PSU deductors. TCS
        under Section 52 applies to e-commerce operators.
      </div>

      <div className="flex gap-4 mb-4">
        <button
          type="button"
          onClick={() => setTab("tds")}
          className={`px-6 py-2.5 text-sm font-semibold rounded ${
            tab === "tds"
              ? "bg-gov-accent text-white"
              : "bg-white border border-gov-border text-gov-navy hover:bg-gov-light"
          }`}
        >
          TDS - GSTR-7 (Section 51)
        </button>
        <button
          type="button"
          onClick={() => setTab("tcs")}
          className={`px-6 py-2.5 text-sm font-semibold rounded ${
            tab === "tcs"
              ? "bg-gov-accent text-white"
              : "bg-white border border-gov-border text-gov-navy hover:bg-gov-light"
          }`}
        >
          TCS - GSTR-8 (Section 52)
        </button>
      </div>

      {tab === "tds" && (
        <div className="space-y-4">
          <div className="bg-white border border-gov-border shadow-xs rounded-sm">
            <div
              className="px-4 py-3 border-b border-gov-border"
              style={{ backgroundColor: "#0B6FA6" }}
            >
              <h2 className="text-white font-semibold text-sm">
                GSTR-7 - TDS Details
              </h2>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label
                    htmlFor="field-1"
                    className="block text-xs font-medium text-gov-text mb-1"
                  >
                    Deductor GSTIN
                  </label>
                  <input
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    defaultValue="07AABCM1234A1Z5"
                  />
                </div>
                <div>
                  <label
                    htmlFor="field-2"
                    className="block text-xs font-medium text-gov-text mb-1"
                  >
                    Tax Period
                  </label>
                  <select
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                  >
                    {["August 2024", "July 2024", "June 2024"].map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="field-3"
                    className="block text-xs font-medium text-gov-text mb-1"
                  >
                    Deductor Type
                  </label>
                  <select className="w-full border border-gov-border rounded px-3 py-2 text-sm">
                    <option>Central Government</option>
                    <option>State Government</option>
                    <option>Local Authority</option>
                    <option>PSU</option>
                  </select>
                </div>
              </div>
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Deductee GSTIN</th>
                    <th>Trade Name</th>
                    <th>Contract Value (₹)</th>
                    <th>Amount Paid (₹)</th>
                    <th>TDS @ 1% (₹)</th>
                    <th>Period</th>
                    <th>TDS Certificate</th>
                  </tr>
                </thead>
                <tbody>
                  {tdsData.map((r, i) => (
                    <tr key={r.cert}>
                      <td>{i + 1}</td>
                      <td className="font-mono text-xs">{r.gstin}</td>
                      <td>{r.name}</td>
                      <td className="text-right">
                        {r.contract.toLocaleString("en-IN")}
                      </td>
                      <td className="text-right">
                        {r.payment.toLocaleString("en-IN")}
                      </td>
                      <td className="text-right font-semibold text-orange-700">
                        {r.tds.toLocaleString("en-IN")}
                      </td>
                      <td>{r.period}</td>
                      <td>
                        <button
                          type="button"
                          className="flex items-center gap-1 text-gov-accent text-xs hover:underline"
                        >
                          <Download size={12} />
                          {r.cert}
                        </button>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-gov-light font-semibold text-xs">
                    <td colSpan={5} className="text-right">
                      Total TDS Deducted:
                    </td>
                    <td className="text-right text-orange-700">
                      {tdsData
                        .reduce((s, r) => s + r.tds, 0)
                        .toLocaleString("en-IN")}
                    </td>
                    <td colSpan={2} />
                  </tr>
                </tbody>
              </table>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  className="bg-gov-accent text-white px-6 py-2 rounded text-sm hover:bg-blue-700"
                >
                  Add Deductee
                </button>
                <button
                  type="button"
                  className="flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded text-sm hover:bg-green-700"
                >
                  <Send size={14} /> File GSTR-7
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gov-border shadow-xs rounded-sm">
            <div className="px-4 py-3 border-b border-gov-border bg-gov-navy">
              <h2 className="text-white font-semibold text-sm">
                Refund of Excess TDS
              </h2>
            </div>
            <div className="p-4">
              <p className="text-sm text-gov-text mb-3">
                If TDS has been deducted in excess, the deductee can claim
                refund. Deductor must file amended GSTR-7 or the deductee can
                claim via RFD-01.
              </p>
              <button
                type="button"
                className="border border-gov-border px-4 py-2 rounded text-sm hover:bg-gov-light"
              >
                Apply for TDS Refund
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === "tcs" && (
        <div className="space-y-4">
          <div className="bg-white border border-gov-border shadow-xs rounded-sm">
            <div
              className="px-4 py-3 border-b border-gov-border"
              style={{ backgroundColor: "#0B6FA6" }}
            >
              <h2 className="text-white font-semibold text-sm">
                GSTR-8 - TCS Details
              </h2>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label
                    htmlFor="field-4"
                    className="block text-xs font-medium text-gov-text mb-1"
                  >
                    Operator GSTIN
                  </label>
                  <input
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    defaultValue="07AABCA1234B1Z8"
                  />
                </div>
                <div>
                  <label
                    htmlFor="field-5"
                    className="block text-xs font-medium text-gov-text mb-1"
                  >
                    Tax Period
                  </label>
                  <select className="w-full border border-gov-border rounded px-3 py-2 text-sm">
                    <option>August 2024</option>
                    <option>July 2024</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="field-6"
                    className="block text-xs font-medium text-gov-text mb-1"
                  >
                    Platform Type
                  </label>
                  <select className="w-full border border-gov-border rounded px-3 py-2 text-sm">
                    <option>E-Commerce Platform</option>
                    <option>Digital Services</option>
                  </select>
                </div>
              </div>
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Seller GSTIN</th>
                    <th>Platform Name</th>
                    <th>Net Value of Supplies (₹)</th>
                    <th>TCS @ 1% (₹)</th>
                    <th>Period</th>
                    <th>Return Type</th>
                  </tr>
                </thead>
                <tbody>
                  {tcsData.map((r, i) => (
                    <tr key={r.gstin}>
                      <td>{i + 1}</td>
                      <td className="font-mono text-xs">{r.gstin}</td>
                      <td>{r.name}</td>
                      <td className="text-right">
                        {r.netSupply.toLocaleString("en-IN")}
                      </td>
                      <td className="text-right font-semibold text-orange-700">
                        {r.tcs.toLocaleString("en-IN")}
                      </td>
                      <td>{r.period}</td>
                      <td>{r.return}</td>
                    </tr>
                  ))}
                  <tr className="bg-gov-light font-semibold text-xs">
                    <td colSpan={3} className="text-right">
                      Total:
                    </td>
                    <td className="text-right">
                      {tcsData
                        .reduce((s, r) => s + r.netSupply, 0)
                        .toLocaleString("en-IN")}
                    </td>
                    <td className="text-right text-orange-700">
                      {tcsData
                        .reduce((s, r) => s + r.tcs, 0)
                        .toLocaleString("en-IN")}
                    </td>
                    <td colSpan={2} />
                  </tr>
                </tbody>
              </table>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  className="bg-gov-accent text-white px-6 py-2 rounded text-sm hover:bg-blue-700"
                >
                  Add Seller
                </button>
                <button
                  type="button"
                  className="flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded text-sm hover:bg-green-700"
                >
                  <Send size={14} /> File GSTR-8
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
