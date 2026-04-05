import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import { financialYears } from "../data/constants";

const partAData = [
  {
    label: "Gross Turnover (as per books of account)",
    auditor: 45200000,
    gstr9: 44800000,
  },
  { label: "Unbilled revenue at beginning of year", auditor: 150000, gstr9: 0 },
  { label: "Unadjusted advances at end of year", auditor: 0, gstr9: 200000 },
  { label: "Deemed supplies under Schedule I", auditor: 80000, gstr9: 0 },
  {
    label: "Credit notes issued after end of year",
    auditor: -120000,
    gstr9: 0,
  },
  { label: "Trade discounts", auditor: -300000, gstr9: -300000 },
  { label: "Taxable turnover (adjusted)", auditor: 45010000, gstr9: 44700000 },
];

const partBData = [
  { type: "IGST", auditor: 2800000, gstr9: 2750000 },
  { type: "CGST", auditor: 950000, gstr9: 920000 },
  { type: "SGST/UTGST", auditor: 950000, gstr9: 920000 },
  { type: "CESS", auditor: 0, gstr9: 0 },
  { type: "Interest", auditor: 12000, gstr9: 0 },
  { type: "Penalty", auditor: 0, gstr9: 0 },
  { type: "Total", auditor: 4712000, gstr9: 4590000 },
];

const partCData = [
  { label: "ITC availed as per audited accounts", amount: 3800000 },
  { label: "ITC claimed in GSTR-9", amount: 3750000 },
  { label: "ITC lapsed (Rule 42/43)", amount: 45000 },
  { label: "ITC reversed (ineligible)", amount: 120000 },
  { label: "Net ITC available for utilization", amount: 3585000 },
];

export default function GSTR9CPage() {
  const [fy, setFy] = useState("2023-24");
  const [editableValues, setEditableValues] = useState<Record<string, string>>(
    {},
  );
  const [auditorName, setAuditorName] = useState("");
  const [auditorMRN, setAuditorMRN] = useState("");
  const [auditorDate, setAuditorDate] = useState("");
  const [certification, setCertification] = useState("A");

  const getEditable = (key: string, defaultVal: number) => {
    return editableValues[key] !== undefined
      ? editableValues[key]
      : String(defaultVal);
  };
  const setEditable = (key: string, val: string) => {
    setEditableValues((p) => ({ ...p, [key]: val }));
  };

  const handleSubmit = () => {
    if (!auditorName || !auditorMRN) {
      toast.error("Please fill auditor details before submitting");
      return;
    }
    toast.success(
      `GSTR-9C filed successfully! ARN: AA07${Math.random().toString().slice(2, 10)}`,
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <PageTitle
        title="GSTR-9C - Reconciliation Statement"
        subtitle="Auditor certification and reconciliation of GSTR-9 with audited financial statements (CA filing)"
        icon={<FileText size={20} />}
      />

      <div className="flex items-center gap-4 mb-4 bg-white border border-gov-border rounded-sm p-3">
        <label
          htmlFor="gstr9c-1-financial-year"
          className="text-xs font-semibold text-gov-text"
        >
          Financial Year:
        </label>
        <select
          id="gstr9c-1-financial-year"
          value={fy}
          onChange={(e) => setFy(e.target.value)}
          className="border border-gov-border rounded px-3 py-1 text-sm"
          data-ocid="gstr9c.fy_select"
        >
          {financialYears.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
        <span className="text-xs text-gov-muted ml-2">
          GSTIN: 07AABCU9603R1ZX | Sharma Traders & Co.
        </span>
        <span className="ml-auto text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded border border-yellow-300">
          CA Filing Only
        </span>
      </div>

      <Tabs defaultValue="partA">
        <TabsList className="mb-4 bg-gov-light border border-gov-border">
          {["partA", "partB", "partC", "partD", "partE"].map((p, i) => (
            <TabsTrigger
              key={p}
              value={p}
              className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
              data-ocid={`gstr9c.${p}.tab`}
            >
              Part {["A", "B", "C", "D", "E"][i]}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="partA">
          <SectionCard title="Part A - Reconciliation of Gross Turnover">
            <p className="text-xs text-gov-muted mb-3">
              Reconciliation of turnover declared in audited financial
              statements with turnover declared in GSTR-9.
            </p>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Particulars</th>
                  <th>As per Audited Accounts (₹)</th>
                  <th>As per GSTR-9 (₹)</th>
                  <th>Difference (₹)</th>
                </tr>
              </thead>
              <tbody>
                {partAData.map((row, idx) => {
                  const diff = row.auditor - row.gstr9;
                  return (
                    <tr
                      key={row.label}
                      data-ocid={`gstr9c.parta.item.${idx + 1}`}
                    >
                      <td className="text-xs">{row.label}</td>
                      <td>
                        <input
                          type="number"
                          value={getEditable(`pA_${idx}_aud`, row.auditor)}
                          onChange={(e) =>
                            setEditable(`pA_${idx}_aud`, e.target.value)
                          }
                          className="w-full border-0 outline-none text-sm"
                        />
                      </td>
                      <td className="text-gov-muted">
                        {row.gstr9.toLocaleString()}
                      </td>
                      <td
                        className={`font-semibold ${diff !== 0 ? "text-red-600" : "text-green-600"}`}
                      >
                        {diff > 0 ? "+" : ""}
                        {diff.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </SectionCard>
        </TabsContent>

        <TabsContent value="partB">
          <SectionCard title="Part B - Reconciliation of Tax Paid">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Tax Type</th>
                  <th>As per Auditor (₹)</th>
                  <th>As per GSTR-9 (₹)</th>
                  <th>Difference (₹)</th>
                </tr>
              </thead>
              <tbody>
                {partBData.map((row, idx) => {
                  const diff = row.auditor - row.gstr9;
                  return (
                    <tr
                      key={row.type}
                      className={
                        row.type === "Total" ? "font-bold bg-gov-light" : ""
                      }
                      data-ocid={`gstr9c.partb.item.${idx + 1}`}
                    >
                      <td className="font-medium">{row.type}</td>
                      <td>
                        <input
                          type="number"
                          value={getEditable(`pB_${idx}_aud`, row.auditor)}
                          onChange={(e) =>
                            setEditable(`pB_${idx}_aud`, e.target.value)
                          }
                          className="w-full border-0 outline-none text-sm"
                        />
                      </td>
                      <td>{row.gstr9.toLocaleString()}</td>
                      <td
                        className={`font-semibold ${diff !== 0 ? "text-red-600" : "text-green-600"}`}
                      >
                        {diff > 0 ? "+" : ""}
                        {diff.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </SectionCard>
        </TabsContent>

        <TabsContent value="partC">
          <SectionCard title="Part C - Reconciliation of Input Tax Credit (ITC)">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Particulars</th>
                  <th>Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {partCData.map((row, idx) => (
                  <tr
                    key={row.label}
                    data-ocid={`gstr9c.partc.item.${idx + 1}`}
                  >
                    <td className="text-xs">{row.label}</td>
                    <td>
                      <input
                        type="number"
                        value={getEditable(`pC_${idx}`, row.amount)}
                        onChange={(e) =>
                          setEditable(`pC_${idx}`, e.target.value)
                        }
                        className="w-full border-0 outline-none text-sm"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </TabsContent>

        <TabsContent value="partD">
          <SectionCard title="Part D - Recommended Additional Liability">
            <p className="text-xs text-gov-muted mb-3">
              Based on reconciliation in Parts A, B, and C, the following
              additional liability is recommended:
            </p>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Tax Type</th>
                  <th>Additional Tax (₹)</th>
                  <th>Interest (₹)</th>
                  <th>Penalty (₹)</th>
                  <th>Total (₹)</th>
                </tr>
              </thead>
              <tbody>
                {["IGST", "CGST", "SGST/UTGST", "CESS"].map((t, idx) => (
                  <tr key={t} data-ocid={`gstr9c.partd.item.${idx + 1}`}>
                    <td>{t}</td>
                    <td>
                      <input
                        type="number"
                        defaultValue={
                          idx === 0
                            ? 50000
                            : idx === 1
                              ? 30000
                              : idx === 2
                                ? 30000
                                : 0
                        }
                        className="w-full border-0 outline-none text-sm"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        defaultValue={idx < 3 ? 2500 : 0}
                        className="w-full border-0 outline-none text-sm"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        defaultValue={0}
                        className="w-full border-0 outline-none text-sm"
                      />
                    </td>
                    <td className="font-semibold">
                      {idx === 0
                        ? "52,500"
                        : idx === 1
                          ? "32,500"
                          : idx === 2
                            ? "32,500"
                            : "0"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </TabsContent>

        <TabsContent value="partE">
          <SectionCard title="Part E - Auditor Certification">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-gov-navy mb-2">
                  Certification Type
                </p>
                <div className="space-y-2">
                  {[
                    {
                      val: "A",
                      label:
                        "Case A: Certified that the reconciliation statement as above is correct and true to best of my knowledge",
                    },
                    {
                      val: "B",
                      label:
                        "Case B: Certified with specific observations/qualifications as mentioned below",
                    },
                  ].map((opt) => (
                    <label
                      key={opt.val}
                      className="flex items-start gap-2 cursor-pointer"
                      htmlFor="gstr9c-1-setcertification-opt"
                    >
                      <input
                        type="radio"
                        name="cert"
                        value={opt.val}
                        checked={certification === opt.val}
                        onChange={() => setCertification(opt.val)}
                        data-ocid={`gstr9c.cert_radio.${opt.val}`}
                        className="mt-0.5"
                      />
                      <span className="text-xs text-gov-text">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="gstr9c-1-setcertification-opt"
                    className="text-xs font-semibold text-gov-text block mb-1"
                  >
                    Name of Auditor / CA <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="gstr9c-1-setcertification-opt"
                    value={auditorName}
                    onChange={(e) => setAuditorName(e.target.value)}
                    placeholder="Full name of CA"
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    data-ocid="gstr9c.auditor_name_input"
                  />
                </div>
                <div>
                  <label
                    className="text-xs font-semibold text-gov-text block mb-1"
                    htmlFor="gstr9c-2-membership-registrat"
                  >
                    Membership Registration No. (MRN){" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="gstr9c-2-membership-registrat"
                    value={auditorMRN}
                    onChange={(e) => setAuditorMRN(e.target.value)}
                    placeholder="ICAI MRN"
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    data-ocid="gstr9c.auditor_mrn_input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="gstr9c-2-firm-name"
                    className="text-xs font-semibold text-gov-text block mb-1"
                  >
                    Firm Name
                  </label>
                  <input
                    placeholder="CA Firm Name"
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    data-ocid="gstr9c.firm_name_input"
                  />
                </div>
                <div>
                  <label
                    className="text-xs font-semibold text-gov-text block mb-1"
                    htmlFor="gstr9c-3-date-of-certificatio"
                  >
                    Date of Certification{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="gstr9c-3-date-of-certificatio"
                    type="date"
                    value={auditorDate}
                    onChange={(e) => setAuditorDate(e.target.value)}
                    className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                    data-ocid="gstr9c.cert_date_input"
                  />
                </div>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                <p className="text-xs font-semibold text-yellow-800 mb-1">
                  Certification Declaration
                </p>
                <p className="text-xs text-yellow-700">
                  I/We hereby certify that the particulars given herein are true
                  and correct to the best of my/our information and knowledge
                  and nothing has been concealed therefrom.
                </p>
              </div>
              <Button
                onClick={handleSubmit}
                className="bg-gov-teal text-white text-sm"
                data-ocid="gstr9c.submit_button"
              >
                File GSTR-9C
              </Button>
            </div>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
