import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import { financialYears, months, refundGrounds } from "../data/constants";
import { useAuthStore } from "../stores/authStore";

function generateARN() {
  return `AA${Math.random().toString().slice(2, 14)}`;
}

const supportingDocs = [
  "Tax invoices",
  "Shipping bills / Bill of export",
  "FIRC / BRC copy (for services export)",
  "Undertaking by taxpayer",
  "Indemnity bond",
  "Statement of invoices (Annexure B)",
  "Statement 3B (export with payment of tax)",
  "CA Certificate (where applicable)",
];

export default function RefundApplication() {
  const { user } = useAuthStore();
  const [step, setStep] = useState(1);
  const [submittedARN, setSubmittedARN] = useState("");
  const [form, setForm] = useState({
    gstin: user?.gstin || "07AABCU9603R1ZX",
    groundOfRefund: "",
    month: "April",
    year: "2024-25",
    arnRef: "",
    cgst: "",
    sgst: "",
    igst: "",
    cess: "",
    bankName: "",
    branch: "",
    accountNumber: "",
    ifsc: "",
    declaration: false,
  });
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!form.groundOfRefund)
      e.groundOfRefund = "Please select ground of refund";
    if (!form.cgst && !form.sgst && !form.igst)
      e.amount = "At least one tax amount is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Record<string, string> = {};
    if (!form.bankName) e.bankName = "Bank name is required";
    if (!form.accountNumber) e.accountNumber = "Account number is required";
    if (!form.ifsc) e.ifsc = "IFSC code is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!form.declaration) {
      toast.error("Please accept the declaration before submitting");
      return;
    }
    const arn = generateARN();
    setSubmittedARN(arn);
    setStep(4);
    toast.success(`Refund application submitted! ARN: ${arn}`);
  };

  const totalRefund =
    (Number.parseFloat(form.cgst) || 0) +
    (Number.parseFloat(form.sgst) || 0) +
    (Number.parseFloat(form.igst) || 0) +
    (Number.parseFloat(form.cess) || 0);

  const toggleDoc = (doc: string) => {
    setSelectedDocs((prev) =>
      prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc],
    );
  };

  if (step === 4) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="bg-white border border-gov-border rounded-sm p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gov-navy mb-2">
            Refund Application Submitted Successfully
          </h2>
          <p className="text-gov-muted text-sm mb-4">
            Your refund application (RFD-01) has been submitted to the GST
            authorities.
          </p>
          <div className="bg-gov-light rounded p-4 inline-block text-left">
            <div className="text-xs text-gov-muted mb-1">
              Application Reference Number (ARN)
            </div>
            <div className="text-lg font-mono font-bold text-gov-accent">
              {submittedARN}
            </div>
            <div className="text-xs text-gov-muted mt-1">
              Ground: {form.groundOfRefund}
            </div>
            <div className="text-xs text-gov-muted">
              Total Refund Claimed: ₹{totalRefund.toLocaleString()}
            </div>
          </div>
          <div className="mt-6 text-xs text-gov-muted">
            Track your application at{" "}
            <span className="text-gov-accent font-medium">
              Services &gt; Refunds &gt; Track Refund Status
            </span>
          </div>
          <Button
            onClick={() => {
              setStep(1);
              setForm({
                ...form,
                groundOfRefund: "",
                cgst: "",
                sgst: "",
                igst: "",
                cess: "",
              });
            }}
            className="mt-4 bg-gov-accent text-white text-sm"
            data-ocid="refund.new_button"
          >
            File Another Refund
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="Refund Application - RFD-01"
        subtitle="Apply for GST refund - excess balance, export refunds, and other refund claims"
      />

      {/* Step Indicator */}
      <div className="flex items-center mb-6 bg-white border border-gov-border rounded-sm p-3">
        {["Refund Details", "Bank Details", "Documents & Declaration"].map(
          (s, i) => (
            <div key={s} className="flex items-center">
              <div
                className={`flex items-center gap-2 px-3 py-1 rounded text-xs font-medium ${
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
              {i < 2 && <div className="mx-2 text-gov-border">›</div>}
            </div>
          ),
        )}
      </div>

      {step === 1 && (
        <SectionCard title="Step 1: Refund Details">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="rfnd-ml-1-gstin"
              >
                GSTIN <span className="text-red-500">*</span>
              </label>
              <input
                id="rfnd-ml-1-gstin"
                value={form.gstin}
                disabled
                className="w-full border border-gov-border rounded px-3 py-2 text-sm bg-gray-50 text-gov-muted"
              />
            </div>
            <div>
              <label
                htmlFor="refund-1-arn-reference-if-any"
                className="text-xs font-semibold text-gov-text block mb-1"
              >
                ARN Reference (if any)
              </label>
              <input
                id="refund-1-arn-reference-if-any"
                value={form.arnRef}
                onChange={(e) => setForm({ ...form, arnRef: e.target.value })}
                placeholder="Enter ARN if amendment"
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="refund.arn_input"
              />
            </div>
            <div className="col-span-2">
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="rfnd-ml-2-ground-of-refund"
              >
                Ground of Refund <span className="text-red-500">*</span>
              </label>
              <select
                id="rfnd-ml-2-ground-of-refund"
                value={form.groundOfRefund}
                onChange={(e) =>
                  setForm({ ...form, groundOfRefund: e.target.value })
                }
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="refund.ground_select"
              >
                <option value="">-- Select Ground of Refund --</option>
                {refundGrounds.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              {errors.groundOfRefund && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.groundOfRefund}
                </p>
              )}
            </div>
            <div>
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="rfnd-ml-3-tax-period-month"
              >
                Tax Period - Month <span className="text-red-500">*</span>
              </label>
              <select
                id="rfnd-ml-3-tax-period-month"
                value={form.month}
                onChange={(e) => setForm({ ...form, month: e.target.value })}
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="refund.month_select"
              >
                {[
                  "April",
                  "May",
                  "June",
                  "July",
                  "August",
                  "September",
                  "October",
                  "November",
                  "December",
                  "January",
                  "February",
                  "March",
                ].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="rfnd-ml-4-financial-year"
              >
                Financial Year <span className="text-red-500">*</span>
              </label>
              <select
                id="rfnd-ml-4-financial-year"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="refund.year_select"
              >
                {financialYears.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4">
            <div className="font-semibold text-xs text-gov-navy bg-gov-light px-3 py-2 rounded-t border border-gov-border">
              Refund Amount (₹)
            </div>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>CGST (₹)</th>
                  <th>SGST (₹)</th>
                  <th>IGST (₹)</th>
                  <th>CESS (₹)</th>
                  <th>Total Refund (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input
                      type="number"
                      value={form.cgst}
                      onChange={(e) =>
                        setForm({ ...form, cgst: e.target.value })
                      }
                      className="w-full border-0 outline-none text-sm"
                      placeholder="0"
                      data-ocid="refund.cgst_input"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={form.sgst}
                      onChange={(e) =>
                        setForm({ ...form, sgst: e.target.value })
                      }
                      className="w-full border-0 outline-none text-sm"
                      placeholder="0"
                      data-ocid="refund.sgst_input"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={form.igst}
                      onChange={(e) =>
                        setForm({ ...form, igst: e.target.value })
                      }
                      className="w-full border-0 outline-none text-sm"
                      placeholder="0"
                      data-ocid="refund.igst_input"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={form.cess}
                      onChange={(e) =>
                        setForm({ ...form, cess: e.target.value })
                      }
                      className="w-full border-0 outline-none text-sm"
                      placeholder="0"
                      data-ocid="refund.cess_input"
                    />
                  </td>
                  <td className="font-bold text-gov-accent">
                    ₹{totalRefund.toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
            {errors.amount && (
              <p className="text-red-500 text-xs mt-1 px-3">{errors.amount}</p>
            )}
          </div>

          <div className="flex gap-3 mt-4">
            <Button
              onClick={() => {
                if (validateStep1()) setStep(2);
              }}
              className="bg-gov-accent text-white text-sm"
              data-ocid="refund.next_button"
            >
              Next ›
            </Button>
          </div>
        </SectionCard>
      )}

      {step === 2 && (
        <SectionCard title="Step 2: Bank Account Details">
          <p className="text-xs text-gov-muted mb-4">
            Refund amount will be credited to the following bank account. Please
            verify the details carefully.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                key: "bankName",
                label: "Bank Name",
                placeholder: "e.g., State Bank of India",
              },
              {
                key: "branch",
                label: "Branch Name",
                placeholder: "e.g., Connaught Place, New Delhi",
              },
              {
                key: "accountNumber",
                label: "Account Number",
                placeholder: "Enter account number",
              },
              {
                key: "ifsc",
                label: "IFSC Code",
                placeholder: "e.g., SBIN0001234",
              },
            ].map((f) => (
              <div key={f.key}>
                <label
                  className="text-xs font-semibold text-gov-text block mb-1"
                  htmlFor="rfnd-ml-5-f-label"
                >
                  {f.label} <span className="text-red-500">*</span>
                </label>
                <input
                  id="rfnd-ml-5-f-label"
                  value={form[f.key as keyof typeof form] as string}
                  onChange={(e) =>
                    setForm({ ...form, [f.key]: e.target.value })
                  }
                  placeholder={f.placeholder}
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid={`refund.${f.key}_input`}
                />
                {errors[f.key] && (
                  <p className="text-red-500 text-xs mt-1">{errors[f.key]}</p>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-4">
            <Button
              onClick={() => setStep(1)}
              variant="outline"
              className="text-sm"
              data-ocid="refund.back_button"
            >
              ‹ Back
            </Button>
            <Button
              onClick={() => {
                if (validateStep2()) setStep(3);
              }}
              className="bg-gov-accent text-white text-sm"
              data-ocid="refund.next_step2_button"
            >
              Next ›
            </Button>
          </div>
        </SectionCard>
      )}

      {step === 3 && (
        <SectionCard title="Step 3: Supporting Documents & Declaration">
          <p className="text-xs font-semibold text-gov-navy mb-3">
            Select the documents you are attaching with this application:
          </p>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {supportingDocs.map((doc, i) => (
              <div
                key={doc}
                className="flex items-center gap-2 p-2 border border-gov-border rounded hover:bg-gov-light"
              >
                <Checkbox
                  id={`doc-${i}`}
                  checked={selectedDocs.includes(doc)}
                  onCheckedChange={() => toggleDoc(doc)}
                  data-ocid={`refund.doc_checkbox.${i + 1}`}
                />
                <label
                  htmlFor={`doc-${i}`}
                  className="text-xs text-gov-text cursor-pointer"
                >
                  {doc}
                </label>
              </div>
            ))}
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-4">
            <p className="text-xs font-semibold text-yellow-800 mb-2">
              Declaration
            </p>
            <p className="text-xs text-yellow-700 mb-2">
              I hereby declare that the information given above is true, correct
              and complete in all respects and nothing has been concealed
              therefrom. I further declare that I have not claimed and shall not
              claim refund against the same invoices/taxes mentioned in this
              application.
            </p>
            <div className="flex items-center gap-2">
              <Checkbox
                id="declaration"
                checked={form.declaration}
                onCheckedChange={(v) =>
                  setForm({ ...form, declaration: v as boolean })
                }
                data-ocid="refund.declaration_checkbox"
              />
              <label
                htmlFor="declaration"
                className="text-xs font-semibold text-yellow-800 cursor-pointer"
              >
                I confirm the above declaration{" "}
                <span className="text-red-500">*</span>
              </label>
            </div>
          </div>

          <div className="bg-gov-light rounded p-3 text-xs mb-4">
            <div className="font-semibold text-gov-navy mb-2">
              Application Summary
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-gov-muted">GSTIN: </span>
                <span className="font-medium">{form.gstin}</span>
              </div>
              <div>
                <span className="text-gov-muted">Ground: </span>
                <span className="font-medium">{form.groundOfRefund}</span>
              </div>
              <div>
                <span className="text-gov-muted">Period: </span>
                <span className="font-medium">
                  {form.month} {form.year}
                </span>
              </div>
              <div>
                <span className="text-gov-muted">Total Refund: </span>
                <span className="font-bold text-gov-accent">
                  ₹{totalRefund.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => setStep(2)}
              variant="outline"
              className="text-sm"
              data-ocid="refund.back_step3_button"
            >
              ‹ Back
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-gov-teal text-white text-sm"
              data-ocid="refund.submit_button"
            >
              Submit Refund Application (RFD-01)
            </Button>
          </div>
        </SectionCard>
      )}
    </div>
  );
}
