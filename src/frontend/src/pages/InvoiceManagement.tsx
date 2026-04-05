import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Eye, FileDown, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { type LocalInvoice, useInvoiceStore } from "../stores/invoiceStore";

export default function InvoiceManagement() {
  const { invoices, deleteInvoice } = useInvoiceStore();
  const [filterType, setFilterType] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedInvoice, setSelectedInvoice] = useState<LocalInvoice | null>(
    null,
  );

  const filtered = invoices.filter((inv) => {
    const matchType = filterType === "All" || inv.invoiceType === filterType;
    const matchStatus = filterStatus === "All" || inv.status === filterStatus;
    const matchSearch =
      !search ||
      inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
      inv.supplierGSTIN.includes(search) ||
      inv.receiverGSTIN.includes(search);
    return matchType && matchStatus && matchSearch;
  });

  const handleDelete = (id: string) => {
    deleteInvoice(id);
    toast.success("Invoice deleted");
    if (selectedInvoice?.id === id) setSelectedInvoice(null);
  };

  const handleExportPDF = (inv: LocalInvoice) => {
    toast.success(`Invoice ${inv.invoiceNumber} - PDF export (mock)`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Invoice Management"
        subtitle="Create and manage your B2B and B2C invoices"
        action={
          <Link to="/invoices/new">
            <Button
              className="bg-gov-accent hover:bg-gov-blue text-white text-sm"
              data-ocid="invoices.create_button"
            >
              <Plus size={16} className="mr-1" /> Create Invoice
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Filters */}
          <div className="flex gap-3 flex-wrap items-center">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by invoice no. / GSTIN"
              className="border border-gov-border rounded px-3 py-2 text-sm flex-1 min-w-48"
              data-ocid="invoices.search_input"
            />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="invoices.type_select"
            >
              <option>All</option>
              <option>B2B</option>
              <option>B2C</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="invoices.status_select"
            >
              <option>All</option>
              <option>Draft</option>
              <option>Submitted</option>
              <option>Filed</option>
            </select>
          </div>

          {/* Invoice Table */}
          <SectionCard title={`Invoices (${filtered.length})`}>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Invoice No.</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Supplier</th>
                  <th>Taxable Amt</th>
                  <th>Tax</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="text-center py-6 text-gov-muted"
                      data-ocid="invoices.empty_state"
                    >
                      No invoices found
                    </td>
                  </tr>
                ) : (
                  filtered.map((inv, idx) => (
                    <tr key={inv.id} data-ocid={`invoices.item.${idx + 1}`}>
                      <td>
                        <button
                          type="button"
                          className="text-gov-accent font-medium cursor-pointer hover:underline text-left"
                          onClick={() => setSelectedInvoice(inv)}
                        >
                          {inv.invoiceNumber}
                        </button>
                      </td>
                      <td>{inv.date}</td>
                      <td>
                        <span
                          className={`text-xs px-1.5 py-0.5 rounded font-medium ${inv.invoiceType === "B2B" ? "bg-blue-100 text-blue-800" : "bg-purple-100 text-purple-800"}`}
                        >
                          {inv.invoiceType}
                        </span>
                      </td>
                      <td className="text-xs">
                        {inv.supplierName?.slice(0, 20)}
                      </td>
                      <td>₹{inv.taxableAmount?.toLocaleString()}</td>
                      <td>₹{inv.totalTax?.toLocaleString()}</td>
                      <td className="font-medium">
                        ₹{inv.grandTotal?.toLocaleString()}
                      </td>
                      <td>
                        <StatusBadge status={inv.status} />
                      </td>
                      <td>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => setSelectedInvoice(inv)}
                            className="text-gov-accent hover:text-gov-navy p-1"
                            data-ocid={`invoices.view_button.${idx + 1}`}
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleExportPDF(inv)}
                            className="text-green-600 hover:text-green-800 p-1"
                            data-ocid={`invoices.download_button.${idx + 1}`}
                          >
                            <FileDown size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(inv.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                            data-ocid={`invoices.delete_button.${idx + 1}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </SectionCard>
        </div>

        <div>
          {selectedInvoice ? (
            <SectionCard
              title={`Invoice: ${selectedInvoice.invoiceNumber}`}
              headerAction={
                <button
                  type="button"
                  onClick={() => setSelectedInvoice(null)}
                  className="text-xs text-gov-muted hover:text-gov-text"
                >
                  ✕ Close
                </button>
              }
            >
              <div className="space-y-2 text-xs">
                {[
                  { l: "Type", v: selectedInvoice.invoiceType },
                  { l: "Date", v: selectedInvoice.date },
                  { l: "Status", v: selectedInvoice.status },
                  { l: "Supplier", v: selectedInvoice.supplierGSTIN },
                  { l: "Receiver", v: selectedInvoice.receiverGSTIN },
                  {
                    l: "Taxable",
                    v: `₹${selectedInvoice.taxableAmount?.toLocaleString()}`,
                  },
                  {
                    l: "CGST",
                    v: `₹${selectedInvoice.cgst?.toLocaleString()}`,
                  },
                  {
                    l: "SGST",
                    v: `₹${selectedInvoice.sgst?.toLocaleString()}`,
                  },
                  {
                    l: "IGST",
                    v: `₹${selectedInvoice.igst?.toLocaleString()}`,
                  },
                  {
                    l: "Total Tax",
                    v: `₹${selectedInvoice.totalTax?.toLocaleString()}`,
                  },
                  {
                    l: "Grand Total",
                    v: `₹${selectedInvoice.grandTotal?.toLocaleString()}`,
                  },
                ].map((row) => (
                  <div key={row.l} className="flex gap-2">
                    <span className="text-gov-muted w-20">{row.l}:</span>
                    <span className="font-medium text-gov-text">{row.v}</span>
                  </div>
                ))}
                <Button
                  onClick={() => handleExportPDF(selectedInvoice)}
                  className="w-full mt-2 bg-green-600 text-white text-xs"
                  data-ocid="invoices.export_button"
                >
                  <FileDown size={12} className="mr-1" /> Export PDF
                </Button>
              </div>
            </SectionCard>
          ) : (
            <SectionCard title="Summary">
              <div className="space-y-3">
                {[
                  { l: "Total Invoices", v: invoices.length },
                  {
                    l: "B2B Invoices",
                    v: invoices.filter((i) => i.invoiceType === "B2B").length,
                  },
                  {
                    l: "B2C Invoices",
                    v: invoices.filter((i) => i.invoiceType === "B2C").length,
                  },
                  {
                    l: "Filed",
                    v: invoices.filter((i) => i.status === "Filed").length,
                  },
                  {
                    l: "Draft",
                    v: invoices.filter((i) => i.status === "Draft").length,
                  },
                ].map((row) => (
                  <div
                    key={row.l}
                    className="flex justify-between py-1 border-b border-gov-border last:border-0"
                  >
                    <span className="text-xs text-gov-muted">{row.l}</span>
                    <span className="text-xs font-bold text-gov-navy">
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
            </SectionCard>
          )}
        </div>
      </div>
    </div>
  );
}
