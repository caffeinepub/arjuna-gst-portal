import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  FileUp,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { mockDocuments } from "../data/mockData";

export default function Documents() {
  const [documents, setDocuments] = useState(mockDocuments);
  const [dragOver, setDragOver] = useState(false);

  const handleMockUpload = () => {
    const mockDoc = {
      id: Date.now().toString(),
      name: "Uploaded Document.pdf",
      type: "Other",
      uploadedDate: new Date().toISOString().split("T")[0],
      status: "Pending Verification",
      size: "450 KB",
    };
    setDocuments([...documents, mockDoc]);
    toast.success("Document uploaded successfully (mock)");
  };

  const handleDelete = (id: string) => {
    setDocuments(documents.filter((d) => d.id !== id));
    toast.success("Document removed");
  };

  const kycStatus = documents.filter(
    (d) => d.type === "KYC" && d.status === "Verified",
  ).length;
  const totalKyc = documents.filter((d) => d.type === "KYC").length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Document Management"
        subtitle="Manage KYC documents, financial records, and filings"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Upload Area */}
          <SectionCard title="Upload Document">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                handleMockUpload();
              }}
              className={`border-2 border-dashed rounded-sm p-8 text-center transition-colors ${
                dragOver
                  ? "border-gov-accent bg-blue-50"
                  : "border-gov-border hover:border-gov-teal"
              }`}
              data-ocid="documents.dropzone"
            >
              <FileUp size={32} className="mx-auto text-gov-muted mb-3" />
              <p className="text-sm text-gov-text font-medium">
                Drag & drop files here
              </p>
              <p className="text-xs text-gov-muted mt-1">
                PDF, JPG, PNG, DOC (max 5MB)
              </p>
              <Button
                onClick={handleMockUpload}
                className="mt-3 bg-gov-accent text-white text-sm"
                data-ocid="documents.upload_button"
              >
                Browse Files
              </Button>
            </div>
          </SectionCard>

          {/* Document List */}
          <SectionCard title={`Documents (${documents.length})`}>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Document Name</th>
                  <th>Type</th>
                  <th>Uploaded</th>
                  <th>Size</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc, idx) => (
                  <tr key={doc.id} data-ocid={`documents.item.${idx + 1}`}>
                    <td className="font-medium text-xs">{doc.name}</td>
                    <td>
                      <span className="text-xs bg-blue-50 text-blue-700 px-1.5 rounded">
                        {doc.type}
                      </span>
                    </td>
                    <td>{doc.uploadedDate}</td>
                    <td className="text-xs text-gov-muted">{doc.size}</td>
                    <td>
                      <StatusBadge status={doc.status} />
                    </td>
                    <td>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          className="text-gov-accent p-1 hover:text-gov-navy"
                          data-ocid={`documents.view_button.${idx + 1}`}
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(doc.id)}
                          className="text-red-500 p-1 hover:text-red-700"
                          data-ocid={`documents.delete_button.${idx + 1}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </div>

        <div className="space-y-4">
          {/* KYC Status */}
          <SectionCard title="KYC Verification Status">
            <div className="text-center py-4">
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3 ${
                  kycStatus === totalKyc ? "bg-green-100" : "bg-yellow-100"
                }`}
              >
                {kycStatus === totalKyc ? (
                  <CheckCircle size={36} className="text-green-600" />
                ) : (
                  <Clock size={36} className="text-yellow-600" />
                )}
              </div>
              <p
                className={`font-bold text-lg ${kycStatus === totalKyc ? "text-green-600" : "text-yellow-600"}`}
              >
                {kycStatus === totalKyc ? "KYC Complete" : "KYC Pending"}
              </p>
              <p className="text-xs text-gov-muted mt-1">
                {kycStatus}/{totalKyc} documents verified
              </p>
            </div>
          </SectionCard>

          <SectionCard title="Required Documents">
            <ul className="text-xs space-y-2">
              {[
                { doc: "PAN Card", required: true },
                { doc: "Aadhaar Card", required: true },
                { doc: "Address Proof", required: true },
                { doc: "Bank Statement", required: true },
                { doc: "Constitution Document", required: false },
              ].map((d) => (
                <li key={d.doc} className="flex items-center gap-2">
                  {d.required ? (
                    <AlertCircle size={12} className="text-orange-500" />
                  ) : (
                    <CheckCircle size={12} className="text-green-500" />
                  )}
                  <span
                    className={
                      d.required
                        ? "font-medium text-gov-text"
                        : "text-gov-muted"
                    }
                  >
                    {d.doc}
                  </span>
                  {d.required && (
                    <span className="text-xs text-orange-600 ml-auto">
                      Required
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
