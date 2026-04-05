import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, ChevronRight, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { businessTypes, stateCodes } from "../data/constants";
import { Business, useBusinessStore } from "../stores/businessStore";

type Step = "details" | "pan" | "address" | "summary";

const defaultForm = {
  name: "",
  pan: "",
  address: "",
  stateCode: "07",
  businessType: "Proprietorship",
  turnover: "",
};

export default function BusinessProfile() {
  const { businesses, addBusiness, removeBusiness } = useBusinessStore();
  const [showForm, setShowForm] = useState(false);
  const [step, setStep] = useState<Step>("details");
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (s: Step) => {
    const errs: Record<string, string> = {};
    if (s === "details") {
      if (!form.name.trim()) errs.name = "Business name is required";
    }
    if (s === "pan") {
      if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(form.pan))
        errs.pan = "Invalid PAN format (e.g. AABCU9603R)";
    }
    if (s === "address") {
      if (!form.address.trim()) errs.address = "Address is required";
      if (!form.stateCode) errs.stateCode = "State is required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => {
    const steps: Step[] = ["details", "pan", "address", "summary"];
    const idx = steps.indexOf(step);
    if (!validate(step)) return;
    if (idx < steps.length - 1) setStep(steps[idx + 1]);
  };

  const prev = () => {
    const steps: Step[] = ["details", "pan", "address", "summary"];
    const idx = steps.indexOf(step);
    if (idx > 0) setStep(steps[idx - 1]);
  };

  const handleSubmit = () => {
    const pan = form.pan.toUpperCase();
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const checksum = chars[Math.floor(Math.random() * 36)];
    const gstin = `${form.stateCode.padStart(2, "0")}${pan}1Z${checksum}`;
    addBusiness({
      name: form.name,
      pan,
      address: form.address,
      stateCode: form.stateCode,
      businessType: form.businessType,
      turnover: Number.parseFloat(form.turnover) || 0,
      gstin,
      status: "Active",
      registrationDate: new Date().toISOString().split("T")[0],
    });
    toast.success("Business added successfully!");
    setShowForm(false);
    setStep("details");
    setForm(defaultForm);
  };

  const stepIdx = ["details", "pan", "address", "summary"].indexOf(step);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Business Profile"
        subtitle="Manage your business registrations"
        action={
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-gov-accent hover:bg-gov-blue text-white text-sm"
            data-ocid="business.add_button"
          >
            <Plus size={16} className="mr-1" /> Add Business
          </Button>
        }
      />

      {showForm && (
        <div className="mb-6">
          <SectionCard title="Add New Business">
            {/* Stepper */}
            <div className="flex items-center gap-0 mb-6">
              {[
                "Business Details",
                "PAN & Registration",
                "Address",
                "Summary",
              ].map((s, idx) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded ${
                      idx < stepIdx
                        ? "text-green-600"
                        : idx === stepIdx
                          ? "bg-gov-teal text-white"
                          : "text-gov-muted"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                        idx < stepIdx
                          ? "bg-green-100 text-green-700"
                          : idx === stepIdx
                            ? "bg-white text-gov-teal"
                            : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    {s}
                  </div>
                  {idx < 3 && (
                    <ChevronRight size={14} className="text-gov-muted" />
                  )}
                </div>
              ))}
            </div>

            <div className="max-w-lg space-y-4">
              {step === "details" && (
                <>
                  <div>
                    <Label className="text-sm font-medium">
                      Business Name *
                    </Label>
                    <Input
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Legal name of business"
                      className="mt-1"
                      data-ocid="business.name_input"
                    />
                    {errors.name && (
                      <p className="text-red-600 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <Label className="text-sm font-medium">
                      Business Type *
                    </Label>
                    <select
                      value={form.businessType}
                      onChange={(e) =>
                        setForm({ ...form, businessType: e.target.value })
                      }
                      className="mt-1 w-full border border-gov-border rounded px-3 py-2 text-sm"
                      data-ocid="business.type_select"
                    >
                      {businessTypes.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">
                      Annual Turnover (₹)
                    </Label>
                    <Input
                      value={form.turnover}
                      onChange={(e) =>
                        setForm({ ...form, turnover: e.target.value })
                      }
                      placeholder="e.g. 5000000"
                      type="number"
                      className="mt-1"
                    />
                  </div>
                </>
              )}

              {step === "pan" && (
                <div>
                  <Label className="text-sm font-medium">PAN Number *</Label>
                  <Input
                    value={form.pan}
                    onChange={(e) =>
                      setForm({ ...form, pan: e.target.value.toUpperCase() })
                    }
                    placeholder="AABCU9603R"
                    maxLength={10}
                    className="mt-1 font-mono"
                    data-ocid="business.pan_input"
                  />
                  {errors.pan && (
                    <p className="text-red-600 text-xs mt-1">{errors.pan}</p>
                  )}
                  <p className="text-xs text-gov-muted mt-1">
                    Format: 5 letters + 4 digits + 1 letter
                  </p>
                </div>
              )}

              {step === "address" && (
                <>
                  <div>
                    <Label className="text-sm font-medium">State *</Label>
                    <select
                      value={form.stateCode}
                      onChange={(e) =>
                        setForm({ ...form, stateCode: e.target.value })
                      }
                      className="mt-1 w-full border border-gov-border rounded px-3 py-2 text-sm"
                      data-ocid="business.state_select"
                    >
                      {stateCodes.map((s) => (
                        <option key={s.code} value={s.code}>
                          {s.code} - {s.name}
                        </option>
                      ))}
                    </select>
                    {errors.stateCode && (
                      <p className="text-red-600 text-xs mt-1">
                        {errors.stateCode}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label className="text-sm font-medium">
                      Principal Place of Business *
                    </Label>
                    <textarea
                      value={form.address}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                      placeholder="Full address with PIN code"
                      className="mt-1 w-full border border-gov-border rounded px-3 py-2 text-sm resize-none"
                      rows={3}
                      data-ocid="business.address_textarea"
                    />
                    {errors.address && (
                      <p className="text-red-600 text-xs mt-1">
                        {errors.address}
                      </p>
                    )}
                  </div>
                </>
              )}

              {step === "summary" && (
                <div className="bg-gov-light rounded p-4 space-y-2">
                  <h4 className="font-semibold text-gov-navy text-sm mb-3">
                    Summary - Please Review
                  </h4>
                  {[
                    { label: "Business Name", value: form.name },
                    { label: "Business Type", value: form.businessType },
                    { label: "PAN", value: form.pan },
                    { label: "State Code", value: form.stateCode },
                    { label: "Address", value: form.address },
                    {
                      label: "Annual Turnover",
                      value: `₹${Number.parseFloat(form.turnover || "0").toLocaleString()}`,
                    },
                  ].map((row) => (
                    <div key={row.label} className="flex">
                      <span className="text-xs text-gov-muted w-36 flex-shrink-0">
                        {row.label}:
                      </span>
                      <span className="text-xs font-medium text-gov-text">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-3 pt-2">
                {step !== "details" && (
                  <Button
                    onClick={prev}
                    variant="outline"
                    className="text-sm"
                    data-ocid="business.prev_button"
                  >
                    ← Previous
                  </Button>
                )}
                {step !== "summary" ? (
                  <Button
                    onClick={next}
                    className="bg-gov-accent text-white text-sm"
                    data-ocid="business.next_button"
                  >
                    Next →
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    className="bg-green-600 text-white text-sm"
                    data-ocid="business.submit_button"
                  >
                    Submit Registration
                  </Button>
                )}
                <Button
                  onClick={() => setShowForm(false)}
                  variant="outline"
                  className="text-sm"
                  data-ocid="business.cancel_button"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </SectionCard>
        </div>
      )}

      {/* Business List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {businesses.map((b, idx) => (
          <div
            key={b.id}
            className="bg-white border border-gov-border rounded-sm shadow-xs p-4"
            data-ocid={`business.item.${idx + 1}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gov-teal/10 rounded-full flex items-center justify-center">
                  <Building2 size={20} className="text-gov-teal" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gov-navy">{b.name}</h3>
                  <p className="text-xs text-gov-muted">{b.businessType}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={b.status} />
                <button
                  type="button"
                  onClick={() => {
                    removeBusiness(b.id);
                    toast.success("Business removed");
                  }}
                  className="text-red-500 hover:text-red-700 p-1"
                  data-ocid={`business.delete_button.${idx + 1}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <div className="space-y-1">
              {[
                { label: "GSTIN", value: b.gstin, mono: true },
                { label: "PAN", value: b.pan, mono: true },
                { label: "State", value: b.stateCode },
                { label: "Registered", value: b.registrationDate },
              ].map((row) => (
                <div key={row.label} className="flex gap-2">
                  <span className="text-xs text-gov-muted w-24">
                    {row.label}:
                  </span>
                  <span
                    className={`text-xs font-medium text-gov-text ${row.mono ? "font-mono" : ""}`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
