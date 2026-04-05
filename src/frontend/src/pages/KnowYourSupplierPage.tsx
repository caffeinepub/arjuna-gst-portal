import PageTitle from "@/components/common/PageTitle";
import { AlertTriangle, CheckCircle, Info, Search } from "lucide-react";
import { useState } from "react";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

type FilingStatus = "filed" | "not-filed" | "late" | "na";

const mockCompliance: Record<string, FilingStatus> = {
  "Jan-2024": "filed",
  "Feb-2024": "filed",
  "Mar-2024": "late",
  "Apr-2024": "filed",
  "May-2024": "filed",
  "Jun-2024": "not-filed",
  "Jul-2024": "filed",
  "Aug-2024": "filed",
  "Sep-2024": "filed",
  "Oct-2024": "na",
  "Nov-2024": "na",
  "Dec-2024": "na",
};

const mockGstr1: Record<string, FilingStatus> = {
  "Jan-2024": "filed",
  "Feb-2024": "filed",
  "Mar-2024": "filed",
  "Apr-2024": "filed",
  "May-2024": "late",
  "Jun-2024": "not-filed",
  "Jul-2024": "filed",
  "Aug-2024": "filed",
  "Sep-2024": "filed",
  "Oct-2024": "na",
  "Nov-2024": "na",
  "Dec-2024": "na",
};

const statusStyle: Record<FilingStatus, string> = {
  filed: "bg-green-500 text-white",
  "not-filed": "bg-red-500 text-white",
  late: "bg-yellow-400 text-gray-900",
  na: "bg-gray-200 text-gray-400",
};

const statusLabel: Record<FilingStatus, string> = {
  filed: "Filed",
  "not-filed": "Not Filed",
  late: "Late Filed",
  na: "N/A",
};

export default function KnowYourSupplierPage() {
  const [gstin, setGstin] = useState("");
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = () => {
    if (!gstin) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSearched(true);
    }, 800);
  };

  const filed = Object.values(mockCompliance).filter(
    (v) => v === "filed",
  ).length;
  const late = Object.values(mockCompliance).filter((v) => v === "late").length;
  const notFiled = Object.values(mockCompliance).filter(
    (v) => v === "not-filed",
  ).length;
  const total = 9;
  const complianceRate = Math.round(((filed + late) / total) * 100);
  const riskLevel =
    complianceRate >= 90 ? "Low" : complianceRate >= 70 ? "Medium" : "High";
  const riskColor =
    riskLevel === "Low"
      ? "text-green-600 bg-green-50 border-green-200"
      : riskLevel === "Medium"
        ? "text-yellow-700 bg-yellow-50 border-yellow-200"
        : "text-red-600 bg-red-50 border-red-200";

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Know Your Supplier (KYS)"
        subtitle="Verify supplier GST compliance before claiming Input Tax Credit"
      />

      <div className="flex items-center gap-2 mb-4 p-3 bg-blue-50 border border-blue-200 rounded-sm text-sm text-blue-800">
        <Info size={16} className="flex-shrink-0" />
        KYS helps you assess the filing compliance of your suppliers. ITC can
        only be claimed if the supplier has filed GSTR-1 and GSTR-3B.
      </div>

      {/* Search */}
      <div className="bg-white border border-gov-border shadow-xs rounded-sm p-4 mb-4">
        <div className="flex gap-2 max-w-lg">
          <div className="flex-1">
            <label
              htmlFor="gstin-input"
              className="block text-xs font-medium text-gov-text mb-1"
            >
              Supplier GSTIN <span className="text-red-500">*</span>
            </label>
            <input
              id="gstin-input"
              value={gstin}
              onChange={(e) => setGstin(e.target.value.toUpperCase())}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm font-mono"
              placeholder="Enter 15-digit GSTIN (e.g. 27AABCU9603R1ZX)"
              maxLength={15}
            />
          </div>
          <div className="flex items-end">
            <button
              type="button"
              onClick={handleSearch}
              disabled={loading}
              className="flex items-center gap-2 bg-gov-accent text-white px-5 py-2 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
            >
              <Search size={14} /> {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </div>
      </div>

      {searched && (
        <div className="space-y-4">
          {/* Supplier Profile */}
          <div className="bg-white border border-gov-border shadow-xs rounded-sm">
            <div
              className="px-4 py-3 border-b border-gov-border"
              style={{ backgroundColor: "#0B6FA6" }}
            >
              <h2 className="text-white font-semibold text-sm">
                Supplier Profile
              </h2>
            </div>
            <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-xs text-gov-muted">GSTIN</div>
                <div className="font-mono text-sm font-semibold">
                  {gstin || "27AABCU9603R1ZX"}
                </div>
              </div>
              <div>
                <div className="text-xs text-gov-muted">Legal Name</div>
                <div className="text-sm font-semibold">
                  Tech Solutions Pvt Ltd
                </div>
              </div>
              <div>
                <div className="text-xs text-gov-muted">Registration Date</div>
                <div className="text-sm">01-Jul-2017</div>
              </div>
              <div>
                <div className="text-xs text-gov-muted">
                  Registration Status
                </div>
                <div>
                  <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-medium">
                    Active
                  </span>
                </div>
              </div>
              <div>
                <div className="text-xs text-gov-muted">State</div>
                <div className="text-sm">Maharashtra</div>
              </div>
              <div>
                <div className="text-xs text-gov-muted">Taxpayer Type</div>
                <div className="text-sm">Regular</div>
              </div>
              <div>
                <div className="text-xs text-gov-muted">Constitution</div>
                <div className="text-sm">Private Limited Company</div>
              </div>
              <div>
                <div className="text-xs text-gov-muted">Last Updated</div>
                <div className="text-sm">01-Aug-2024</div>
              </div>
            </div>
          </div>

          {/* Risk + Compliance Rate */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`border rounded-sm p-4 text-center ${riskColor}`}>
              {riskLevel === "Low" ? (
                <CheckCircle size={32} className="mx-auto mb-2" />
              ) : (
                <AlertTriangle size={32} className="mx-auto mb-2" />
              )}
              <div className="text-2xl font-bold">{riskLevel} Risk</div>
              <div className="text-xs mt-1">Supplier Risk Level</div>
            </div>
            <div className="bg-white border border-gov-border rounded-sm p-4 text-center">
              <div className="text-3xl font-bold text-gov-accent">
                {complianceRate}%
              </div>
              <div className="text-xs text-gov-muted mt-1">
                Overall Compliance Rate (12M)
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${complianceRate}%` }}
                />
              </div>
            </div>
            <div className="bg-white border border-gov-border rounded-sm p-4">
              <div className="text-xs font-semibold text-gov-navy mb-2">
                ITC Safe Harbor Analysis
              </div>
              {filed > 7 ? (
                <div className="flex items-start gap-2 text-green-700 text-xs">
                  <CheckCircle size={14} className="flex-shrink-0 mt-0.5" />
                  <span>
                    Supplier has strong filing record. ITC claims are generally
                    safe.
                  </span>
                </div>
              ) : (
                <div className="flex items-start gap-2 text-red-600 text-xs">
                  <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
                  <span>
                    Supplier has gaps in filing. Verify GSTR-2A before claiming
                    ITC.
                  </span>
                </div>
              )}
              <div className="mt-2 grid grid-cols-3 gap-1 text-center">
                <div className="bg-green-50 rounded p-1">
                  <div className="text-green-700 font-bold text-sm">
                    {filed}
                  </div>
                  <div className="text-xs text-gov-muted">Filed</div>
                </div>
                <div className="bg-yellow-50 rounded p-1">
                  <div className="text-yellow-700 font-bold text-sm">
                    {late}
                  </div>
                  <div className="text-xs text-gov-muted">Late</div>
                </div>
                <div className="bg-red-50 rounded p-1">
                  <div className="text-red-600 font-bold text-sm">
                    {notFiled}
                  </div>
                  <div className="text-xs text-gov-muted">Not Filed</div>
                </div>
              </div>
            </div>
          </div>

          {/* Monthly Filing Grid */}
          <div className="bg-white border border-gov-border shadow-xs rounded-sm">
            <div className="px-4 py-3 border-b border-gov-border bg-gov-navy">
              <h2 className="text-white font-semibold text-sm">
                Monthly Filing Status - FY 2024
              </h2>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-6 md:grid-cols-12 gap-1 mb-2">
                {months.map((m) => (
                  <div key={m} className="text-center">
                    <div className="text-xs text-gov-muted mb-1">{m}</div>
                  </div>
                ))}
              </div>
              <div className="mb-4">
                <div className="text-xs font-semibold text-gov-navy mb-1">
                  GSTR-3B
                </div>
                <div className="grid grid-cols-6 md:grid-cols-12 gap-1">
                  {months.map((m) => {
                    const key = `${m}-2024`;
                    const st = mockCompliance[key] || "na";
                    return (
                      <div
                        key={m}
                        title={statusLabel[st]}
                        className={`h-7 rounded text-xs flex items-center justify-center font-bold cursor-default ${statusStyle[st]}`}
                      >
                        {st === "filed"
                          ? "✓"
                          : st === "not-filed"
                            ? "✗"
                            : st === "late"
                              ? "L"
                              : "-"}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gov-navy mb-1">
                  GSTR-1
                </div>
                <div className="grid grid-cols-6 md:grid-cols-12 gap-1">
                  {months.map((m) => {
                    const key = `${m}-2024`;
                    const st = mockGstr1[key] || "na";
                    return (
                      <div
                        key={m}
                        title={statusLabel[st]}
                        className={`h-7 rounded text-xs flex items-center justify-center font-bold cursor-default ${statusStyle[st]}`}
                      >
                        {st === "filed"
                          ? "✓"
                          : st === "not-filed"
                            ? "✗"
                            : st === "late"
                              ? "L"
                              : "-"}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex gap-4 mt-3">
                {[
                  { c: "bg-green-500", l: "Filed" },
                  { c: "bg-yellow-400", l: "Late" },
                  { c: "bg-red-500", l: "Not Filed" },
                  { c: "bg-gray-200", l: "N/A" },
                ].map((l) => (
                  <div
                    key={l.l}
                    className="flex items-center gap-1 text-xs text-gov-muted"
                  >
                    <div className={`w-4 h-4 rounded ${l.c}`} />
                    {l.l}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              className="border border-gov-border px-4 py-2 rounded text-sm hover:bg-gov-light"
            >
              Export Compliance Report (PDF)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
