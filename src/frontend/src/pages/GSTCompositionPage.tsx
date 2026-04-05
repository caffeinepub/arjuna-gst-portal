import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Package } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { compositionRates, financialYears } from "../data/constants";
import { useAuthStore } from "../stores/authStore";

const compositionHistory = [
  {
    year: "2022-23",
    status: "Active",
    effectiveDate: "2022-04-01",
    arn: "AA07022200009876",
  },
  {
    year: "2023-24",
    status: "Active",
    effectiveDate: "2023-04-01",
    arn: "AA07032300012345",
  },
  {
    year: "2024-25",
    status: "Pending",
    effectiveDate: "-",
    arn: "AA07042400056789",
  },
];

export default function GSTCompositionPage() {
  const { user } = useAuthStore();
  const [isEnrolled] = useState(true);
  const [showOptIn, setShowOptIn] = useState(false);
  const [showOptOut, setShowOptOut] = useState(false);
  const [optInForm, setOptInForm] = useState({
    fy: "2024-25",
    reason: "",
    turnover: "",
    declaration: false,
  });
  const [optOutForm, setOptOutForm] = useState({ fy: "2024-25", reason: "" });

  const handleOptIn = () => {
    if (!optInForm.reason || !optInForm.turnover || !optInForm.declaration) {
      toast.error("Please fill all required fields and accept declaration");
      return;
    }
    toast.success(
      `CMP-02 application submitted! ARN: AA07${Math.random().toString().slice(2, 10)}`,
    );
    setShowOptIn(false);
  };

  const handleOptOut = () => {
    if (!optOutForm.reason) {
      toast.error("Please provide reason for opting out");
      return;
    }
    toast.success(
      "CMP-04 application submitted! You will be opted out from next financial year.",
    );
    setShowOptOut(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="Composition Scheme"
        subtitle="Manage your Composition Levy registration (CMP-02, CMP-04)"
        icon={<Package size={20} />}
      />

      {/* Status Card */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-gov-border rounded-sm p-4">
          <div className="text-xs text-gov-muted mb-1">Composition Status</div>
          <div
            className={`text-lg font-bold ${isEnrolled ? "text-green-700" : "text-red-600"}`}
          >
            {isEnrolled ? "Enrolled" : "Not Enrolled"}
          </div>
          <div className="text-xs text-gov-muted mt-1">FY 2024-25</div>
        </div>
        <div className="bg-white border border-gov-border rounded-sm p-4">
          <div className="text-xs text-gov-muted mb-1">GSTIN</div>
          <div className="text-sm font-mono font-bold text-gov-accent">
            {user?.gstin || "07AABCU9603R1ZX"}
          </div>
          <div className="text-xs text-gov-muted mt-1">
            {user?.businessName || "Sharma Traders & Co."}
          </div>
        </div>
        <div className="bg-white border border-gov-border rounded-sm p-4">
          <div className="text-xs text-gov-muted mb-1">Category</div>
          <div className="text-sm font-bold text-gov-navy">Trader</div>
          <div className="text-xs text-gov-muted mt-1">
            Tax Rate: 0.5% of Turnover (CGST)
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-4">
        <Button
          onClick={() => setShowOptIn(!showOptIn)}
          className="bg-gov-accent text-white text-sm"
          data-ocid="composition.optin_button"
        >
          Opt-In (CMP-02)
        </Button>
        <Button
          onClick={() => setShowOptOut(!showOptOut)}
          variant="outline"
          className="text-sm border-red-300 text-red-600 hover:bg-red-50"
          data-ocid="composition.optout_button"
        >
          Opt-Out (CMP-04)
        </Button>
      </div>

      {/* Opt-In Form */}
      {showOptIn && (
        <SectionCard
          title="Opt-In to Composition Scheme - CMP-02"
          className="mb-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="cmp-ml-1-financial-year"
              >
                Financial Year <span className="text-red-500">*</span>
              </label>
              <select
                id="cmp-ml-1-financial-year"
                value={optInForm.fy}
                onChange={(e) =>
                  setOptInForm({ ...optInForm, fy: e.target.value })
                }
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="composition.optin_fy_select"
              >
                {financialYears.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </div>
            <div>
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="cmp-ml-2-category-reason"
              >
                Category / Reason <span className="text-red-500">*</span>
              </label>
              <select
                id="cmp-ml-2-category-reason"
                value={optInForm.reason}
                onChange={(e) =>
                  setOptInForm({ ...optInForm, reason: e.target.value })
                }
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="composition.optin_reason_select"
              >
                <option value="">-- Select --</option>
                {compositionRates.map((r) => (
                  <option key={r.type} value={r.type}>
                    {r.type} ({r.rate}%)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="cmp-ml-3-annual-turnover-in-p"
              >
                Annual Turnover in Previous FY (₹){" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                id="cmp-ml-3-annual-turnover-in-p"
                type="number"
                value={optInForm.turnover}
                onChange={(e) =>
                  setOptInForm({ ...optInForm, turnover: e.target.value })
                }
                placeholder="e.g., 7500000"
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="composition.turnover_input"
              />
              <p className="text-xs text-gov-muted mt-1">
                Eligible if turnover ≤ ₹1.5 Crore (manufacturers/traders) or ₹50
                Lakh (services)
              </p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-xs font-semibold text-gov-navy mb-2">
              Applicable Rates
            </p>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Rate (%)</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {compositionRates.map((r, idx) => (
                  <tr key={r.type} data-ocid={`composition.rate.${idx + 1}`}>
                    <td>{r.type}</td>
                    <td className="font-semibold text-gov-accent">{r.rate}%</td>
                    <td className="text-xs">{r.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded p-3">
            <div className="flex items-start gap-2">
              <Checkbox
                id="comp-decl"
                checked={optInForm.declaration}
                onCheckedChange={(v) =>
                  setOptInForm({ ...optInForm, declaration: v as boolean })
                }
                data-ocid="composition.declaration_checkbox"
              />
              <label
                htmlFor="comp-decl"
                className="text-xs text-yellow-800 cursor-pointer"
              >
                I hereby declare that I am eligible for the Composition Levy
                under Section 10 of the CGST Act and the details furnished are
                true and correct.
              </label>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button
              onClick={handleOptIn}
              className="bg-gov-teal text-white text-sm"
              data-ocid="composition.optin_submit_button"
            >
              Submit CMP-02
            </Button>
            <Button
              onClick={() => setShowOptIn(false)}
              variant="outline"
              className="text-sm"
              data-ocid="composition.optin_cancel_button"
            >
              Cancel
            </Button>
          </div>
        </SectionCard>
      )}

      {/* Opt-Out Form */}
      {showOptOut && (
        <SectionCard
          title="Opt-Out from Composition Scheme - CMP-04"
          className="mb-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="gstcom-1-financial-year"
                className="text-xs font-semibold text-gov-text block mb-1"
              >
                Financial Year
              </label>
              <select
                id="gstcom-1-financial-year"
                value={optOutForm.fy}
                onChange={(e) =>
                  setOptOutForm({ ...optOutForm, fy: e.target.value })
                }
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="composition.optout_fy_select"
              >
                {financialYears.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </div>
            <div>
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="cmp-ml-4-reason-for-opting-ou"
              >
                Reason for Opting Out <span className="text-red-500">*</span>
              </label>
              <select
                id="cmp-ml-4-reason-for-opting-ou"
                value={optOutForm.reason}
                onChange={(e) =>
                  setOptOutForm({ ...optOutForm, reason: e.target.value })
                }
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="composition.optout_reason_select"
              >
                <option value="">-- Select Reason --</option>
                <option>Turnover exceeded prescribed limit</option>
                <option>Opted for regular tax payment</option>
                <option>Business closed or cancelled registration</option>
                <option>Change in nature of business</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button
              onClick={handleOptOut}
              className="bg-red-600 text-white text-sm"
              data-ocid="composition.optout_submit_button"
            >
              Submit CMP-04
            </Button>
            <Button
              onClick={() => setShowOptOut(false)}
              variant="outline"
              className="text-sm"
              data-ocid="composition.optout_cancel_button"
            >
              Cancel
            </Button>
          </div>
        </SectionCard>
      )}

      {/* History */}
      <SectionCard title="Composition Scheme History">
        <table className="gov-table">
          <thead>
            <tr>
              <th>Financial Year</th>
              <th>Status</th>
              <th>Effective Date</th>
              <th>ARN</th>
            </tr>
          </thead>
          <tbody>
            {compositionHistory.map((h, idx) => (
              <tr key={h.year} data-ocid={`composition.item.${idx + 1}`}>
                <td className="font-semibold">{h.year}</td>
                <td>
                  <StatusBadge status={h.status} />
                </td>
                <td>{h.effectiveDate}</td>
                <td className="font-mono text-xs text-gov-accent">{h.arn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}
