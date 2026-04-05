import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Copy, Download, RefreshCw, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";

const STATES: { code: string; name: string }[] = [
  { code: "01", name: "Jammu & Kashmir" },
  { code: "02", name: "Himachal Pradesh" },
  { code: "03", name: "Punjab" },
  { code: "04", name: "Chandigarh" },
  { code: "05", name: "Uttarakhand" },
  { code: "06", name: "Haryana" },
  { code: "07", name: "Delhi" },
  { code: "08", name: "Rajasthan" },
  { code: "09", name: "Uttar Pradesh" },
  { code: "10", name: "Bihar" },
  { code: "11", name: "Sikkim" },
  { code: "12", name: "Arunachal Pradesh" },
  { code: "13", name: "Nagaland" },
  { code: "14", name: "Manipur" },
  { code: "15", name: "Mizoram" },
  { code: "16", name: "Tripura" },
  { code: "17", name: "Meghalaya" },
  { code: "18", name: "Assam" },
  { code: "19", name: "West Bengal" },
  { code: "20", name: "Jharkhand" },
  { code: "21", name: "Odisha" },
  { code: "22", name: "Chhattisgarh" },
  { code: "23", name: "Madhya Pradesh" },
  { code: "24", name: "Gujarat" },
  { code: "25", name: "Daman & Diu" },
  { code: "26", name: "Dadra & Nagar Haveli" },
  { code: "27", name: "Maharashtra" },
  { code: "28", name: "Andhra Pradesh (Old)" },
  { code: "29", name: "Karnataka" },
  { code: "30", name: "Goa" },
  { code: "31", name: "Lakshadweep" },
  { code: "32", name: "Kerala" },
  { code: "33", name: "Tamil Nadu" },
  { code: "34", name: "Puducherry" },
  { code: "35", name: "Andaman & Nicobar" },
  { code: "36", name: "Telangana" },
  { code: "37", name: "Andhra Pradesh" },
  { code: "38", name: "Ladakh" },
];

const ENTITY_CODES = [
  { code: "1", label: "Individual / Sole Proprietor" },
  { code: "2", label: "Partnership" },
  { code: "3", label: "HUF" },
  { code: "4", label: "Company" },
  { code: "5", label: "Public Sector Undertaking" },
  { code: "6", label: "Trust" },
  { code: "9", label: "Others" },
];

function randomChar(set: string) {
  return set[Math.floor(Math.random() * set.length)];
}

function generateRandomPAN(): string {
  const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const num = "0123456789";
  return (
    randomChar(alpha) +
    randomChar(alpha) +
    randomChar(alpha) +
    randomChar(alpha) +
    randomChar(alpha) +
    randomChar(num) +
    randomChar(num) +
    randomChar(num) +
    randomChar(num) +
    randomChar(alpha)
  );
}

function computeGSTINChecksum(gstin14: string): string {
  // Standard checksum algorithm (simplified for demo)
  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const c = chars.indexOf(gstin14[i]);
    const factor = i % 2 === 0 ? 1 : 2;
    let val = c * factor;
    val = Math.floor(val / 36) + (val % 36);
    sum += val;
  }
  const remainder = sum % 36;
  const checkdigit = chars[(36 - remainder) % 36];
  return checkdigit;
}

function buildGSTIN(
  stateCode: string,
  pan: string,
  entityCode: string,
): string {
  const base = `${stateCode}${pan}${entityCode}Z`; // 14 chars
  const check = computeGSTINChecksum(base);
  return base + check;
}

function validateGSTIN(gstin: string): {
  valid: boolean;
  breakdown?: {
    stateCode: string;
    stateName: string;
    pan: string;
    entityCode: string;
    checkDigit: string;
    computedCheck: string;
  };
  error?: string;
} {
  if (!gstin || gstin.length !== 15) {
    return { valid: false, error: "GSTIN must be exactly 15 characters." };
  }
  const pattern = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  if (!pattern.test(gstin.toUpperCase())) {
    return {
      valid: false,
      error:
        "GSTIN format is invalid. Expected: 2-digit state code + PAN + entity + Z + checksum.",
    };
  }
  const g = gstin.toUpperCase();
  const stateCode = g.substring(0, 2);
  const pan = g.substring(2, 12);
  const entityCode = g.substring(12, 13);
  const checkDigit = g.substring(14, 15);
  const stateName =
    STATES.find((s) => s.code === stateCode)?.name || "Unknown State";
  const base = g.substring(0, 14);
  const computedCheck = computeGSTINChecksum(base);
  return {
    valid: computedCheck === checkDigit,
    breakdown: {
      stateCode,
      stateName,
      pan,
      entityCode,
      checkDigit,
      computedCheck,
    },
  };
}

interface BatchRow {
  state: string;
  stateName: string;
  pan: string;
  gstin: string;
}

export default function GSTINGeneratorPage() {
  const [genState, setGenState] = useState("07");
  const [genPAN, setGenPAN] = useState("AABCU9603R");
  const [genEntity, setGenEntity] = useState("1");
  const [generatedGSTIN, setGeneratedGSTIN] = useState("");

  const [batchCount, setBatchCount] = useState("5");
  const [batchRows, setBatchRows] = useState<BatchRow[]>([]);

  const [validateInput, setValidateInput] = useState("");
  const [validateResult, setValidateResult] = useState<ReturnType<
    typeof validateGSTIN
  > | null>(null);

  const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

  const handleGenerate = () => {
    if (!panPattern.test(genPAN.toUpperCase())) {
      toast.error(
        "Invalid PAN format. Expected: AABCU9603R (5 letters + 4 digits + 1 letter)",
      );
      return;
    }
    const gstin = buildGSTIN(genState, genPAN.toUpperCase(), genEntity);
    setGeneratedGSTIN(gstin);
    toast.success("GSTIN generated successfully!");
  };

  const handleCopy = (text: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => toast.success("Copied to clipboard!"));
  };

  const handleBatchGenerate = () => {
    const n = Math.min(Math.max(1, Number.parseInt(batchCount) || 1), 100);
    const rows: BatchRow[] = [];
    for (let i = 0; i < n; i++) {
      const stateIdx = Math.floor(Math.random() * STATES.length);
      const state = STATES[stateIdx];
      const pan = generateRandomPAN();
      const entityCode =
        ENTITY_CODES[Math.floor(Math.random() * ENTITY_CODES.length)].code;
      const gstin = buildGSTIN(state.code, pan, entityCode);
      rows.push({ state: state.code, stateName: state.name, pan, gstin });
    }
    setBatchRows(rows);
    toast.success(`Generated ${n} dummy GSTINs`);
  };

  const handleDownloadCSV = () => {
    if (batchRows.length === 0) {
      toast.error("Generate batch first");
      return;
    }
    toast.success(`CSV with ${batchRows.length} GSTINs downloaded (demo)`);
  };

  const handleValidate = () => {
    if (!validateInput.trim()) {
      toast.error("Enter a GSTIN to validate");
      return;
    }
    const result = validateGSTIN(validateInput.trim());
    setValidateResult(result);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="GSTIN Generator & Validator"
        subtitle="Generate dummy GSTINs for testing and validate existing GSTINs"
      />

      <Tabs defaultValue="generate">
        <TabsList className="mb-4 bg-gov-light border border-gov-border rounded-none">
          <TabsTrigger
            value="generate"
            className="text-xs"
            data-ocid="gstin_gen.generate.tab"
          >
            Generate GSTIN
          </TabsTrigger>
          <TabsTrigger
            value="batch"
            className="text-xs"
            data-ocid="gstin_gen.batch.tab"
          >
            Batch Generator
          </TabsTrigger>
          <TabsTrigger
            value="validate"
            className="text-xs"
            data-ocid="gstin_gen.validate.tab"
          >
            Validate GSTIN
          </TabsTrigger>
        </TabsList>

        {/* Single Generator */}
        <TabsContent value="generate">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SectionCard title="Generate Dummy GSTIN">
              <div className="space-y-4">
                <div>
                  <Label className="text-xs font-medium text-gov-text">
                    State / UT
                  </Label>
                  <Select value={genState} onValueChange={setGenState}>
                    <SelectTrigger
                      className="mt-1 text-xs h-8"
                      data-ocid="gstin_gen.state.select"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="max-h-48">
                      {STATES.map((s) => (
                        <SelectItem
                          key={s.code}
                          value={s.code}
                          className="text-xs"
                        >
                          {s.code} - {s.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs font-medium text-gov-text">
                    PAN Number
                  </Label>
                  <Input
                    className="mt-1 text-xs h-8 font-mono uppercase"
                    value={genPAN}
                    onChange={(e) => setGenPAN(e.target.value.toUpperCase())}
                    maxLength={10}
                    placeholder="AABCU9603R"
                    data-ocid="gstin_gen.pan.input"
                  />
                  <p className="text-xs text-gov-muted mt-0.5">
                    Format: 5 letters + 4 digits + 1 letter
                  </p>
                </div>
                <div>
                  <Label className="text-xs font-medium text-gov-text">
                    Entity Type
                  </Label>
                  <Select value={genEntity} onValueChange={setGenEntity}>
                    <SelectTrigger
                      className="mt-1 text-xs h-8"
                      data-ocid="gstin_gen.entity.select"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ENTITY_CODES.map((e) => (
                        <SelectItem
                          key={e.code}
                          value={e.code}
                          className="text-xs"
                        >
                          {e.code} - {e.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={handleGenerate}
                  className="w-full bg-gov-accent hover:bg-gov-blue text-white text-xs h-8"
                  data-ocid="gstin_gen.generate.button"
                >
                  <RefreshCw size={13} className="mr-1.5" />
                  Generate GSTIN
                </Button>
              </div>
            </SectionCard>

            <SectionCard title="Generated GSTIN">
              {generatedGSTIN ? (
                <div className="space-y-4">
                  <div className="bg-gov-light border border-gov-border rounded p-4 text-center">
                    <p className="text-xs text-gov-muted mb-2">
                      Your Generated GSTIN
                    </p>
                    <p className="text-2xl font-mono font-bold text-gov-navy tracking-widest">
                      {generatedGSTIN}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full text-xs h-8 border-gov-border"
                    onClick={() => handleCopy(generatedGSTIN)}
                    data-ocid="gstin_gen.copy.button"
                  >
                    <Copy size={13} className="mr-1.5" />
                    Copy to Clipboard
                  </Button>
                  <div className="text-xs space-y-1.5 bg-gov-light p-3 rounded border border-gov-border">
                    <p className="font-semibold text-gov-navy mb-2">
                      Breakdown:
                    </p>
                    <div className="grid grid-cols-2 gap-1">
                      <span className="text-gov-muted">State Code:</span>
                      <span className="font-mono font-medium">
                        {generatedGSTIN.substring(0, 2)} (
                        {STATES.find((s) => s.code === genState)?.name})
                      </span>
                      <span className="text-gov-muted">PAN:</span>
                      <span className="font-mono font-medium">
                        {generatedGSTIN.substring(2, 12)}
                      </span>
                      <span className="text-gov-muted">Entity Code:</span>
                      <span className="font-mono font-medium">
                        {generatedGSTIN.substring(12, 13)}
                      </span>
                      <span className="text-gov-muted">Default 'Z':</span>
                      <span className="font-mono font-medium">
                        {generatedGSTIN.substring(13, 14)}
                      </span>
                      <span className="text-gov-muted">Check Digit:</span>
                      <span className="font-mono font-medium">
                        {generatedGSTIN.substring(14, 15)}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className="flex flex-col items-center justify-center py-12 text-gov-muted"
                  data-ocid="gstin_gen.empty_state"
                >
                  <RefreshCw size={32} className="mb-3 opacity-30" />
                  <p className="text-xs">
                    Fill the form and click Generate GSTIN
                  </p>
                </div>
              )}
            </SectionCard>
          </div>
        </TabsContent>

        {/* Batch Generator */}
        <TabsContent value="batch">
          <SectionCard title="Batch GSTIN Generator">
            <div className="flex items-end gap-3 mb-4">
              <div>
                <Label className="text-xs font-medium text-gov-text">
                  Number of GSTINs (1-100)
                </Label>
                <Input
                  type="number"
                  className="mt-1 text-xs h-8 w-24"
                  value={batchCount}
                  onChange={(e) => setBatchCount(e.target.value)}
                  min="1"
                  max="100"
                  data-ocid="gstin_gen.batch_count.input"
                />
              </div>
              <Button
                onClick={handleBatchGenerate}
                className="bg-gov-accent hover:bg-gov-blue text-white text-xs h-8"
                data-ocid="gstin_gen.batch_generate.button"
              >
                <RefreshCw size={13} className="mr-1.5" />
                Generate Batch
              </Button>
              {batchRows.length > 0 && (
                <Button
                  variant="outline"
                  className="text-xs h-8 border-gov-border"
                  onClick={handleDownloadCSV}
                  data-ocid="gstin_gen.download_csv.button"
                >
                  <Download size={13} className="mr-1.5" />
                  Download CSV
                </Button>
              )}
            </div>
            {batchRows.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="gov-table">
                  <thead>
                    <tr>
                      <th>S.No</th>
                      <th>State Code</th>
                      <th>State Name</th>
                      <th>PAN</th>
                      <th>Generated GSTIN</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {batchRows.map((row, idx) => (
                      <tr
                        key={row.gstin}
                        data-ocid={`gstin_gen.batch.item.${idx + 1}`}
                      >
                        <td>{idx + 1}</td>
                        <td className="font-mono">{row.state}</td>
                        <td>{row.stateName}</td>
                        <td className="font-mono">{row.pan}</td>
                        <td className="font-mono font-medium tracking-wider">
                          {row.gstin}
                        </td>
                        <td>
                          <button
                            type="button"
                            onClick={() => handleCopy(row.gstin)}
                            className="text-gov-accent hover:text-gov-blue text-xs"
                          >
                            <Copy size={12} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div
                className="text-center py-8 text-gov-muted text-xs"
                data-ocid="gstin_gen.batch.empty_state"
              >
                Click "Generate Batch" to create multiple dummy GSTINs
              </div>
            )}
          </SectionCard>
        </TabsContent>

        {/* Validator */}
        <TabsContent value="validate">
          <SectionCard title="GSTIN Validator">
            <div className="max-w-md">
              <div className="space-y-3">
                <div>
                  <Label className="text-xs font-medium text-gov-text">
                    Enter GSTIN to Validate
                  </Label>
                  <Input
                    className="mt-1 text-xs h-8 font-mono uppercase"
                    value={validateInput}
                    onChange={(e) =>
                      setValidateInput(e.target.value.toUpperCase())
                    }
                    maxLength={15}
                    placeholder="07AABCU9603R1ZX"
                    data-ocid="gstin_gen.validate.input"
                  />
                </div>
                <Button
                  onClick={handleValidate}
                  className="bg-gov-accent hover:bg-gov-blue text-white text-xs h-8"
                  data-ocid="gstin_gen.validate.button"
                >
                  Validate GSTIN
                </Button>
              </div>

              {validateResult && (
                <div className="mt-4" data-ocid="gstin_gen.validate.result">
                  {validateResult.valid ? (
                    <div className="bg-green-50 border border-green-300 rounded p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle size={18} className="text-green-600" />
                        <span className="font-semibold text-green-800 text-sm">
                          Valid GSTIN
                        </span>
                      </div>
                      {validateResult.breakdown && (
                        <div className="text-xs space-y-1.5">
                          <div className="grid grid-cols-2 gap-1">
                            <span className="text-gov-muted">State Code:</span>
                            <span className="font-mono font-medium">
                              {validateResult.breakdown.stateCode} (
                              {validateResult.breakdown.stateName})
                            </span>
                            <span className="text-gov-muted">PAN:</span>
                            <span className="font-mono font-medium">
                              {validateResult.breakdown.pan}
                            </span>
                            <span className="text-gov-muted">Entity Code:</span>
                            <span className="font-mono font-medium">
                              {validateResult.breakdown.entityCode}
                            </span>
                            <span className="text-gov-muted">Check Digit:</span>
                            <span className="font-mono font-medium">
                              {validateResult.breakdown.checkDigit} (✓ matches)
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="bg-red-50 border border-red-300 rounded p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <XCircle size={18} className="text-red-600" />
                        <span className="font-semibold text-red-800 text-sm">
                          Invalid GSTIN
                        </span>
                      </div>
                      <p className="text-xs text-red-700">
                        {validateResult.error ||
                          "Check digit mismatch or invalid format."}
                      </p>
                      {validateResult.breakdown && (
                        <div className="text-xs mt-2 space-y-1">
                          <div className="grid grid-cols-2 gap-1">
                            <span className="text-gov-muted">State Code:</span>
                            <span className="font-mono">
                              {validateResult.breakdown.stateCode} (
                              {validateResult.breakdown.stateName})
                            </span>
                            <span className="text-gov-muted">PAN:</span>
                            <span className="font-mono">
                              {validateResult.breakdown.pan}
                            </span>
                            <span className="text-gov-muted">
                              Check Digit (given):
                            </span>
                            <span className="font-mono text-red-600">
                              {validateResult.breakdown.checkDigit}
                            </span>
                            <span className="text-gov-muted">
                              Check Digit (expected):
                            </span>
                            <span className="font-mono text-green-600">
                              {validateResult.breakdown.computedCheck}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
