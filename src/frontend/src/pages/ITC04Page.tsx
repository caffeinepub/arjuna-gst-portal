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
import { AlertTriangle, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { useAuthStore } from "../stores/authStore";

type JobWorkRow = {
  id: string;
  challanNo: string;
  challanDate: string;
  jobWorkerGSTIN: string;
  description: string;
  qty: string;
  uqc: string;
  originalChallanNo: string;
  originalChallanDate: string;
};

const UQC_OPTIONS = ["NOS", "KGS", "MTR", "LTR", "PCS", "BOX", "SET", "BAG"];

const QUARTERS = [
  "Apr-Jun 2024",
  "Jul-Sep 2024",
  "Oct-Dec 2024",
  "Jan-Mar 2025",
];

function JobWorkTable({
  rows,
  tableId,
  onChange,
  onAdd,
  onRemove,
  showOriginalChallan,
}: {
  rows: JobWorkRow[];
  tableId: string;
  onChange: (id: string, field: keyof JobWorkRow, value: string) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  showOriginalChallan?: boolean;
}) {
  return (
    <>
      <div className="overflow-x-auto">
        <table className="gov-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Challan No. *</th>
              <th>Challan Date *</th>
              <th>GSTIN of Job Worker *</th>
              <th>Goods Description</th>
              <th>Qty</th>
              <th>UQC</th>
              {showOriginalChallan && (
                <>
                  <th>Original Challan No.</th>
                  <th>Original Challan Date</th>
                </>
              )}
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={row.id} data-ocid={`${tableId}.item.${idx + 1}`}>
                <td>{idx + 1}</td>
                <td>
                  <input
                    className="w-full text-xs border border-gov-border px-1.5 py-1"
                    value={row.challanNo}
                    onChange={(e) =>
                      onChange(row.id, "challanNo", e.target.value)
                    }
                    placeholder="CH/2024/001"
                  />
                </td>
                <td>
                  <input
                    type="date"
                    className="text-xs border border-gov-border px-1.5 py-1"
                    value={row.challanDate}
                    onChange={(e) =>
                      onChange(row.id, "challanDate", e.target.value)
                    }
                  />
                </td>
                <td>
                  <input
                    className="w-full text-xs border border-gov-border px-1.5 py-1 font-mono"
                    value={row.jobWorkerGSTIN}
                    onChange={(e) =>
                      onChange(
                        row.id,
                        "jobWorkerGSTIN",
                        e.target.value.toUpperCase(),
                      )
                    }
                    placeholder="27AABCU9603R1Z5"
                    maxLength={15}
                  />
                </td>
                <td>
                  <input
                    className="w-full text-xs border border-gov-border px-1.5 py-1"
                    value={row.description}
                    onChange={(e) =>
                      onChange(row.id, "description", e.target.value)
                    }
                    placeholder="Goods description"
                  />
                </td>
                <td>
                  <input
                    className="w-20 text-xs border border-gov-border px-1.5 py-1 text-right"
                    type="number"
                    value={row.qty}
                    onChange={(e) => onChange(row.id, "qty", e.target.value)}
                    placeholder="0"
                  />
                </td>
                <td>
                  <select
                    className="text-xs border border-gov-border px-1 py-1"
                    value={row.uqc}
                    onChange={(e) => onChange(row.id, "uqc", e.target.value)}
                  >
                    <option value="">Select</option>
                    {UQC_OPTIONS.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </td>
                {showOriginalChallan && (
                  <>
                    <td>
                      <input
                        className="w-full text-xs border border-gov-border px-1.5 py-1"
                        value={row.originalChallanNo}
                        onChange={(e) =>
                          onChange(row.id, "originalChallanNo", e.target.value)
                        }
                        placeholder="CH/2024/001"
                      />
                    </td>
                    <td>
                      <input
                        type="date"
                        className="text-xs border border-gov-border px-1.5 py-1"
                        value={row.originalChallanDate}
                        onChange={(e) =>
                          onChange(
                            row.id,
                            "originalChallanDate",
                            e.target.value,
                          )
                        }
                      />
                    </td>
                  </>
                )}
                <td>
                  <button
                    type="button"
                    onClick={() => onRemove(row.id)}
                    className="text-red-600 hover:text-red-800"
                    data-ocid={`${tableId}.delete_button.${idx + 1}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={showOriginalChallan ? 10 : 8}
                  className="text-center text-gov-muted py-4 text-xs"
                >
                  No rows. Click "Add Row" to add.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Button
        variant="outline"
        size="sm"
        className="mt-3 text-xs h-7 border-gov-border text-gov-accent"
        onClick={onAdd}
        data-ocid={`${tableId}.add_row.button`}
      >
        <Plus size={12} className="mr-1" /> Add Row
      </Button>
    </>
  );
}

const emptyRow = (): JobWorkRow => ({
  id: Date.now().toString() + Math.random().toString(36).slice(2),
  challanNo: "",
  challanDate: "",
  jobWorkerGSTIN: "",
  description: "",
  qty: "",
  uqc: "",
  originalChallanNo: "",
  originalChallanDate: "",
});

export default function ITC04Page() {
  const { user } = useAuthStore();
  const [quarter, setQuarter] = useState("Jul-Sep 2024");
  const [fy, setFy] = useState("2024-25");
  const [filed, setFiled] = useState(false);
  const [arn, setArn] = useState("");

  const [table4A, setTable4A] = useState<JobWorkRow[]>([]);
  const [table4B, setTable4B] = useState<JobWorkRow[]>([]);
  const [table4C, setTable4C] = useState<JobWorkRow[]>([]);
  const [table4D] = useState<JobWorkRow[]>([
    {
      id: "warn1",
      challanNo: "CH/2023/045",
      challanDate: "2023-07-10",
      jobWorkerGSTIN: "27AABCU9603R1Z5",
      description: "Auto Parts - Steel Castings",
      qty: "500",
      uqc: "KGS",
      originalChallanNo: "CH/2023/045",
      originalChallanDate: "2023-07-10",
    },
  ]);

  const makeUpdater =
    (setter: React.Dispatch<React.SetStateAction<JobWorkRow[]>>) =>
    (id: string, field: keyof JobWorkRow, value: string) =>
      setter((prev) =>
        prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
      );

  const makeAdder =
    (setter: React.Dispatch<React.SetStateAction<JobWorkRow[]>>) => () =>
      setter((prev) => [...prev, emptyRow()]);

  const makeRemover =
    (setter: React.Dispatch<React.SetStateAction<JobWorkRow[]>>) =>
    (id: string) =>
      setter((prev) => prev.filter((r) => r.id !== id));

  const handleFile = () => {
    const arnCode = `AA${Math.floor(Math.random() * 9000000000 + 1000000000)}`;
    setArn(arnCode);
    setFiled(true);
    toast.success(`ITC-04 filed successfully! ARN: ${arnCode}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="ITC-04 — Job Work Return"
        subtitle="Return for Principal Manufacturer for goods sent to/received from Job Workers"
      />

      {filed && (
        <div className="mb-4 bg-green-50 border border-green-300 rounded p-4">
          <p className="text-green-800 font-semibold text-sm">
            ✓ ITC-04 Filed Successfully
          </p>
          <p className="text-green-700 text-xs mt-1">
            ARN: <span className="font-mono font-bold">{arn}</span> | Quarter:{" "}
            {quarter} | FY: {fy}
          </p>
        </div>
      )}

      <SectionCard title="Filing Details">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <Label className="text-xs">GSTIN of Principal</Label>
            <Input
              className="mt-1 text-xs h-8 font-mono"
              value={user?.gstin || "07AABCU9603R1ZX"}
              readOnly
            />
          </div>
          <div>
            <Label className="text-xs">Financial Year</Label>
            <Select value={fy} onValueChange={setFy}>
              <SelectTrigger
                className="mt-1 text-xs h-8"
                data-ocid="itc04.fy.select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {["2023-24", "2024-25", "2025-26"].map((y) => (
                  <SelectItem key={y} value={y} className="text-xs">
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">Quarter</Label>
            <Select value={quarter} onValueChange={setQuarter}>
              <SelectTrigger
                className="mt-1 text-xs h-8"
                data-ocid="itc04.quarter.select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {QUARTERS.map((q) => (
                  <SelectItem key={q} value={q} className="text-xs">
                    {q}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">Status</Label>
            <div className="mt-1">
              <StatusBadge status={filed ? "Filed" : "Draft"} />
            </div>
          </div>
        </div>
        <div className="mt-2 text-xs text-blue-700 bg-blue-50 border border-blue-200 rounded px-3 py-2">
          ℹ ITC-04 is filed quarterly by principal manufacturers for goods sent
          to job workers. Due date: 25th of month after quarter end.
        </div>
      </SectionCard>

      <Tabs defaultValue="4a" className="mt-4">
        <TabsList className="bg-gov-light border border-gov-border rounded-none flex-wrap">
          <TabsTrigger value="4a" className="text-xs" data-ocid="itc04.4a.tab">
            Table 4A — Sent to Job Worker
          </TabsTrigger>
          <TabsTrigger value="4b" className="text-xs" data-ocid="itc04.4b.tab">
            Table 4B — Received Back
          </TabsTrigger>
          <TabsTrigger value="4c" className="text-xs" data-ocid="itc04.4c.tab">
            Table 4C — Sent to Another Job Worker
          </TabsTrigger>
          <TabsTrigger value="4d" className="text-xs" data-ocid="itc04.4d.tab">
            Table 4D — Not Received Back (Warning)
          </TabsTrigger>
        </TabsList>

        <TabsContent value="4a">
          <SectionCard title="Table 4A — Details of Inputs / Capital Goods sent to Job Worker">
            <JobWorkTable
              rows={table4A}
              tableId="itc04.4a"
              onChange={makeUpdater(setTable4A)}
              onAdd={makeAdder(setTable4A)}
              onRemove={makeRemover(setTable4A)}
            />
          </SectionCard>
        </TabsContent>

        <TabsContent value="4b">
          <SectionCard title="Table 4B — Details of Inputs / Capital Goods received back from Job Worker">
            <JobWorkTable
              rows={table4B}
              tableId="itc04.4b"
              onChange={makeUpdater(setTable4B)}
              onAdd={makeAdder(setTable4B)}
              onRemove={makeRemover(setTable4B)}
              showOriginalChallan
            />
          </SectionCard>
        </TabsContent>

        <TabsContent value="4c">
          <SectionCard title="Table 4C — Details of Inputs sent directly to another Job Worker">
            <JobWorkTable
              rows={table4C}
              tableId="itc04.4c"
              onChange={makeUpdater(setTable4C)}
              onAdd={makeAdder(setTable4C)}
              onRemove={makeRemover(setTable4C)}
              showOriginalChallan
            />
          </SectionCard>
        </TabsContent>

        <TabsContent value="4d">
          <SectionCard title="Table 4D — Goods not received back within prescribed period">
            <div className="mb-3 flex items-start gap-2 bg-amber-50 border border-amber-300 rounded p-3 text-xs text-amber-800">
              <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
              <p>
                <strong>Warning:</strong> The following goods were sent to job
                workers and have NOT been received back within the prescribed
                period of 1 year (inputs) or 3 years (capital goods). These are
                auto-populated based on your challan records.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Challan No.</th>
                    <th>Challan Date</th>
                    <th>GSTIN of Job Worker</th>
                    <th>Description</th>
                    <th>Qty</th>
                    <th>UQC</th>
                    <th>Days Pending</th>
                  </tr>
                </thead>
                <tbody>
                  {table4D.map((row, idx) => (
                    <tr
                      key={row.id}
                      className="bg-red-50"
                      data-ocid={`itc04.4d.item.${idx + 1}`}
                    >
                      <td>{idx + 1}</td>
                      <td className="font-mono">{row.challanNo}</td>
                      <td>{row.challanDate}</td>
                      <td className="font-mono">{row.jobWorkerGSTIN}</td>
                      <td>{row.description}</td>
                      <td className="text-right">{row.qty}</td>
                      <td>{row.uqc}</td>
                      <td className="text-red-700 font-semibold">398 days</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </TabsContent>
      </Tabs>

      <div className="flex gap-3 mt-4">
        <Button
          variant="outline"
          className="text-xs h-8 border-gov-border"
          onClick={() => toast.success("ITC-04 draft saved")}
          data-ocid="itc04.save_draft.button"
          disabled={filed}
        >
          Save Draft
        </Button>
        <Button
          onClick={handleFile}
          className="text-xs h-8 bg-gov-accent hover:bg-gov-blue text-white"
          data-ocid="itc04.file.button"
          disabled={filed}
        >
          File ITC-04
        </Button>
      </div>
    </div>
  );
}
