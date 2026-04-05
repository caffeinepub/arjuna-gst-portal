import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FileText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { financialYears } from "../data/constants";
import { useAuthStore } from "../stores/authStore";

const lutHistory = [
  {
    fy: "2022-23",
    arn: "AA07022200078901",
    date: "2022-04-05",
    status: "Expired",
    validTill: "2023-03-31",
  },
  {
    fy: "2023-24",
    arn: "AA07032300034567",
    date: "2023-04-03",
    status: "Expired",
    validTill: "2024-03-31",
  },
  {
    fy: "2024-25",
    arn: "AA07042400099001",
    date: "2024-04-02",
    status: "Active",
    validTill: "2025-03-31",
  },
];

export default function LUTPage() {
  const { user } = useAuthStore();
  const [fy, setFy] = useState("2025-26");
  const [exportNature, setExportNature] = useState("Goods");
  const [turnover, setTurnover] = useState("");
  const [declaration, setDeclaration] = useState(false);
  const [witnesses, setWitnesses] = useState([
    { name: "", occupation: "", address: "" },
    { name: "", occupation: "", address: "" },
  ]);

  const updateWitness = (i: number, field: string, val: string) => {
    setWitnesses((prev) =>
      prev.map((w, idx) => (idx === i ? { ...w, [field]: val } : w)),
    );
  };

  const handleSubmit = () => {
    if (!turnover || !declaration) {
      toast.error("Please fill all required fields and accept declaration");
      return;
    }
    if (!witnesses[0].name || !witnesses[1].name) {
      toast.error("Please provide details for both witnesses");
      return;
    }
    toast.success(
      `LUT (RFD-11) filed successfully! ARN: AA07${Math.random().toString().slice(2, 10)}`,
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="Letter of Undertaking (LUT) - RFD-11"
        subtitle="File LUT for export of goods/services without payment of IGST"
        icon={<FileText size={20} />}
      />

      {/* Active LUT Status */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="col-span-2 bg-green-50 border border-green-200 rounded p-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm font-semibold text-green-700">
              Active LUT for FY 2024-25
            </span>
          </div>
          <div className="text-xs text-green-600">
            ARN: AA07042400099001 | Valid till: 31-Mar-2025
          </div>
          <div className="text-xs text-gov-muted mt-1">
            Filed on: 02-Apr-2024 | Nature of Export: Goods & Services
          </div>
        </div>
        <div className="bg-white border border-gov-border rounded p-4">
          <div className="text-xs text-gov-muted mb-1">GSTIN</div>
          <div className="text-sm font-mono font-bold text-gov-accent">
            {user?.gstin || "07AABCU9603R1ZX"}
          </div>
          <div className="text-xs text-gov-muted mt-1">
            {user?.businessName || "Sharma Traders & Co."}
          </div>
        </div>
      </div>

      <SectionCard title="File New LUT for FY 2025-26" className="mb-4">
        <div className="bg-blue-50 border border-blue-200 rounded p-3 text-xs text-blue-700 mb-4">
          <strong>Note:</strong> LUT is applicable for registered persons
          exporting goods or services, making supplies to SEZ, or making deemed
          exports. The LUT should be filed before making zero-rated supplies.
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              className="text-xs font-semibold text-gov-text block mb-1"
              htmlFor="lut-1-financial-year"
            >
              Financial Year <span className="text-red-500">*</span>
            </label>
            <select
              id="lut-1-financial-year"
              value={fy}
              onChange={(e) => setFy(e.target.value)}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="lut.fy_select"
            >
              {["2025-26", "2024-25", "2023-24"].map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </div>
          <div>
            <label
              className="text-xs font-semibold text-gov-text block mb-1"
              htmlFor="lut-2-nature-of-export"
            >
              Nature of Export <span className="text-red-500">*</span>
            </label>
            <select
              id="lut-2-nature-of-export"
              value={exportNature}
              onChange={(e) => setExportNature(e.target.value)}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="lut.export_nature_select"
            >
              <option>Goods</option>
              <option>Services</option>
              <option>Both Goods and Services</option>
            </select>
          </div>
          <div>
            <label
              className="text-xs font-semibold text-gov-text block mb-1"
              htmlFor="lut-3-total-export-turnove"
            >
              Total Export Turnover (Last FY) (₹){" "}
              <span className="text-red-500">*</span>
            </label>
            <input
              id="lut-3-total-export-turnove"
              type="number"
              value={turnover}
              onChange={(e) => setTurnover(e.target.value)}
              placeholder="e.g., 25000000"
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="lut.turnover_input"
            />
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold text-gov-navy mb-2">
            Witness Details (2 Witnesses Required)
          </p>
          {witnesses.map((w, i) => {
            const witnessKey = `witness-pos-${i + 1}`;
            return (
              <div
                key={witnessKey}
                className="border border-gov-border rounded p-3 mb-3"
              >
                <p className="text-xs font-semibold text-gov-muted mb-2">
                  Witness {i + 1}
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label
                      className="text-xs font-semibold text-gov-text block mb-1"
                      htmlFor="lut-4-name"
                    >
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="lut-4-name"
                      value={w.name}
                      onChange={(e) => updateWitness(i, "name", e.target.value)}
                      placeholder="Full Name"
                      className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                      data-ocid={`lut.witness_name_input.${i + 1}`}
                    />
                  </div>
                  <div>
                    <label
                      className="text-xs font-semibold text-gov-text block mb-1"
                      htmlFor="lut-5-occupation"
                    >
                      Occupation <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="lut-5-occupation"
                      value={w.occupation}
                      onChange={(e) =>
                        updateWitness(i, "occupation", e.target.value)
                      }
                      placeholder="e.g., Businessman"
                      className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                      data-ocid={`lut.witness_occupation_input.${i + 1}`}
                    />
                  </div>
                  <div>
                    <label
                      className="text-xs font-semibold text-gov-text block mb-1"
                      htmlFor="lut-6-address"
                    >
                      Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="lut-6-address"
                      value={w.address}
                      onChange={(e) =>
                        updateWitness(i, "address", e.target.value)
                      }
                      placeholder="Full Address"
                      className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                      data-ocid={`lut.witness_address_input.${i + 1}`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded p-3">
          <div className="flex items-start gap-2">
            <Checkbox
              id="lut-decl"
              checked={declaration}
              onCheckedChange={(v) => setDeclaration(v as boolean)}
              data-ocid="lut.declaration_checkbox"
            />
            <label
              htmlFor="lut-decl"
              className="text-xs text-yellow-800 cursor-pointer"
            >
              I/We hereby declare that I/we have not been prosecuted for any
              offence under the Act or under any existing law in the three years
              immediately preceding the year for which this undertaking is being
              furnished and I/we undertake to pay the integrated tax chargeable
              on the goods or services exported without payment of IGST, in case
              of non-realization of export proceeds within the stipulated
              period.
            </label>
          </div>
        </div>
        <Button
          onClick={handleSubmit}
          className="mt-4 bg-gov-teal text-white text-sm"
          data-ocid="lut.submit_button"
        >
          File LUT (RFD-11)
        </Button>
      </SectionCard>

      <SectionCard title="LUT Filing History">
        <table className="gov-table">
          <thead>
            <tr>
              <th>Financial Year</th>
              <th>ARN</th>
              <th>Filed Date</th>
              <th>Status</th>
              <th>Valid Till</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {lutHistory.map((h, idx) => (
              <tr key={h.fy} data-ocid={`lut.item.${idx + 1}`}>
                <td className="font-semibold">{h.fy}</td>
                <td className="font-mono text-xs text-gov-accent">{h.arn}</td>
                <td>{h.date}</td>
                <td>
                  <StatusBadge status={h.status} />
                </td>
                <td>{h.validTill}</td>
                <td>
                  <button
                    type="button"
                    className="text-xs text-gov-accent hover:underline"
                    data-ocid={`lut.view_button.${idx + 1}`}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}
