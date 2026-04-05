import { useState } from "react";
import { toast } from "sonner";
import PageStepper from "../components/common/PageStepper";
import PageTitle from "../components/common/PageTitle";
import ScrollableTable from "../components/common/ScrollableTable";
import Breadcrumb from "../components/layout/Breadcrumb";

const STEPS = [
  { label: "Basic Details" },
  { label: "Qualification" },
  { label: "Experience" },
  { label: "Client Enrollment" },
  { label: "Verification" },
];

export default function GSTPractitionerPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "",
    pan: "",
    dob: "",
    email: "",
    mobile: "",
    qualification: "CA",
    enrollNo: "",
    practiceArea: "",
    yrsExp: "",
    address: "",
    state: "Maharashtra",
  });
  const [enrolled, setEnrolled] = useState(false);

  const clients = [
    {
      gstin: "27AAPFU0939F1ZV",
      name: "ABC Pvt Ltd",
      authorized: true,
      from: "2023-04-01",
    },
    {
      gstin: "29AABCT1332L1ZD",
      name: "XYZ Corp",
      authorized: true,
      from: "2023-07-15",
    },
  ];

  if (enrolled)
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Breadcrumb />
          <PageTitle
            title="GST Practitioner Dashboard"
            subtitle="Manage enrolled clients and filings"
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
            {[
              { label: "Enrolled Clients", val: "2" },
              { label: "Returns Filed (FY)", val: "24" },
              { label: "Pending Filings", val: "3" },
              { label: "GSTP ID", val: "GSTP-2024-0001" },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white border border-gray-200 rounded p-4 shadow-sm text-center"
              >
                <div className="text-xs text-gray-500">{s.label}</div>
                <div className="text-lg font-bold text-gov-navy mt-1">
                  {s.val}
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
              Enrolled Clients
            </div>
            <ScrollableTable>
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gov-light">
                    {[
                      "GSTIN",
                      "Legal Name",
                      "Authorization Status",
                      "Enrolled From",
                      "Actions",
                    ].map((h) => (
                      <th
                        key={h}
                        className="border border-gray-300 px-3 py-2 text-left whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {clients.map((c, i) => (
                    <tr
                      key={c.gstin}
                      className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      <td className="border border-gray-200 px-3 py-2 font-mono whitespace-nowrap">
                        {c.gstin}
                      </td>
                      <td className="border border-gray-200 px-3 py-2 whitespace-nowrap">
                        {c.name}
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded whitespace-nowrap">
                          Authorized
                        </span>
                      </td>
                      <td className="border border-gray-200 px-3 py-2 whitespace-nowrap">
                        {c.from}
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        <button
                          type="button"
                          onClick={() =>
                            toast.info(`File return for ${c.name}`)
                          }
                          className="text-xs text-blue-600 hover:underline mr-2 whitespace-nowrap"
                        >
                          File Return
                        </button>
                        <button
                          type="button"
                          onClick={() => toast.info("View details")}
                          className="text-xs text-gray-600 hover:underline whitespace-nowrap"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollableTable>
          </div>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="GST Practitioner - Enrollment (Form PCT-01)"
          subtitle="Register as a GST Practitioner to file returns on behalf of taxpayers"
        />

        {/* PageStepper — 1-based so add 1 to step (0-based) */}
        <PageStepper steps={STEPS} currentStep={step + 1} />

        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
            {STEPS[step].label}
          </div>
          <div className="p-4">
            {step === 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="f1-full-name"
                    className="text-xs text-gray-600"
                  >
                    Full Name *
                  </label>
                  <input
                    id="f1-full-name"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label htmlFor="f2-pan" className="text-xs text-gray-600">
                    PAN *
                  </label>
                  <input
                    id="f2-pan"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.pan}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, pan: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label htmlFor="f3-dob" className="text-xs text-gray-600">
                    Date of Birth *
                  </label>
                  <input
                    id="f3-dob"
                    type="date"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.dob}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, dob: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label htmlFor="f4-email" className="text-xs text-gray-600">
                    Email ID *
                  </label>
                  <input
                    id="f4-email"
                    type="email"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label htmlFor="f5-mobile" className="text-xs text-gray-600">
                    Mobile Number *
                  </label>
                  <input
                    id="f5-mobile"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.mobile}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, mobile: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label htmlFor="f6-state" className="text-xs text-gray-600">
                    State
                  </label>
                  <select
                    id="f6-state"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                  >
                    <option>Maharashtra</option>
                    <option>Delhi</option>
                    <option>Karnataka</option>
                  </select>
                </div>
              </div>
            )}
            {step === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="f7-qual" className="text-xs text-gray-600">
                    Qualification *
                  </label>
                  <select
                    id="f7-qual"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.qualification}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, qualification: e.target.value }))
                    }
                  >
                    <option>CA</option>
                    <option>CS</option>
                    <option>CMA</option>
                    <option>Advocate</option>
                    <option>Graduate</option>
                    <option>Retired Government Officer</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="f8-enroll" className="text-xs text-gray-600">
                    Enrollment/Reg. Number
                  </label>
                  <input
                    id="f8-enroll"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.enrollNo}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, enrollNo: e.target.value }))
                    }
                  />
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <label
                    htmlFor="f9-practice"
                    className="text-xs text-gray-600"
                  >
                    Practice Area
                  </label>
                  <input
                    id="f9-practice"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.practiceArea}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, practiceArea: e.target.value }))
                    }
                  />
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="f10-exp" className="text-xs text-gray-600">
                    Years of Experience *
                  </label>
                  <input
                    id="f10-exp"
                    type="number"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.yrsExp}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, yrsExp: e.target.value }))
                    }
                  />
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <label htmlFor="f11-addr" className="text-xs text-gray-600">
                    Address *
                  </label>
                  <textarea
                    id="f11-addr"
                    rows={3}
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.address}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, address: e.target.value }))
                    }
                  />
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="text-sm text-gray-600">
                <p className="mb-3">
                  After enrollment, taxpayers can authorize you to file returns
                  on their behalf using Form GST PCT-05.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded p-3 text-blue-700 text-xs">
                  You can enroll clients after your GST Practitioner ID is
                  generated.
                </div>
              </div>
            )}
            {step === 4 && (
              <div className="space-y-3">
                <div className="bg-gray-50 p-4 rounded border">
                  <div className="text-sm font-semibold mb-2">
                    Review Your Details
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-gray-500">Name:</span> {form.name}
                    </div>
                    <div>
                      <span className="text-gray-500">PAN:</span> {form.pan}
                    </div>
                    <div>
                      <span className="text-gray-500">Email:</span> {form.email}
                    </div>
                    <div>
                      <span className="text-gray-500">Qualification:</span>{" "}
                      {form.qualification}
                    </div>
                  </div>
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="rounded" required />I hereby
                  declare that the information provided is true and correct.
                </label>
              </div>
            )}
          </div>
          <div className="p-4 border-t border-gray-200 flex gap-3">
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="bg-gray-200 text-gray-700 text-sm px-4 py-2 rounded"
              >
                Previous
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="bg-gov-navy text-white text-sm px-6 py-2 rounded"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setEnrolled(true);
                  toast.success(
                    "GST Practitioner enrolled! ID: GSTP-2024-0001",
                  );
                }}
                className="bg-green-600 text-white text-sm px-6 py-2 rounded"
              >
                Submit Application
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
