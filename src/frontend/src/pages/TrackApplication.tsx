import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";

const mockApplications = [
  {
    arn: "AA070420240001234",
    type: "GST Registration",
    submittedDate: "2024-04-01",
    status: "Approved",
    lastUpdate: "2024-04-15",
    stages: [
      { stage: "Application Submitted", date: "2024-04-01", done: true },
      { stage: "Acknowledged", date: "2024-04-02", done: true },
      { stage: "Processing", date: "2024-04-05", done: true },
      { stage: "Approved", date: "2024-04-15", done: true },
    ],
  },
  {
    arn: "AA270824000056789",
    type: "Refund Application (RFD-01)",
    submittedDate: "2024-08-10",
    status: "Pending",
    lastUpdate: "2024-08-20",
    stages: [
      { stage: "Application Submitted", date: "2024-08-10", done: true },
      { stage: "Acknowledged", date: "2024-08-11", done: true },
      { stage: "Processing", date: "2024-08-15", done: true },
      {
        stage: "Pending for Clarification",
        date: "2024-08-20",
        done: true,
        isCurrent: true,
      },
      { stage: "Approved", date: "", done: false },
    ],
  },
  {
    arn: "AA070924000098765",
    type: "Amendment of Registration (REG-14)",
    submittedDate: "2024-09-01",
    status: "Submitted",
    lastUpdate: "2024-09-02",
    stages: [
      { stage: "Application Submitted", date: "2024-09-01", done: true },
      { stage: "Acknowledged", date: "2024-09-02", done: true },
      { stage: "Processing", date: "", done: false },
      { stage: "Approved", date: "", done: false },
    ],
  },
];

export default function TrackApplication() {
  const [arnInput, setArnInput] = useState("");
  const [result, setResult] = useState<(typeof mockApplications)[0] | null>(
    null,
  );
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (!arnInput.trim()) {
      toast.error("Please enter an ARN to track");
      return;
    }
    setSearched(true);
    const found = mockApplications.find(
      (a) => a.arn.toLowerCase() === arnInput.toLowerCase(),
    );
    setResult(found || null);
    if (!found) toast.error("No application found for the given ARN");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="Track Application Status"
        subtitle="Track the status of your GST Registration, Refund, and Amendment applications by ARN"
        icon={<Search size={20} />}
      />

      <SectionCard title="Search by ARN">
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <label
              className="text-xs font-semibold text-gov-text block mb-1"
              htmlFor="tracka-1-application-referenc"
            >
              Application Reference Number (ARN){" "}
              <span className="text-red-500">*</span>
            </label>
            <input
              id="tracka-1-application-referenc"
              value={arnInput}
              onChange={(e) => setArnInput(e.target.value)}
              placeholder="Enter ARN (e.g., AA070420240001234)"
              className="w-full border border-gov-border rounded px-3 py-2 text-sm"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              data-ocid="track.arn_input"
            />
          </div>
          <Button
            onClick={handleSearch}
            className="bg-gov-accent text-white text-sm"
            data-ocid="track.search_button"
          >
            <Search size={14} className="mr-1" /> Search
          </Button>
        </div>
        <p className="text-xs text-gov-muted mt-2">
          Try: AA070420240001234 / AA270824000056789 / AA070924000098765
        </p>
      </SectionCard>

      {result && (
        <div className="mt-4 space-y-4">
          <SectionCard title="Application Details">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              {[
                { label: "ARN", value: result.arn },
                { label: "Type", value: result.type },
                { label: "Submitted Date", value: result.submittedDate },
                { label: "Last Update", value: result.lastUpdate },
              ].map((d) => (
                <div key={d.label}>
                  <span className="text-gov-muted block">{d.label}</span>
                  <span className="font-semibold text-gov-navy font-mono">
                    {d.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <span className="text-xs text-gov-muted">Current Status: </span>
              <StatusBadge status={result.status} />
            </div>
          </SectionCard>

          <SectionCard title="Application Timeline">
            <div className="relative">
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gov-border" />
              <div className="space-y-4">
                {result.stages.map((s, i) => (
                  <div
                    key={s.stage}
                    className="flex items-start gap-4 relative"
                    data-ocid={`track.stage.${i + 1}`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 ${
                        s.done
                          ? (s as any).isCurrent
                            ? "bg-yellow-100 border-yellow-500 text-yellow-700"
                            : "bg-green-100 border-green-500 text-green-700"
                          : "bg-white border-gov-border text-gov-muted"
                      }`}
                    >
                      {s.done ? (
                        (s as any).isCurrent ? (
                          <span className="text-xs font-bold">!</span>
                        ) : (
                          <span className="text-sm">✓</span>
                        )
                      ) : (
                        <span className="text-xs font-bold">{i + 1}</span>
                      )}
                    </div>
                    <div className="flex-1 pt-1.5">
                      <div
                        className={`text-sm font-semibold ${
                          s.done
                            ? (s as any).isCurrent
                              ? "text-yellow-700"
                              : "text-green-700"
                            : "text-gov-muted"
                        }`}
                      >
                        {s.stage}
                      </div>
                      {s.date && (
                        <div className="text-xs text-gov-muted mt-0.5">
                          {s.date}
                        </div>
                      )}
                      {(s as any).isCurrent && (
                        <div className="mt-1 text-xs bg-yellow-50 border border-yellow-200 rounded px-2 py-1 text-yellow-700">
                          Action required from taxpayer / officer
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </div>
      )}

      {searched && !result && (
        <div
          className="mt-4 bg-white border border-gov-border rounded-sm p-8 text-center"
          data-ocid="track.empty_state"
        >
          <p className="text-gov-muted text-sm">
            No application found for ARN: <strong>{arnInput}</strong>
          </p>
        </div>
      )}

      <SectionCard title="Recent Applications" className="mt-4">
        <table className="gov-table">
          <thead>
            <tr>
              <th>ARN</th>
              <th>Application Type</th>
              <th>Submitted Date</th>
              <th>Status</th>
              <th>Last Update</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {mockApplications.map((app, idx) => (
              <tr key={app.arn} data-ocid={`track.item.${idx + 1}`}>
                <td className="font-mono text-xs text-gov-accent">{app.arn}</td>
                <td>{app.type}</td>
                <td>{app.submittedDate}</td>
                <td>
                  <StatusBadge status={app.status} />
                </td>
                <td>{app.lastUpdate}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => {
                      setArnInput(app.arn);
                      setResult(app);
                      setSearched(true);
                    }}
                    className="text-xs text-gov-accent hover:underline"
                    data-ocid={`track.view_button.${idx + 1}`}
                  >
                    Track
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
