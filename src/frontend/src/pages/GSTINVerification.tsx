import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { mockTaxpayers } from "../data/mockData";

const mockFilingHistory = [
  { period: "Apr 2024", gstr1: "Filed", gstr3b: "Filed", gstr9: "-" },
  { period: "May 2024", gstr1: "Filed", gstr3b: "Filed", gstr9: "-" },
  { period: "Jun 2024", gstr1: "Filed", gstr3b: "Not Filed", gstr9: "-" },
  { period: "Jul 2024", gstr1: "Not Filed", gstr3b: "Not Filed", gstr9: "-" },
  { period: "Aug 2024", gstr1: "Not Filed", gstr3b: "Not Filed", gstr9: "-" },
  { period: "FY 2023-24", gstr1: "-", gstr3b: "-", gstr9: "Filed" },
];

const hsnActivity = [
  {
    code: "7304",
    desc: "Tubes, pipes and hollow profiles, seamless, of iron or steel",
    rate: "18%",
  },
  {
    code: "7307",
    desc: "Tube or pipe fittings, of iron or steel",
    rate: "18%",
  },
  {
    code: "8302",
    desc: "Base metal mountings, fittings for furniture, doors",
    rate: "12%",
  },
  { code: "8471", desc: "Automatic data processing machines", rate: "18%" },
];

export default function GSTINVerification() {
  const [gstinInput, setGstinInput] = useState("");
  const [result, setResult] = useState<(typeof mockTaxpayers)[0] | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (!gstinInput.trim()) {
      toast.error("Please enter a GSTIN to verify");
      return;
    }
    if (gstinInput.length !== 15) {
      toast.error("GSTIN must be exactly 15 characters");
      return;
    }
    setSearched(true);
    const found = mockTaxpayers.find(
      (t) => t.gstin.toUpperCase() === gstinInput.toUpperCase(),
    );
    setResult(found || null);
    if (!found) toast.error(`No taxpayer found for GSTIN: ${gstinInput}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="GSTIN Verification"
        subtitle="Public GSTIN lookup - verify taxpayer details and registration status"
        icon={<Search size={20} />}
      />

      <div className="bg-blue-50 border border-blue-200 rounded p-3 text-xs text-blue-700 mb-4">
        <strong>Public Service:</strong> This service is available without
        login. GSTIN format: 2 digits (state code) + 10 digits (PAN) + 1 digit
        (entity number) + Z + 1 digit (check sum). Example: 07AABCU9603R1ZX
      </div>

      <SectionCard title="GSTIN Search">
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <label
              className="text-xs font-semibold text-gov-text block mb-1"
              htmlFor="gstinv-1-gstin"
            >
              GSTIN <span className="text-red-500">*</span>
            </label>
            <input
              id="gstinv-1-gstin"
              value={gstinInput}
              onChange={(e) => setGstinInput(e.target.value.toUpperCase())}
              placeholder="Enter 15-digit GSTIN (e.g., 07AABCU9603R1ZX)"
              maxLength={15}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm font-mono tracking-wider"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              data-ocid="gstin_verify.search_input"
            />
          </div>
          <Button
            onClick={handleSearch}
            className="bg-gov-accent text-white text-sm"
            data-ocid="gstin_verify.search_button"
          >
            <Search size={14} className="mr-1" /> Search
          </Button>
        </div>
        <p className="text-xs text-gov-muted mt-2">
          Try: 07AABCU9603R1ZX / 27AAECM4712A1Z2 / 36AADCR7512F1ZM
        </p>
      </SectionCard>

      {result && (
        <div className="mt-4 space-y-4">
          {/* Taxpayer Card */}
          <div className="bg-white border border-gov-border rounded-sm overflow-hidden">
            <div className="px-4 py-3" style={{ backgroundColor: "#0B6FA6" }}>
              <h2 className="text-white font-semibold text-sm">
                Taxpayer Details
              </h2>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gov-navy">
                    {result.businessName}
                  </h3>
                  <p className="text-sm text-gov-muted mt-0.5">{result.name}</p>
                </div>
                <StatusBadge status={result.status} />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: "GSTIN", value: result.gstin, mono: true },
                  { label: "PAN", value: result.pan, mono: true },
                  { label: "Business Type", value: result.businessType },
                  { label: "State", value: result.state },
                  {
                    label: "Registration Date",
                    value: result.registrationDate,
                  },
                  { label: "Status", value: result.status },
                ].map((item) => (
                  <div key={item.label}>
                    <span className="text-xs text-gov-muted block">
                      {item.label}
                    </span>
                    <span
                      className={`text-sm font-semibold text-gov-navy ${item.mono ? "font-mono" : ""}`}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-gov-border">
                <span className="text-xs text-gov-muted block mb-1">
                  Principal Place of Business
                </span>
                <span className="text-sm text-gov-text">{result.address}</span>
              </div>
            </div>
          </div>

          {/* Nature of Business */}
          <SectionCard title="Nature of Business Activities">
            <div className="flex flex-wrap gap-2">
              {[
                "Wholesale Business",
                "Retail Business",
                "Import",
                "Export",
              ].map((activity) => (
                <span
                  key={activity}
                  className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded border border-blue-200"
                >
                  {activity}
                </span>
              ))}
            </div>
          </SectionCard>

          {/* Returns Filing History */}
          <SectionCard title="Returns Filing History (Last 6 Months)">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Period</th>
                  <th>GSTR-1</th>
                  <th>GSTR-3B</th>
                  <th>GSTR-9</th>
                </tr>
              </thead>
              <tbody>
                {mockFilingHistory.map((h, idx) => (
                  <tr
                    key={h.period}
                    data-ocid={`gstin_verify.history.item.${idx + 1}`}
                  >
                    <td className="font-medium">{h.period}</td>
                    <td>
                      <span
                        className={`text-xs font-medium ${
                          h.gstr1 === "Filed"
                            ? "text-green-600"
                            : h.gstr1 === "Not Filed"
                              ? "text-red-600"
                              : "text-gov-muted"
                        }`}
                      >
                        {h.gstr1}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`text-xs font-medium ${
                          h.gstr3b === "Filed"
                            ? "text-green-600"
                            : h.gstr3b === "Not Filed"
                              ? "text-red-600"
                              : "text-gov-muted"
                        }`}
                      >
                        {h.gstr3b}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`text-xs font-medium ${
                          h.gstr9 === "Filed"
                            ? "text-green-600"
                            : h.gstr9 === "Not Filed"
                              ? "text-red-600"
                              : "text-gov-muted"
                        }`}
                      >
                        {h.gstr9}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>

          {/* HSN Codes */}
          <SectionCard title="HSN/SAC Codes Registered">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>HSN Code</th>
                  <th>Description</th>
                  <th>GST Rate</th>
                </tr>
              </thead>
              <tbody>
                {hsnActivity.map((h, idx) => (
                  <tr
                    key={h.code}
                    data-ocid={`gstin_verify.hsn.item.${idx + 1}`}
                  >
                    <td className="font-mono font-bold text-gov-accent">
                      {h.code}
                    </td>
                    <td className="text-xs">{h.desc}</td>
                    <td>
                      <span className="text-xs font-bold text-orange-600">
                        {h.rate}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </div>
      )}

      {searched && !result && (
        <div
          className="mt-4 bg-white border border-gov-border rounded-sm p-8 text-center"
          data-ocid="gstin_verify.empty_state"
        >
          <p className="text-gov-muted">
            No taxpayer found for GSTIN:{" "}
            <strong className="font-mono">{gstinInput}</strong>
          </p>
          <p className="text-xs text-gov-muted mt-1">
            Please check the GSTIN and try again
          </p>
        </div>
      )}
    </div>
  );
}
