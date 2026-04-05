import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import { useAuthStore } from "../stores/authStore";

const coreFields = [
  "Legal Name of Business",
  "State/UT of Principal Place of Business",
  "Addition/Deletion of Stakeholders",
  "Change in Constitution of Business",
];

const nonCoreFields = [
  "Bank Account Details",
  "Authorized Signatory",
  "Additional Place of Business",
  "Mobile Number / Email Address",
  "HSN/SAC Codes",
  "Details of Goods/Services",
];

const supportingDocList = [
  "Proof of address change (if applicable)",
  "Amended registration certificate",
  "Board resolution / Consent letter",
  "Affidavit on stamp paper",
  "Bank statement",
];

function generateARN() {
  return `AA${Math.random().toString().slice(2, 14)}`;
}

export default function AmendRegistration() {
  const { user } = useAuthStore();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<"core" | "noncore" | "">("");
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [newValues, setNewValues] = useState<Record<string, string>>({});
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [verificationMethod, setVerificationMethod] = useState("EVC");
  const [otp, setOtp] = useState("");
  const [submittedARN, setSubmittedARN] = useState("");

  const toggleField = (f: string) => {
    setSelectedFields((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f],
    );
  };

  const handleSubmit = () => {
    if (!otp) {
      toast.error("Please enter the OTP");
      return;
    }
    const arn = generateARN();
    setSubmittedARN(arn);
    setStep(5);
    toast.success(`Amendment application submitted! ARN: ${arn}`);
  };

  if (step === 5) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="bg-white border border-gov-border rounded-sm p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">✓</span>
          </div>
          <h2 className="text-xl font-bold text-gov-navy mb-2">
            Amendment Application Submitted
          </h2>
          <p className="text-gov-muted text-sm mb-4">
            Your REG-14 amendment application has been submitted successfully.
          </p>
          <div className="bg-gov-light rounded p-4 inline-block">
            <div className="text-xs text-gov-muted mb-1">ARN</div>
            <div className="text-lg font-mono font-bold text-gov-accent">
              {submittedARN}
            </div>
            <div className="text-xs text-gov-muted mt-1">
              Type:{" "}
              {category === "core"
                ? "Core Amendment (Requires Officer Approval)"
                : "Non-Core Amendment (Self-Approved)"}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="Amendment of Registration - REG-14"
        subtitle="Amend core or non-core details of your GST registration"
      />

      {/* Step Indicator */}
      <div className="flex items-center mb-6 bg-white border border-gov-border rounded-sm p-3 overflow-x-auto">
        {["Select Category", "Select Fields", "New Values", "Verification"].map(
          (s, i) => (
            <div key={s} className="flex items-center flex-shrink-0">
              <div
                className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                  step === i + 1
                    ? "bg-gov-teal text-white"
                    : step > i + 1
                      ? "text-green-700"
                      : "text-gov-muted"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                    step === i + 1
                      ? "border-white bg-white text-gov-teal"
                      : step > i + 1
                        ? "border-green-600 text-green-600"
                        : "border-gov-border text-gov-muted"
                  }`}
                >
                  {step > i + 1 ? "✓" : i + 1}
                </span>
                {s}
              </div>
              {i < 3 && <div className="mx-1 text-gov-border">›</div>}
            </div>
          ),
        )}
      </div>

      {step === 1 && (
        <SectionCard title="Step 1: Select Amendment Category">
          <div className="mb-3 bg-blue-50 border border-blue-200 rounded p-3 text-xs text-blue-700">
            <strong>GSTIN:</strong> {user?.gstin || "07AABCU9603R1ZX"} |{" "}
            <strong>Legal Name:</strong>{" "}
            {user?.businessName || "Sharma Traders & Co."}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setCategory("core")}
              className={`p-4 border-2 rounded text-left transition-all ${
                category === "core"
                  ? "border-gov-teal bg-gov-teal/5"
                  : "border-gov-border hover:border-gov-accent"
              }`}
              data-ocid="amend.core_button"
            >
              <div className="font-semibold text-sm text-gov-navy mb-1">
                Core Fields
              </div>
              <div className="text-xs text-gov-muted">
                Changes require officer approval (Processing time: 15 working
                days)
              </div>
              <ul className="text-xs text-gov-text mt-2 space-y-0.5">
                {coreFields.map((f) => (
                  <li key={f} className="flex items-center gap-1">
                    <span className="text-gov-accent">•</span>
                    {f}
                  </li>
                ))}
              </ul>
            </button>
            <button
              type="button"
              onClick={() => setCategory("noncore")}
              className={`p-4 border-2 rounded text-left transition-all ${
                category === "noncore"
                  ? "border-gov-teal bg-gov-teal/5"
                  : "border-gov-border hover:border-gov-accent"
              }`}
              data-ocid="amend.noncore_button"
            >
              <div className="font-semibold text-sm text-gov-navy mb-1">
                Non-Core Fields
              </div>
              <div className="text-xs text-gov-muted">
                Self-approved changes, effective immediately
              </div>
              <ul className="text-xs text-gov-text mt-2 space-y-0.5">
                {nonCoreFields.map((f) => (
                  <li key={f} className="flex items-center gap-1">
                    <span className="text-gov-accent">•</span>
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          </div>
          <div className="flex gap-3 mt-4">
            <Button
              onClick={() => {
                if (!category) {
                  toast.error("Please select amendment category");
                  return;
                }
                setStep(2);
              }}
              className="bg-gov-accent text-white text-sm"
              data-ocid="amend.next_button"
            >
              Next ›
            </Button>
          </div>
        </SectionCard>
      )}

      {step === 2 && (
        <SectionCard
          title={`Step 2: Select Fields to Amend (${category === "core" ? "Core" : "Non-Core"})`}
        >
          <div className="space-y-2">
            {(category === "core" ? coreFields : nonCoreFields).map((f, i) => (
              <div
                key={f}
                className="flex items-center gap-2 p-2 border border-gov-border rounded hover:bg-gov-light"
              >
                <Checkbox
                  id={`field-${i}`}
                  checked={selectedFields.includes(f)}
                  onCheckedChange={() => toggleField(f)}
                  data-ocid={`amend.field_checkbox.${i + 1}`}
                />
                <label
                  htmlFor={`field-${i}`}
                  className="text-sm text-gov-text cursor-pointer"
                >
                  {f}
                </label>
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-4">
            <Button
              onClick={() => setStep(1)}
              variant="outline"
              className="text-sm"
              data-ocid="amend.back_button"
            >
              ‹ Back
            </Button>
            <Button
              onClick={() => {
                if (!selectedFields.length) {
                  toast.error("Select at least one field");
                  return;
                }
                setStep(3);
              }}
              className="bg-gov-accent text-white text-sm"
              data-ocid="amend.next_step2_button"
            >
              Next ›
            </Button>
          </div>
        </SectionCard>
      )}

      {step === 3 && (
        <SectionCard title="Step 3: Enter New Values">
          <div className="space-y-4">
            {selectedFields.map((f) => (
              <div key={f}>
                <label
                  className="text-xs font-semibold text-gov-text block mb-1"
                  htmlFor="amendr-1-f-new-value"
                >
                  {f} - New Value <span className="text-red-500">*</span>
                </label>
                <input
                  id="amendr-1-f-new-value"
                  value={newValues[f] || ""}
                  onChange={(e) =>
                    setNewValues({ ...newValues, [f]: e.target.value })
                  }
                  placeholder={`Enter new ${f.toLowerCase()}`}
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="amend.field_input"
                />
              </div>
            ))}
          </div>
          <div className="mt-4">
            <p className="text-xs font-semibold text-gov-navy mb-2">
              Supporting Documents
            </p>
            <div className="grid grid-cols-2 gap-2">
              {supportingDocList.map((doc, i) => (
                <div
                  key={doc}
                  className="flex items-center gap-2 p-2 border border-gov-border rounded"
                >
                  <Checkbox
                    id={`sdoc-${i}`}
                    checked={selectedDocs.includes(doc)}
                    onCheckedChange={() =>
                      setSelectedDocs((p) =>
                        p.includes(doc)
                          ? p.filter((x) => x !== doc)
                          : [...p, doc],
                      )
                    }
                    data-ocid={`amend.doc_checkbox.${i + 1}`}
                  />
                  <label
                    htmlFor={`sdoc-${i}`}
                    className="text-xs text-gov-text cursor-pointer"
                  >
                    {doc}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button
              onClick={() => setStep(2)}
              variant="outline"
              className="text-sm"
            >
              ‹ Back
            </Button>
            <Button
              onClick={() => setStep(4)}
              className="bg-gov-accent text-white text-sm"
              data-ocid="amend.next_step3_button"
            >
              Next ›
            </Button>
          </div>
        </SectionCard>
      )}

      {step === 4 && (
        <SectionCard title="Step 4: Verification">
          <div className="mb-4">
            <p className="text-xs font-semibold text-gov-navy mb-2">
              Select Verification Method
            </p>
            <div className="flex gap-4">
              {[
                "EVC (OTP on Registered Mobile)",
                "DSC (Digital Signature)",
              ].map((m, i) => (
                <label
                  key={m}
                  className="flex items-center gap-2 cursor-pointer text-sm"
                  htmlFor="amendr-2-setverificationmetho"
                >
                  <input
                    type="radio"
                    name="verif"
                    value={i === 0 ? "EVC" : "DSC"}
                    checked={verificationMethod === (i === 0 ? "EVC" : "DSC")}
                    onChange={() =>
                      setVerificationMethod(i === 0 ? "EVC" : "DSC")
                    }
                    data-ocid={`amend.verif_radio.${i + 1}`}
                  />
                  {m}
                </label>
              ))}
            </div>
          </div>
          {verificationMethod === "EVC" ? (
            <div>
              <Button
                variant="outline"
                className="text-sm mb-3"
                data-ocid="amend.send_otp_button"
              >
                Send OTP to Registered Mobile
              </Button>
              <div>
                <label
                  htmlFor="amendr-2-setverificationmetho"
                  className="text-xs font-semibold text-gov-text block mb-1"
                >
                  Enter OTP <span className="text-red-500">*</span>
                </label>
                <input
                  id="amendr-2-setverificationmetho"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  maxLength={6}
                  className="w-48 border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="amend.otp_input"
                />
              </div>
            </div>
          ) : (
            <div className="bg-gov-light p-4 rounded text-xs text-gov-muted">
              Please attach your DSC certificate and sign the application.
            </div>
          )}
          <div className="flex gap-3 mt-4">
            <Button
              onClick={() => setStep(3)}
              variant="outline"
              className="text-sm"
            >
              ‹ Back
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-gov-teal text-white text-sm"
              data-ocid="amend.submit_button"
            >
              Submit Amendment Application
            </Button>
          </div>
        </SectionCard>
      )}
    </div>
  );
}
