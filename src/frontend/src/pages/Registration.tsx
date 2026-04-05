import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, ChevronRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import { businessTypes, stateCodes } from "../data/constants";
import { hsnCodes } from "../data/hsnCodes";

const steps = [
  { id: 1, label: "Business Details" },
  { id: 2, label: "Business Type" },
  { id: 3, label: "Principal Place" },
  { id: 4, label: "Additional Place" },
  { id: 5, label: "Goods & Services" },
  { id: 6, label: "Verification" },
];

const defaultForm = {
  businessName: "",
  pan: "",
  email: "",
  phone: "",
  businessType: "Proprietorship",
  stateCode: "07",
  address: "",
  city: "",
  district: "",
  pincode: "",
  additionalAddress: "",
  hsn: "",
  declaration: false,
};

export default function Registration() {
  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [arn, setArn] = useState("");

  const validate = (step: number): boolean => {
    const errs: Record<string, string> = {};
    if (step === 1) {
      if (!form.businessName.trim()) errs.businessName = "Required";
      if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(form.pan))
        errs.pan = "Invalid PAN";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        errs.email = "Invalid email";
      if (!/^[0-9]{10}$/.test(form.phone)) errs.phone = "Invalid phone";
    }
    if (step === 3) {
      if (!form.address.trim()) errs.address = "Required";
      if (!/^[0-9]{6}$/.test(form.pincode)) errs.pincode = "Invalid PIN code";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (!validate(currentStep)) return;
    if (currentStep < 6) setCurrentStep(currentStep + 1);
  };

  const handleSubmit = () => {
    if (!form.declaration) {
      toast.error("Please accept the declaration");
      return;
    }
    const newArn = `AA${form.stateCode}${Date.now().toString().slice(-10)}`;
    setArn(newArn);
    setSubmitted(true);
    toast.success("Registration application submitted!");
  };

  const F = ({
    id,
    label,
    placeholder,
    type = "text",
    required = false,
  }: {
    id: keyof typeof form;
    label: string;
    placeholder?: string;
    type?: string;
    required?: boolean;
  }) => (
    <div>
      <Label className="text-xs font-medium">
        {label}
        {required && " *"}
      </Label>
      <Input
        id={id}
        type={type}
        value={form[id] as string}
        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
        placeholder={placeholder}
        className="mt-1 text-sm"
        data-ocid={`registration.${id}_input`}
      />
      {errors[id] && <p className="text-red-600 text-xs mt-1">{errors[id]}</p>}
    </div>
  );

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={40} className="text-green-600" />
        </div>
        <h2 className="text-xl font-bold text-gov-navy mb-2">
          Application Submitted Successfully
        </h2>
        <p className="text-sm text-gov-muted mb-4">
          Your GST Registration application has been submitted.
        </p>
        <div className="bg-gov-light rounded p-4 inline-block">
          <p className="text-xs text-gov-muted">
            Application Reference Number (ARN)
          </p>
          <p className="text-xl font-bold text-gov-navy font-mono">{arn}</p>
        </div>
        <p className="text-xs text-gov-muted mt-4">
          Keep this ARN for future reference. You will receive updates on your
          registered mobile/email.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="New GST Registration (REG-01)"
        subtitle="Apply for GST registration for your business"
      />

      {/* Step indicator */}
      <div className="flex items-center gap-0 mb-6 overflow-x-auto">
        {steps.map((step, idx) => (
          <div key={step.id} className="flex items-center">
            <div
              className={`flex items-center gap-2 px-3 py-2 text-xs font-medium whitespace-nowrap rounded-sm ${
                step.id < currentStep
                  ? "text-green-600 bg-green-50"
                  : step.id === currentStep
                    ? "bg-gov-teal text-white"
                    : "text-gov-muted bg-gray-50"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                  step.id < currentStep
                    ? "bg-green-100 text-green-700"
                    : step.id === currentStep
                      ? "bg-white text-gov-teal"
                      : "bg-gray-200 text-gray-500"
                }`}
              >
                {step.id < currentStep ? "✓" : step.id}
              </span>
              {step.label}
            </div>
            {idx < steps.length - 1 && (
              <ChevronRight
                size={14}
                className="text-gov-muted flex-shrink-0"
              />
            )}
          </div>
        ))}
      </div>

      <SectionCard
        title={`Step ${currentStep}: ${steps[currentStep - 1].label}`}
      >
        <div className="max-w-xl">
          {currentStep === 1 && (
            <div className="space-y-4">
              <F
                id="businessName"
                label="Legal Name of Business"
                required
                placeholder="As per PAN"
              />
              <F
                id="pan"
                label="PAN Number"
                required
                placeholder="AABCU9603R"
              />
              <F
                id="email"
                label="Email Address"
                required
                type="email"
                placeholder="your@email.com"
              />
              <F
                id="phone"
                label="Mobile Number"
                required
                placeholder="10-digit mobile"
              />
            </div>
          )}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <Label className="text-xs font-medium">
                  Constitution of Business *
                </Label>
                <select
                  value={form.businessType}
                  onChange={(e) =>
                    setForm({ ...form, businessType: e.target.value })
                  }
                  className="mt-1 w-full border border-gov-border rounded px-3 py-2 text-sm"
                >
                  {businessTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <Label className="text-xs font-medium">State *</Label>
                <select
                  value={form.stateCode}
                  onChange={(e) =>
                    setForm({ ...form, stateCode: e.target.value })
                  }
                  className="mt-1 w-full border border-gov-border rounded px-3 py-2 text-sm"
                >
                  {stateCodes.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.code} - {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
          {currentStep === 3 && (
            <div className="space-y-4">
              <F
                id="address"
                label="Principal Place of Business Address"
                required
                placeholder="Full address"
              />
              <F
                id="city"
                label="City/Town/Village"
                placeholder="e.g. New Delhi"
              />
              <F
                id="district"
                label="District"
                placeholder="e.g. Central Delhi"
              />
              <F
                id="pincode"
                label="PIN Code"
                required
                placeholder="6-digit PIN"
              />
            </div>
          )}
          {currentStep === 4 && (
            <div className="space-y-4">
              <p className="text-xs text-gov-muted">
                If you have additional places of business, enter them here.
                Leave blank to skip.
              </p>
              <div>
                <Label className="text-xs font-medium">
                  Additional Place of Business
                </Label>
                <textarea
                  value={form.additionalAddress}
                  onChange={(e) =>
                    setForm({ ...form, additionalAddress: e.target.value })
                  }
                  className="mt-1 w-full border border-gov-border rounded px-3 py-2 text-sm resize-none"
                  rows={3}
                  placeholder="Enter address"
                />
              </div>
            </div>
          )}
          {currentStep === 5 && (
            <div className="space-y-4">
              <div>
                <Label className="text-xs font-medium">
                  HSN/SAC Codes for your goods/services *
                </Label>
                <Input
                  value={form.hsn}
                  onChange={(e) => setForm({ ...form, hsn: e.target.value })}
                  placeholder="e.g. 7304, 8542, 9954"
                  className="mt-1 text-sm"
                />
                <p className="text-xs text-gov-muted mt-1">
                  Enter comma-separated HSN/SAC codes
                </p>
              </div>
              <div className="bg-gov-light rounded p-3">
                <p className="text-xs font-semibold text-gov-navy mb-2">
                  Common HSN Codes:
                </p>
                <div className="grid grid-cols-2 gap-1">
                  {hsnCodes.slice(0, 6).map((h) => (
                    <div key={h.code} className="text-xs text-gov-muted">
                      <span className="font-medium text-gov-accent">
                        {h.code}
                      </span>{" "}
                      - {h.description.slice(0, 30)}...
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {currentStep === 6 && (
            <div className="space-y-4">
              <div className="bg-gov-light rounded p-4 space-y-2">
                <h4 className="font-semibold text-gov-navy text-sm">
                  Application Summary
                </h4>
                {[
                  { l: "Business Name", v: form.businessName },
                  { l: "PAN", v: form.pan },
                  { l: "Email", v: form.email },
                  { l: "Mobile", v: form.phone },
                  { l: "Business Type", v: form.businessType },
                  {
                    l: "State",
                    v: stateCodes.find((s) => s.code === form.stateCode)?.name,
                  },
                  { l: "Address", v: form.address },
                  { l: "PIN Code", v: form.pincode },
                ].map((row) => (
                  <div key={row.l} className="flex gap-2">
                    <span className="text-xs text-gov-muted w-28">
                      {row.l}:
                    </span>
                    <span className="text-xs font-medium text-gov-text">
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.declaration}
                  onChange={(e) =>
                    setForm({ ...form, declaration: e.target.checked })
                  }
                  className="mt-0.5"
                />
                <span className="text-xs text-gov-text">
                  I hereby solemnly affirm and declare that the information
                  given herein above is true and correct to the best of my
                  knowledge and belief and nothing has been concealed therefrom.
                </span>
              </label>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <Button
                onClick={() => setCurrentStep(currentStep - 1)}
                variant="outline"
                className="text-sm"
                data-ocid="registration.prev_button"
              >
                ← Previous
              </Button>
            )}
            {currentStep < 6 ? (
              <Button
                onClick={handleNext}
                className="bg-gov-accent text-white text-sm"
                data-ocid="registration.next_button"
              >
                Next →
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                className="bg-green-600 text-white text-sm"
                data-ocid="registration.submit_button"
              >
                Submit Application
              </Button>
            )}
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
