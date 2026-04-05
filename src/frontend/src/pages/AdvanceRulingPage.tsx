import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { HelpCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { useAuthStore } from "../stores/authStore";

const rulingQuestions = [
  "Classification of any goods or services or both",
  "Applicability of a notification issued under the Act",
  "Determination of time and value of supply of goods or services",
  "Admissibility of input tax credit of tax paid or deemed to have been paid",
  "Determination of the liability to pay tax on any goods or services",
  "Whether applicant is required to be registered under the Act",
  "Whether any particular activity constitutes supply of goods or services",
];

const mockApplications = [
  {
    id: "ARA001",
    arn: "AA07082400023456",
    question: "Classification of goods",
    status: "Pending",
    date: "2024-08-10",
    nextHearing: "2024-10-15",
  },
  {
    id: "ARA002",
    arn: "AA07042300045678",
    question: "ITC admissibility on capital goods",
    status: "Approved",
    date: "2023-04-20",
    nextHearing: "-",
  },
];

export default function AdvanceRulingPage() {
  const { user } = useAuthStore();
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  const [form, setForm] = useState({
    activityDesc: "",
    relevantFacts: "",
    questionDetail: "",
    statementOfFacts: "",
  });
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);

  const docList = [
    "Relevant invoices/agreements",
    "Board resolution",
    "Legal opinion",
    "Financial statements",
    "Any other supporting document",
  ];

  const toggleQ = (q: string) =>
    setSelectedQuestions((p) =>
      p.includes(q) ? p.filter((x) => x !== q) : [...p, q],
    );
  const toggleDoc = (d: string) =>
    setSelectedDocs((p) =>
      p.includes(d) ? p.filter((x) => x !== d) : [...p, d],
    );

  const handleSubmit = () => {
    if (
      !selectedQuestions.length ||
      !form.activityDesc ||
      !form.relevantFacts
    ) {
      toast.error("Please fill all required fields");
      return;
    }
    toast.success(
      `Advance Ruling Application (ARA-01) submitted! ARN: AA07${Math.random().toString().slice(2, 10)}`,
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="Advance Ruling Application - ARA-01"
        subtitle="Seek advance ruling from GST Advance Ruling Authority on specific tax matters"
        icon={<HelpCircle size={20} />}
      />

      <div className="bg-blue-50 border border-blue-200 rounded p-3 text-xs text-blue-700 mb-4">
        <strong>About Advance Ruling:</strong> An advance ruling helps taxpayers
        determine their tax liability in advance for proposed or ongoing
        transactions. Applications are decided within 90 days.
      </div>

      <SectionCard
        title="New Advance Ruling Application (ARA-01)"
        className="mb-4"
      >
        <div className="mb-3 text-xs bg-gov-light rounded p-2">
          <span className="text-gov-muted">Applicant: </span>
          <span className="font-semibold">
            {user?.businessName || "Sharma Traders & Co."}
          </span>
          <span className="mx-2 text-gov-muted">|</span>
          <span className="text-gov-muted">GSTIN: </span>
          <span className="font-mono font-semibold text-gov-accent">
            {user?.gstin || "07AABCU9603R1ZX"}
          </span>
        </div>

        <div className="mb-4">
          <p className="text-xs font-semibold text-gov-navy mb-2">
            Questions on which Advance Ruling is sought:{" "}
            <span className="text-red-500">*</span>
          </p>
          <div className="space-y-2">
            {rulingQuestions.map((q, i) => (
              <div
                key={q}
                className="flex items-start gap-2 p-2 border border-gov-border rounded hover:bg-gov-light"
              >
                <Checkbox
                  id={`q-${i}`}
                  checked={selectedQuestions.includes(q)}
                  onCheckedChange={() => toggleQ(q)}
                  data-ocid={`ruling.question_checkbox.${i + 1}`}
                />
                <label
                  htmlFor={`q-${i}`}
                  className="text-xs text-gov-text cursor-pointer"
                >
                  {q}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label
              className="text-xs font-semibold text-gov-text block mb-1"
              htmlFor="advrl-ml-1-description-of-activ"
            >
              Description of Activity / Nature of Supply{" "}
              <span className="text-red-500">*</span>
            </label>
            <textarea
              id="advrl-ml-1-description-of-activ"
              value={form.activityDesc}
              onChange={(e) =>
                setForm({ ...form, activityDesc: e.target.value })
              }
              placeholder="Describe the activity or supply for which advance ruling is sought..."
              rows={4}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm resize-none"
              data-ocid="ruling.activity_textarea"
            />
          </div>
          <div>
            <label
              className="text-xs font-semibold text-gov-text block mb-1"
              htmlFor="advrl-ml-2-statement-of-relevan"
            >
              Statement of Relevant Facts{" "}
              <span className="text-red-500">*</span>
            </label>
            <textarea
              id="advrl-ml-2-statement-of-relevan"
              value={form.relevantFacts}
              onChange={(e) =>
                setForm({ ...form, relevantFacts: e.target.value })
              }
              placeholder="State all relevant facts having bearing on the question(s) raised..."
              rows={4}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm resize-none"
              data-ocid="ruling.facts_textarea"
            />
          </div>
          <div>
            <label
              htmlFor="advanc-1-statement-of-applica"
              className="text-xs font-semibold text-gov-text block mb-1"
            >
              Statement of Applicant's Interpretation of Law
            </label>
            <textarea
              id="advanc-1-statement-of-applica"
              value={form.questionDetail}
              onChange={(e) =>
                setForm({ ...form, questionDetail: e.target.value })
              }
              placeholder="State the law and applicant's interpretation..."
              rows={3}
              className="w-full border border-gov-border rounded px-3 py-2 text-sm resize-none"
              data-ocid="ruling.interpretation_textarea"
            />
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold text-gov-navy mb-2">
            Supporting Documents
          </p>
          <div className="grid grid-cols-2 gap-2">
            {docList.map((doc, i) => (
              <div
                key={doc}
                className="flex items-center gap-2 p-2 border border-gov-border rounded"
              >
                <Checkbox
                  id={`adoc-${i}`}
                  checked={selectedDocs.includes(doc)}
                  onCheckedChange={() => toggleDoc(doc)}
                  data-ocid={`ruling.doc_checkbox.${i + 1}`}
                />
                <label
                  htmlFor={`adoc-${i}`}
                  className="text-xs text-gov-text cursor-pointer"
                >
                  {doc}
                </label>
              </div>
            ))}
          </div>
        </div>

        <Button
          onClick={handleSubmit}
          className="mt-4 bg-gov-teal text-white text-sm"
          data-ocid="ruling.submit_button"
        >
          Submit ARA-01 Application
        </Button>
      </SectionCard>

      <SectionCard title="My Advance Ruling Applications">
        <table className="gov-table">
          <thead>
            <tr>
              <th>ARN</th>
              <th>Question Type</th>
              <th>Filed Date</th>
              <th>Status</th>
              <th>Next Hearing</th>
            </tr>
          </thead>
          <tbody>
            {mockApplications.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-6 text-gov-muted"
                  data-ocid="ruling.empty_state"
                >
                  No applications filed
                </td>
              </tr>
            ) : (
              mockApplications.map((app, idx) => (
                <tr key={app.id} data-ocid={`ruling.item.${idx + 1}`}>
                  <td className="font-mono text-xs text-gov-accent">
                    {app.arn}
                  </td>
                  <td className="text-xs">{app.question}</td>
                  <td>{app.date}</td>
                  <td>
                    <StatusBadge status={app.status} />
                  </td>
                  <td>{app.nextHearing}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}
