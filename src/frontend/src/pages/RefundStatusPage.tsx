import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

const refundApplications = [
  {
    arn: "ARN-RFD-2024-001",
    date: "2024-01-05",
    amount: 45000,
    type: "Excess ITC",
    status: "Under Process",
    stage: "Deficiency Memo Issued",
  },
  {
    arn: "ARN-RFD-2024-002",
    date: "2024-01-20",
    amount: 120000,
    type: "Export Refund",
    status: "Sanctioned",
    stage: "Amount Credited",
  },
  {
    arn: "ARN-RFD-2024-003",
    date: "2024-02-10",
    amount: 25000,
    type: "Tax Paid Excess",
    status: "Pending",
    stage: "Application Submitted",
  },
];

const stages = [
  "Application Submitted",
  "Acknowledgement Issued",
  "Processing",
  "Query/Deficiency Memo",
  "Reply Received",
  "Sanctioned/Rejected",
  "Amount Credited",
];

export default function RefundStatusPage() {
  const [arn, setArn] = useState("");
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<(typeof refundApplications)[0] | null>(
    null,
  );

  const handleSearch = () => {
    if (!arn) {
      toast.error("Enter ARN");
      return;
    }
    const found = refundApplications.find((r) =>
      r.arn.toLowerCase().includes(arn.toLowerCase()),
    );
    if (found) {
      setResult(found);
      setSearched(true);
    } else {
      toast.error("ARN not found");
      setResult(null);
      setSearched(true);
    }
  };

  const getStageIdx = (stage: string) => stages.indexOf(stage);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="Track Refund Application Status"
          subtitle="Track the status of your refund applications filed with GST"
        />

        {/* Search */}
        <div className="bg-white border border-gray-200 rounded shadow-sm mb-4">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
            Search by ARN
          </div>
          <div className="p-4 flex gap-3 items-end">
            <div className="flex-1">
              <label htmlFor="refund-arn" className="text-xs text-gray-600">
                ARN Number *
              </label>
              <input
                id="refund-arn"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm mt-1"
                placeholder="Enter ARN (e.g. ARN-RFD-2024-001)"
                value={arn}
                onChange={(e) => setArn(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={handleSearch}
              className="bg-gov-navy text-white text-sm px-6 py-2 rounded"
            >
              Track
            </button>
          </div>
        </div>

        {/* All Applications */}
        <div className="bg-white border border-gray-200 rounded shadow-sm mb-4">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
            My Refund Applications
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gov-light">
                {[
                  "ARN",
                  "Filing Date",
                  "Amount (₹)",
                  "Refund Type",
                  "Current Stage",
                  "Status",
                  "Actions",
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
              {refundApplications.map((r, i) => (
                <tr
                  key={r.arn}
                  className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="border border-gray-200 px-3 py-2 text-blue-700 font-medium">
                    {r.arn}
                  </td>
                  <td className="border border-gray-200 px-3 py-2">{r.date}</td>
                  <td className="border border-gray-200 px-3 py-2 text-right">
                    ₹{r.amount.toLocaleString()}
                  </td>
                  <td className="border border-gray-200 px-3 py-2">{r.type}</td>
                  <td className="border border-gray-200 px-3 py-2">
                    {r.stage}
                  </td>
                  <td className="border border-gray-200 px-3 py-2">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${
                        r.status === "Sanctioned"
                          ? "bg-green-100 text-green-700"
                          : r.status === "Under Process"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="border border-gray-200 px-3 py-2">
                    <button
                      type="button"
                      onClick={() => {
                        setArn(r.arn);
                        setResult(r);
                        setSearched(true);
                      }}
                      className="text-xs text-blue-600 hover:underline"
                    >
                      Track
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ARN Tracking Result */}
        {searched && result && (
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
              Tracking: {result.arn}
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                {stages.map((s, i) => (
                  <div key={s} className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                        i <= getStageIdx(result.stage)
                          ? "bg-gov-navy border-gov-navy text-white"
                          : "bg-white border-gray-300 text-gray-400"
                      }`}
                    >
                      {i <= getStageIdx(result.stage) ? "✓" : i + 1}
                    </div>
                    <div
                      className={`text-center mt-1 text-xs max-w-16 ${
                        i === getStageIdx(result.stage)
                          ? "font-bold text-gov-navy"
                          : "text-gray-400"
                      }`}
                    >
                      {s}
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded p-3 text-sm text-blue-700">
                <strong>Current Status:</strong> {result.stage} |{" "}
                <strong>Amount:</strong> ₹{result.amount.toLocaleString()}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
