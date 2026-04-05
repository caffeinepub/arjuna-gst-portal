import { Button } from "@/components/ui/button";
import { Download, Upload } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";

const uploadHistory = [
  {
    id: "1",
    filename: "GSTR1_Apr2024.json",
    uploadDate: "2024-05-08",
    records: 48,
    success: 47,
    errors: 1,
    status: "Partial",
  },
  {
    id: "2",
    filename: "GSTR1_May2024.xlsx",
    uploadDate: "2024-06-07",
    records: 65,
    success: 65,
    errors: 0,
    status: "Success",
  },
  {
    id: "3",
    filename: "GSTR1_Jun2024.json",
    uploadDate: "2024-07-09",
    records: 52,
    success: 50,
    errors: 2,
    status: "Partial",
  },
  {
    id: "4",
    filename: "GSTR1_Jul2024.xlsx",
    uploadDate: "2024-08-10",
    records: 0,
    success: 0,
    errors: 0,
    status: "Error",
  },
];

export default function BulkUploadPage() {
  const [dragOver, setDragOver] = useState(false);
  const [uploadType, setUploadType] = useState("GSTR1-JSON");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [validationResult, setValidationResult] = useState<{
    total: number;
    success: number;
    errors: number;
    errorDetails: Array<{ row: number; field: string; message: string }>;
  } | null>(null);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setValidationResult(null);
  };

  const handleUpload = () => {
    if (!file) {
      toast.error("Please select a file to upload");
      return;
    }
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      const result = {
        total: 42,
        success: 40,
        errors: 2,
        errorDetails: [
          { row: 15, field: "GSTIN", message: "Invalid GSTIN format" },
          {
            row: 28,
            field: "HSN Code",
            message: "HSN code not found in database",
          },
        ],
      };
      setValidationResult(result);
      toast.success(
        `Upload complete: ${result.success}/${result.total} records processed successfully`,
      );
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="Bulk Invoice Upload"
        subtitle="Upload GSTR-1 invoices in bulk using JSON or Excel format"
        icon={<Upload size={20} />}
      />

      <SectionCard title="Upload Options" className="mb-4">
        <div className="grid grid-cols-3 gap-4 mb-4">
          {[
            {
              type: "GSTR1-JSON",
              label: "GSTR-1 JSON Upload",
              desc: "Upload invoices in GST offline utility JSON format",
            },
            {
              type: "GSTR1-Excel",
              label: "GSTR-1 Excel Upload",
              desc: "Upload invoices using provided Excel template",
            },
            {
              type: "GSTR1-CSV",
              label: "GSTR-1 CSV Upload",
              desc: "Upload invoices in comma-separated format",
            },
          ].map((opt) => (
            <button
              type="button"
              key={opt.type}
              onClick={() => setUploadType(opt.type)}
              className={`p-3 border-2 rounded text-left transition-all ${
                uploadType === opt.type
                  ? "border-gov-teal bg-gov-teal/5"
                  : "border-gov-border hover:border-gov-accent"
              }`}
              data-ocid={`bulk.${opt.type.toLowerCase().replace("-", "_")}_button`}
            >
              <div className="text-sm font-semibold text-gov-navy">
                {opt.label}
              </div>
              <div className="text-xs text-gov-muted mt-1">{opt.desc}</div>
            </button>
          ))}
        </div>

        <div className="flex gap-3 mb-4">
          <Button
            variant="outline"
            className="text-xs"
            onClick={() => toast.success("Downloading JSON template...")}
            data-ocid="bulk.json_template_button"
          >
            <Download size={12} className="mr-1" /> Download JSON Template
          </Button>
          <Button
            variant="outline"
            className="text-xs"
            onClick={() => toast.success("Downloading Excel template...")}
            data-ocid="bulk.excel_template_button"
          >
            <Download size={12} className="mr-1" /> Download Excel Template
          </Button>
          <Button
            variant="outline"
            className="text-xs"
            onClick={() => toast.success("Downloading instructions...")}
            data-ocid="bulk.instructions_button"
          >
            <Download size={12} className="mr-1" /> Upload Instructions
          </Button>
        </div>

        {/* Drag & Drop Zone */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer ${
            dragOver
              ? "border-gov-teal bg-gov-teal/5"
              : "border-gov-border hover:border-gov-accent hover:bg-gov-light"
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            const droppedFile = e.dataTransfer.files[0];
            if (droppedFile) handleFileSelect(droppedFile);
          }}
          onClick={() => document.getElementById("fileInput")?.click()}
          onKeyDown={(e) =>
            e.key === "Enter" && document.getElementById("fileInput")?.click()
          }
          aria-label="File upload area - click or drag to upload"
          data-ocid="bulk.dropzone"
        >
          <Upload size={32} className="mx-auto text-gov-muted mb-3" />
          {file ? (
            <>
              <p className="text-sm font-semibold text-gov-navy">{file.name}</p>
              <p className="text-xs text-gov-muted">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-gov-navy">
                Drag & drop your file here
              </p>
              <p className="text-xs text-gov-muted mt-1">or click to browse</p>
              <p className="text-xs text-gov-muted mt-2">
                Accepted formats:{" "}
                {uploadType.includes("JSON")
                  ? ".json"
                  : uploadType.includes("Excel")
                    ? ".xlsx, .xls"
                    : ".csv"}{" "}
                | Max size: 5MB
              </p>
            </>
          )}
        </div>
        <input
          id="fileInput"
          type="file"
          className="hidden"
          accept={
            uploadType.includes("JSON")
              ? ".json"
              : uploadType.includes("Excel")
                ? ".xlsx,.xls"
                : ".csv"
          }
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFileSelect(f);
          }}
          data-ocid="bulk.upload_button"
        />

        <div className="flex gap-3 mt-3">
          <Button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="bg-gov-accent text-white text-sm"
            data-ocid="bulk.submit_button"
          >
            {uploading ? (
              <span className="flex items-center gap-1">
                <span className="animate-spin">↻</span> Processing...
              </span>
            ) : (
              <>
                <Upload size={14} className="mr-1" /> Upload & Validate
              </>
            )}
          </Button>
          {file && (
            <Button
              onClick={() => {
                setFile(null);
                setValidationResult(null);
              }}
              variant="outline"
              className="text-sm"
              data-ocid="bulk.clear_button"
            >
              Clear
            </Button>
          )}
        </div>

        {/* Validation Summary */}
        {validationResult && (
          <div className="mt-4">
            <div className="grid grid-cols-3 gap-3 mb-3">
              <div className="bg-blue-50 border border-blue-200 rounded p-3 text-center">
                <div className="text-lg font-bold text-blue-700">
                  {validationResult.total}
                </div>
                <div className="text-xs text-gov-muted">Total Records</div>
              </div>
              <div
                className="bg-green-50 border border-green-200 rounded p-3 text-center"
                data-ocid="bulk.success_state"
              >
                <div className="text-lg font-bold text-green-700">
                  {validationResult.success}
                </div>
                <div className="text-xs text-gov-muted">Successful</div>
              </div>
              <div
                className="bg-red-50 border border-red-200 rounded p-3 text-center"
                data-ocid="bulk.error_state"
              >
                <div className="text-lg font-bold text-red-700">
                  {validationResult.errors}
                </div>
                <div className="text-xs text-gov-muted">Errors</div>
              </div>
            </div>
            {validationResult.errors > 0 && (
              <div>
                <p className="text-xs font-semibold text-red-700 mb-2">
                  Error Details:
                </p>
                <table className="gov-table">
                  <thead>
                    <tr>
                      <th>Row #</th>
                      <th>Field</th>
                      <th>Error Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {validationResult.errorDetails.map((e) => (
                      <tr key={`err-${e.row}-${e.field}`}>
                        <td>{e.row}</td>
                        <td>{e.field}</td>
                        <td className="text-red-600">{e.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <Button
                  variant="outline"
                  className="text-xs mt-2"
                  data-ocid="bulk.download_error_button"
                >
                  <Download size={12} className="mr-1" /> Download Error Report
                </Button>
              </div>
            )}
          </div>
        )}
      </SectionCard>

      <SectionCard title="Upload History">
        <table className="gov-table">
          <thead>
            <tr>
              <th>File Name</th>
              <th>Upload Date</th>
              <th>Total Records</th>
              <th>Successful</th>
              <th>Errors</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {uploadHistory.map((h, idx) => (
              <tr key={h.id} data-ocid={`bulk.item.${idx + 1}`}>
                <td className="text-xs font-medium text-gov-accent">
                  {h.filename}
                </td>
                <td>{h.uploadDate}</td>
                <td>{h.records}</td>
                <td className="text-green-600 font-medium">{h.success}</td>
                <td className="text-red-600 font-medium">{h.errors}</td>
                <td>
                  <StatusBadge status={h.status} />
                </td>
                <td>
                  {h.errors > 0 && (
                    <button
                      type="button"
                      className="text-xs text-gov-accent hover:underline"
                      data-ocid={`bulk.error_report_button.${idx + 1}`}
                    >
                      Download Error Report
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}
