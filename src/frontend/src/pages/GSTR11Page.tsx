import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

export default function GSTR11Page() {
  const [period, setPeriod] = useState("January 2024");
  const [uin, setUin] = useState("0005AA0000A1234Z");
  const [submitted, setSubmitted] = useState(false);

  const purchases = [
    {
      gstin: "27AAPFU0939F1ZV",
      name: "ABC Suppliers",
      inv: "INV-001",
      date: "2024-01-05",
      value: 500000,
      igst: 45000,
    },
    {
      gstin: "29AABCT1332L1ZD",
      name: "XYZ Traders",
      inv: "INV-002",
      date: "2024-01-12",
      value: 250000,
      igst: 22500,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="GSTR-11 - UIN Holder Return"
          subtitle="Return for persons having Unique Identification Number (Embassies, UN Bodies, etc.)"
        />

        <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-4 text-sm text-blue-700">
          GSTR-11 is to be filed by persons who have been issued a Unique
          Identification Number (UIN) for claiming refund of taxes paid on
          goods/services purchased by them.
        </div>

        <div className="bg-white border border-gray-200 rounded shadow-sm mb-4">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
            Return Period & UIN Details
          </div>
          <div className="p-4 grid grid-cols-3 gap-4">
            <div>
              <label htmlFor="gstr-1-uin" className="text-xs text-gray-600">
                UIN *
              </label>
              <input
                id="gstr-1-uin"
                className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                value={uin}
                onChange={(e) => setUin(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="gstr-2-tax-period"
                className="text-xs text-gray-600"
              >
                Tax Period
              </label>
              <select
                id="gstr-2-tax-period"
                className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
              >
                {["January 2024", "February 2024", "March 2024"].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <div className="self-end text-xs text-gray-500">
              Organization:{" "}
              <span className="font-bold">Embassy of Test Country</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="px-4 py-3 bg-gov-light border-b border-gray-200">
            <span className="text-sm font-semibold text-gov-navy">
              Table 3 - Details of Inward Supplies
            </span>
          </div>
          <div className="p-4">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gov-light">
                  {[
                    "GSTIN of Supplier",
                    "Supplier Name",
                    "Invoice No",
                    "Invoice Date",
                    "Invoice Value (₹)",
                    "Integrated Tax (₹)",
                  ].map((h) => (
                    <th
                      key={h}
                      className="border border-gray-300 px-2 py-2 text-left"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {purchases.map((p, i) => (
                  <tr
                    key={p.inv}
                    className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="border border-gray-200 px-2 py-2 font-mono">
                      {p.gstin}
                    </td>
                    <td className="border border-gray-200 px-2 py-2">
                      {p.name}
                    </td>
                    <td className="border border-gray-200 px-2 py-2">
                      {p.inv}
                    </td>
                    <td className="border border-gray-200 px-2 py-2">
                      {p.date}
                    </td>
                    <td className="border border-gray-200 px-2 py-2 text-right">
                      ₹{p.value.toLocaleString()}
                    </td>
                    <td className="border border-gray-200 px-2 py-2 text-right">
                      ₹{p.igst.toLocaleString()}
                    </td>
                  </tr>
                ))}
                <tr className="font-bold bg-gov-light">
                  <td className="border border-gray-200 px-2 py-2" colSpan={4}>
                    Total
                  </td>
                  <td className="border border-gray-200 px-2 py-2 text-right">
                    ₹7,50,000
                  </td>
                  <td className="border border-gray-200 px-2 py-2 text-right">
                    ₹67,500
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-3">
            <button
              type="button"
              onClick={() => {
                setSubmitted(true);
                toast.success("GSTR-11 filed! ARN: ARN-2024-GSTR11-001");
              }}
              disabled={submitted}
              className="bg-gov-navy text-white text-sm px-6 py-2 rounded disabled:opacity-60"
            >
              File GSTR-11
            </button>
            <button
              type="button"
              onClick={() => toast.info("Refund claim submitted for ₹67,500")}
              className="border border-gov-navy text-gov-navy text-sm px-4 py-2 rounded"
            >
              Apply for Refund
            </button>
          </div>
          {submitted && (
            <div className="p-3 bg-green-50 text-green-700 text-sm font-semibold m-4 rounded border border-green-200">
              ✓ GSTR-11 Filed | ARN: ARN-2024-GSTR11-001
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
