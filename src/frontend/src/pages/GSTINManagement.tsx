import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle, Plus, XCircle } from "lucide-react";
import { useState } from "react";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { useBusinessStore } from "../stores/businessStore";

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

export default function GSTINManagement() {
  const { businesses } = useBusinessStore();
  const [validateGstin, setValidateGstin] = useState("");
  const [validationResult, setValidationResult] = useState<null | {
    valid: boolean;
    message: string;
  }>(null);

  const handleValidate = () => {
    const gstin = validateGstin.toUpperCase().trim();
    if (GSTIN_REGEX.test(gstin)) {
      setValidationResult({
        valid: true,
        message: `Valid GSTIN format. State Code: ${gstin.slice(0, 2)}, PAN: ${gstin.slice(2, 12)}`,
      });
    } else {
      setValidationResult({
        valid: false,
        message:
          "Invalid GSTIN format. GSTIN must be: 2 digit state code + 10 char PAN + 1 + Z + 1 checksum",
      });
    }
  };

  const generateMockGSTIN = (stateCode: string, pan: string): string => {
    const sc = stateCode.padStart(2, "0");
    const p = pan.toUpperCase().slice(0, 10).padEnd(10, "X");
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const checksum = chars[Math.floor(Math.random() * 36)];
    return `${sc}${p}1Z${checksum}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="GSTIN Management"
        subtitle="Manage your Goods and Services Tax Identification Numbers"
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Your GSTINs */}
          <SectionCard title="My GSTINs">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>GSTIN</th>
                  <th>Business Name</th>
                  <th>State</th>
                  <th>Status</th>
                  <th>Reg. Date</th>
                </tr>
              </thead>
              <tbody>
                {businesses.map((b, idx) => (
                  <tr key={b.id} data-ocid={`gstin.item.${idx + 1}`}>
                    <td className="font-mono text-sm font-medium text-gov-accent">
                      {b.gstin}
                    </td>
                    <td>{b.name}</td>
                    <td>{b.stateCode}</td>
                    <td>
                      <StatusBadge status={b.status} />
                    </td>
                    <td>{b.registrationDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>

          {/* GSTIN Validator */}
          <SectionCard
            title="GSTIN Validator"
            subtitle="Validate the format of any GSTIN"
          >
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="flex-1">
                  <Input
                    value={validateGstin}
                    onChange={(e) =>
                      setValidateGstin(e.target.value.toUpperCase())
                    }
                    placeholder="Enter GSTIN to validate (e.g., 07AABCU9603R1ZX)"
                    maxLength={15}
                    className="font-mono"
                    data-ocid="gstin.validate_input"
                  />
                </div>
                <Button
                  onClick={handleValidate}
                  className="bg-gov-teal hover:bg-gov-blue text-white"
                  data-ocid="gstin.validate_button"
                >
                  Validate
                </Button>
              </div>

              {validationResult && (
                <div
                  className={`flex items-start gap-3 p-3 rounded border ${validationResult.valid ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}
                  data-ocid={
                    validationResult.valid
                      ? "gstin.success_state"
                      : "gstin.error_state"
                  }
                >
                  {validationResult.valid ? (
                    <CheckCircle
                      size={18}
                      className="text-green-600 flex-shrink-0 mt-0.5"
                    />
                  ) : (
                    <XCircle
                      size={18}
                      className="text-red-600 flex-shrink-0 mt-0.5"
                    />
                  )}
                  <p
                    className={`text-sm ${validationResult.valid ? "text-green-700" : "text-red-700"}`}
                  >
                    {validationResult.message}
                  </p>
                </div>
              )}

              <div className="bg-gov-light border border-gov-border rounded p-3">
                <p className="text-xs font-semibold text-gov-navy mb-2">
                  GSTIN Format:
                </p>
                <div className="font-mono text-xs text-gov-text">
                  <span className="bg-blue-100 text-blue-800 px-1 rounded">
                    07
                  </span>{" "}
                  <span className="bg-green-100 text-green-800 px-1 rounded">
                    AABCU9603R
                  </span>{" "}
                  <span className="bg-yellow-100 text-yellow-800 px-1 rounded">
                    1
                  </span>{" "}
                  <span className="bg-purple-100 text-purple-800 px-1 rounded">
                    Z
                  </span>{" "}
                  <span className="bg-red-100 text-red-800 px-1 rounded">
                    X
                  </span>
                </div>
                <div className="text-xs text-gov-muted mt-1">
                  <span className="bg-blue-100 px-1">State Code</span> +{" "}
                  <span className="bg-green-100 px-1">PAN</span> +{" "}
                  <span className="bg-yellow-100 px-1">Entity Type</span> +{" "}
                  <span className="bg-purple-100 px-1">Z (Default)</span> +{" "}
                  <span className="bg-red-100 px-1">Checksum</span>
                </div>
              </div>
            </div>
          </SectionCard>
        </div>

        <div className="space-y-4">
          <SectionCard title="Generate Mock GSTIN">
            <GenerateMockGSTIN generateMockGSTIN={generateMockGSTIN} />
          </SectionCard>

          <SectionCard title="GSTIN Information">
            <ul className="text-xs text-gov-text space-y-2">
              <li className="flex items-start gap-2">
                <AlertCircle
                  size={12}
                  className="text-gov-teal mt-0.5 flex-shrink-0"
                />{" "}
                GSTIN has 15 characters
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle
                  size={12}
                  className="text-gov-teal mt-0.5 flex-shrink-0"
                />{" "}
                First 2 digits = State Code
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle
                  size={12}
                  className="text-gov-teal mt-0.5 flex-shrink-0"
                />{" "}
                Next 10 = PAN number
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle
                  size={12}
                  className="text-gov-teal mt-0.5 flex-shrink-0"
                />{" "}
                13th position = Registration number
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle
                  size={12}
                  className="text-gov-teal mt-0.5 flex-shrink-0"
                />{" "}
                14th position = always Z
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle
                  size={12}
                  className="text-gov-teal mt-0.5 flex-shrink-0"
                />{" "}
                15th = Checksum character
              </li>
            </ul>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function GenerateMockGSTIN({
  generateMockGSTIN,
}: { generateMockGSTIN: (sc: string, pan: string) => string }) {
  const [stateCode, setStateCode] = useState("");
  const [pan, setPan] = useState("");
  const [generated, setGenerated] = useState("");

  const handle = () => {
    if (stateCode && pan) setGenerated(generateMockGSTIN(stateCode, pan));
  };

  return (
    <div className="space-y-3">
      <div>
        <Label className="text-xs">State Code (01-38)</Label>
        <Input
          value={stateCode}
          onChange={(e) => setStateCode(e.target.value)}
          placeholder="07"
          maxLength={2}
          className="mt-1"
        />
      </div>
      <div>
        <Label className="text-xs">PAN Number</Label>
        <Input
          value={pan}
          onChange={(e) => setPan(e.target.value.toUpperCase())}
          placeholder="AABCU9603R"
          maxLength={10}
          className="mt-1 font-mono"
        />
      </div>
      <Button
        onClick={handle}
        className="w-full bg-gov-navy text-white text-xs"
        data-ocid="gstin.generate_button"
      >
        <Plus size={14} className="mr-1" /> Generate
      </Button>
      {generated && (
        <div className="bg-green-50 border border-green-200 rounded p-2 text-center">
          <p className="text-xs text-green-700 mb-1">Generated GSTIN:</p>
          <p className="font-mono font-bold text-green-800 text-lg tracking-wider">
            {generated}
          </p>
        </div>
      )}
    </div>
  );
}
