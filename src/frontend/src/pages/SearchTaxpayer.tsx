import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle, Search, XCircle } from "lucide-react";
import { useState } from "react";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { mockTaxpayers } from "../data/mockData";

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

export default function SearchTaxpayer() {
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState<"gstin" | "pan">("gstin");
  const [result, setResult] = useState<
    (typeof mockTaxpayers)[0] | null | "not_found"
  >(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = () => {
    setError("");
    setResult(null);
    const q = query.toUpperCase().trim();
    if (searchType === "gstin" && !GSTIN_REGEX.test(q)) {
      setError("Invalid GSTIN format");
      return;
    }
    if (searchType === "pan" && !PAN_REGEX.test(q)) {
      setError("Invalid PAN format (e.g. AABCU9603R)");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const found = mockTaxpayers.find((t) =>
        searchType === "gstin" ? t.gstin === q : t.pan === q,
      );
      setResult(found || "not_found");
      setLoading(false);
    }, 800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Search Taxpayer"
        subtitle="Search taxpayer details by GSTIN or PAN number"
        icon={<Search size={20} />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <SectionCard title="Search">
            <div className="space-y-4">
              <div className="flex gap-4">
                {(["gstin", "pan"] as const).map((type) => (
                  <label
                    key={type}
                    className={`flex items-center gap-2 px-4 py-2 border rounded cursor-pointer text-sm transition-colors ${searchType === type ? "border-gov-accent bg-blue-50" : "border-gov-border hover:bg-gov-light"}`}
                  >
                    <input
                      type="radio"
                      value={type}
                      checked={searchType === type}
                      onChange={() => setSearchType(type)}
                      className="hidden"
                    />
                    <span className="font-medium">{type.toUpperCase()}</span>
                    <span className="text-gov-muted text-xs">
                      {type === "gstin" ? "15 char GSTIN" : "10 char PAN"}
                    </span>
                  </label>
                ))}
              </div>
              <div className="flex gap-3">
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value.toUpperCase())}
                  placeholder={
                    searchType === "gstin"
                      ? "Enter GSTIN (e.g. 07AABCU9603R1ZX)"
                      : "Enter PAN (e.g. AABCU9603R)"
                  }
                  maxLength={searchType === "gstin" ? 15 : 10}
                  className="flex-1 font-mono"
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  data-ocid="search.query_input"
                />
                <Button
                  onClick={handleSearch}
                  disabled={loading}
                  className="bg-gov-accent text-white"
                  data-ocid="search.submit_button"
                >
                  {loading ? (
                    "Searching..."
                  ) : (
                    <>
                      <Search size={16} className="mr-1" /> Search
                    </>
                  )}
                </Button>
              </div>
              {error && (
                <p
                  className="text-red-600 text-xs"
                  data-ocid="search.error_state"
                >
                  {error}
                </p>
              )}
            </div>
          </SectionCard>

          {/* Search Results */}
          {result === "not_found" && (
            <SectionCard title="Search Results">
              <div className="text-center py-8" data-ocid="search.empty_state">
                <XCircle size={40} className="text-red-400 mx-auto mb-3" />
                <p className="text-gov-text font-medium">No taxpayer found</p>
                <p className="text-xs text-gov-muted mt-1">
                  No record found for the given {searchType.toUpperCase()}.
                  Please verify and try again.
                </p>
              </div>
            </SectionCard>
          )}

          {result && result !== "not_found" && (
            <SectionCard
              title="Taxpayer Details"
              subtitle="Search result"
              data-ocid="search.success_state"
            >
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                {[
                  { l: "Legal Name", v: result.businessName, large: true },
                  { l: "GSTIN", v: result.gstin, mono: true },
                  { l: "PAN", v: result.pan, mono: true },
                  { l: "Business Type", v: result.businessType },
                  { l: "State", v: result.state },
                  { l: "State Code", v: result.stateCode },
                  { l: "Registration Date", v: result.registrationDate },
                  { l: "Contact", v: result.email },
                  { l: "Address", v: result.address, full: true },
                ].map((row) => (
                  <div
                    key={row.l}
                    className={`${row.full ? "col-span-2" : ""}`}
                  >
                    <span className="text-xs text-gov-muted block">
                      {row.l}
                    </span>
                    <span
                      className={`text-sm font-medium text-gov-text ${row.mono ? "font-mono" : ""}`}
                    >
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gov-border">
                <span className="text-xs text-gov-muted">
                  Registration Status:
                </span>
                <StatusBadge status={result.status} size="md" />
                {result.status === "Active" && (
                  <CheckCircle size={16} className="text-green-600" />
                )}
              </div>
            </SectionCard>
          )}
        </div>

        <div>
          <SectionCard title="Sample GSTINs to Search">
            <div className="space-y-2">
              {mockTaxpayers.map((t) => (
                <button
                  type="button"
                  key={t.id}
                  className="w-full text-left p-2 border border-gov-border rounded hover:bg-gov-light cursor-pointer transition-colors"
                  onClick={() => {
                    setQuery(t.gstin);
                    setSearchType("gstin");
                  }}
                >
                  <p className="font-mono text-xs text-gov-accent">{t.gstin}</p>
                  <p className="text-xs text-gov-text">{t.businessName}</p>
                  <p className="text-xs text-gov-muted">{t.state}</p>
                </button>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
