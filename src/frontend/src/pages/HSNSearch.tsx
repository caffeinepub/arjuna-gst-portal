import { Button } from "@/components/ui/button";
import { Download, Search } from "lucide-react";
import { useState } from "react";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import { hsnCodes } from "../data/hsnCodes";

const chapters = [
  { code: "01", desc: "Live Animals" },
  { code: "04", desc: "Dairy Products" },
  { code: "10", desc: "Cereals" },
  { code: "17", desc: "Sugars" },
  { code: "27", desc: "Mineral Products" },
  { code: "29", desc: "Chemicals" },
  { code: "30", desc: "Pharmaceuticals" },
  { code: "39", desc: "Plastics" },
  { code: "40", desc: "Rubber" },
  { code: "49", desc: "Printed Books" },
  { code: "52", desc: "Cotton" },
  { code: "61", desc: "Apparel (Knitted)" },
  { code: "73", desc: "Iron & Steel" },
  { code: "76", desc: "Aluminium" },
  { code: "83", desc: "Misc Metal" },
  { code: "84", desc: "Machinery" },
  { code: "85", desc: "Electronics" },
  { code: "87", desc: "Vehicles" },
  { code: "88", desc: "Aircraft" },
  { code: "94", desc: "Furniture" },
  { code: "95", desc: "Sports Goods" },
  { code: "99", desc: "Services (SAC)" },
];

const rateFilters = ["All", "0%", "5%", "12%", "18%", "28%"];

export default function HSNSearch() {
  const [query, setQuery] = useState("");
  const [chapter, setChapter] = useState("");
  const [rateFilter, setRateFilter] = useState("All");
  const [type, setType] = useState("All");

  const results = hsnCodes.filter((h) => {
    const matchQuery =
      !query ||
      h.code.toLowerCase().includes(query.toLowerCase()) ||
      h.description.toLowerCase().includes(query.toLowerCase());
    const matchChapter = !chapter || h.code.startsWith(chapter);
    const matchRate =
      rateFilter === "All" || h.gstRate === Number.parseFloat(rateFilter);
    const matchType = type === "All" || h.type === type;
    return matchQuery && matchChapter && matchRate && matchType;
  });

  const getRateBadge = (rate: number) => {
    if (rate === 0) return "bg-green-100 text-green-700";
    if (rate <= 5) return "bg-blue-100 text-blue-700";
    if (rate <= 12) return "bg-yellow-100 text-yellow-700";
    if (rate <= 18) return "bg-orange-100 text-orange-700";
    return "bg-red-100 text-red-700";
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <PageTitle
        title="HSN / SAC Code Search"
        subtitle="Find HSN codes for goods and SAC codes for services with applicable GST rates"
        icon={<Search size={20} />}
      />

      <SectionCard title="Search & Filter">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <label
              htmlFor="hsnsea-1-search-by-code-or-de"
              className="text-xs font-semibold text-gov-text block mb-1"
            >
              Search by Code or Description
            </label>
            <input
              id="hsnsea-1-search-by-code-or-de"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., 8517, smartphone, steel pipes..."
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="hsn.search_input"
            />
          </div>
          <div>
            <label
              htmlFor="hsnsea-2-filter-by-chapter"
              className="text-xs font-semibold text-gov-text block mb-1"
            >
              Filter by Chapter
            </label>
            <select
              id="hsnsea-2-filter-by-chapter"
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="hsn.chapter_select"
            >
              <option value="">All Chapters</option>
              {chapters.map((c) => (
                <option key={c.code} value={c.code}>
                  Chapter {c.code} - {c.desc}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="hsnsea-3-filter-by-gst-rate"
              className="text-xs font-semibold text-gov-text block mb-1"
            >
              Filter by GST Rate
            </label>
            <select
              id="hsnsea-3-filter-by-gst-rate"
              value={rateFilter}
              onChange={(e) => setRateFilter(e.target.value)}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="hsn.rate_select"
            >
              {rateFilters.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-3">
          <div className="flex gap-2">
            {["All", "HSN", "SAC"].map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setType(t)}
                className={`px-3 py-1 text-xs rounded border ${
                  type === t
                    ? "bg-gov-teal text-white border-gov-teal"
                    : "border-gov-border text-gov-muted hover:bg-gov-light"
                }`}
                data-ocid={`hsn.${t.toLowerCase()}.tab`}
              >
                {t} Codes
              </button>
            ))}
          </div>
          <span className="text-xs text-gov-muted ml-auto">
            {results.length} results found
          </span>
          <Button
            variant="outline"
            className="text-xs"
            onClick={() => alert("Exporting to Excel... (mock)")}
            data-ocid="hsn.export_button"
          >
            <Download size={12} className="mr-1" /> Export to Excel
          </Button>
        </div>
      </SectionCard>

      <SectionCard
        className="mt-4"
        title={`Search Results (${results.length})`}
      >
        <table className="gov-table">
          <thead>
            <tr>
              <th>HSN/SAC Code</th>
              <th>Type</th>
              <th>Description</th>
              <th>GST Rate</th>
              <th>CGST+SGST</th>
              <th>IGST</th>
              <th>Cess</th>
              <th>Effective Date</th>
            </tr>
          </thead>
          <tbody>
            {results.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="text-center py-6 text-gov-muted"
                  data-ocid="hsn.empty_state"
                >
                  No HSN/SAC codes match your search criteria
                </td>
              </tr>
            ) : (
              results.map((h, idx) => (
                <tr key={h.code} data-ocid={`hsn.item.${idx + 1}`}>
                  <td className="font-mono font-bold text-gov-accent">
                    {h.code}
                  </td>
                  <td>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded font-medium ${
                        h.type === "HSN"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {h.type}
                    </span>
                  </td>
                  <td className="text-xs">{h.description}</td>
                  <td>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-bold ${getRateBadge(h.gstRate)}`}
                    >
                      {h.gstRate}%
                    </span>
                  </td>
                  <td className="text-xs">
                    {h.gstRate > 0
                      ? `${h.gstRate / 2}% + ${h.gstRate / 2}%`
                      : "Nil"}
                  </td>
                  <td className="text-xs">
                    {h.gstRate > 0 ? `${h.gstRate}%` : "Nil"}
                  </td>
                  <td className="text-xs">Nil</td>
                  <td className="text-xs text-gov-muted">01-Jul-2017</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}
