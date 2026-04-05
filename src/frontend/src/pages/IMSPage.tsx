import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Clock, FileText, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";

type ActionType = "Accepted" | "Rejected" | "Pending";

interface IMSInvoice {
  id: string;
  invoiceNo: string;
  supplierGSTIN: string;
  supplierName: string;
  invoiceDate: string;
  taxableValue: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
  action: ActionType;
}

const mockInwardInvoices: IMSInvoice[] = [
  {
    id: "1",
    invoiceNo: "SHR/2024/001",
    supplierGSTIN: "07AABCU9603R1ZX",
    supplierName: "Sharma Traders",
    invoiceDate: "2024-04-15",
    taxableValue: 85000,
    cgst: 7650,
    sgst: 7650,
    igst: 0,
    totalTax: 15300,
    action: "Pending",
  },
  {
    id: "2",
    invoiceNo: "MEH/2024/089",
    supplierGSTIN: "27AAECM4712A1Z2",
    supplierName: "Mehta Enterprises",
    invoiceDate: "2024-05-20",
    taxableValue: 90000,
    cgst: 0,
    sgst: 0,
    igst: 16200,
    totalTax: 16200,
    action: "Accepted",
  },
  {
    id: "3",
    invoiceNo: "KHA/2024/012",
    supplierGSTIN: "29AAJFK7890C1Z8",
    supplierName: "Khan Traders",
    invoiceDate: "2024-06-01",
    taxableValue: 45000,
    cgst: 0,
    sgst: 0,
    igst: 2250,
    totalTax: 2250,
    action: "Pending",
  },
  {
    id: "4",
    invoiceNo: "RED/2024/034",
    supplierGSTIN: "36AADCR7512F1ZM",
    supplierName: "Reddy Industries",
    invoiceDate: "2024-06-15",
    taxableValue: 120000,
    cgst: 0,
    sgst: 0,
    igst: 21600,
    totalTax: 21600,
    action: "Accepted",
  },
  {
    id: "5",
    invoiceNo: "PAT/2024/067",
    supplierGSTIN: "24ACGPP1234B1ZA",
    supplierName: "Patel Group",
    invoiceDate: "2024-07-05",
    taxableValue: 65000,
    cgst: 3900,
    sgst: 3900,
    igst: 0,
    totalTax: 7800,
    action: "Rejected",
  },
  {
    id: "6",
    invoiceNo: "SHR/2024/089",
    supplierGSTIN: "07AABCU9603R1ZX",
    supplierName: "Sharma Traders",
    invoiceDate: "2024-07-20",
    taxableValue: 32000,
    cgst: 2880,
    sgst: 2880,
    igst: 0,
    totalTax: 5760,
    action: "Pending",
  },
  {
    id: "7",
    invoiceNo: "MEH/2024/112",
    supplierGSTIN: "27AAECM4712A1Z2",
    supplierName: "Mehta Enterprises",
    invoiceDate: "2024-08-01",
    taxableValue: 78000,
    cgst: 0,
    sgst: 0,
    igst: 14040,
    totalTax: 14040,
    action: "Accepted",
  },
  {
    id: "8",
    invoiceNo: "KHA/2024/056",
    supplierGSTIN: "29AAJFK7890C1Z8",
    supplierName: "Khan Traders",
    invoiceDate: "2024-08-15",
    taxableValue: 55000,
    cgst: 0,
    sgst: 0,
    igst: 2750,
    totalTax: 2750,
    action: "Pending",
  },
  {
    id: "9",
    invoiceNo: "RED/2024/078",
    supplierGSTIN: "36AADCR7512F1ZM",
    supplierName: "Reddy Industries",
    invoiceDate: "2024-09-01",
    taxableValue: 98000,
    cgst: 0,
    sgst: 0,
    igst: 11760,
    totalTax: 11760,
    action: "Pending",
  },
  {
    id: "10",
    invoiceNo: "PAT/2024/090",
    supplierGSTIN: "24ACGPP1234B1ZA",
    supplierName: "Patel Group",
    invoiceDate: "2024-09-10",
    taxableValue: 42000,
    cgst: 2520,
    sgst: 2520,
    igst: 0,
    totalTax: 5040,
    action: "Accepted",
  },
];

const mockCDNotes: IMSInvoice[] = [
  {
    id: "cn1",
    invoiceNo: "CN/2024/001",
    supplierGSTIN: "07AABCU9603R1ZX",
    supplierName: "Sharma Traders",
    invoiceDate: "2024-05-10",
    taxableValue: 5000,
    cgst: 450,
    sgst: 450,
    igst: 0,
    totalTax: 900,
    action: "Accepted",
  },
  {
    id: "dn1",
    invoiceNo: "DN/2024/003",
    supplierGSTIN: "27AAECM4712A1Z2",
    supplierName: "Mehta Enterprises",
    invoiceDate: "2024-06-20",
    taxableValue: 3000,
    cgst: 0,
    sgst: 0,
    igst: 540,
    totalTax: 540,
    action: "Pending",
  },
  {
    id: "cn2",
    invoiceNo: "CN/2024/005",
    supplierGSTIN: "29AAJFK7890C1Z8",
    supplierName: "Khan Traders",
    invoiceDate: "2024-07-15",
    taxableValue: 8000,
    cgst: 0,
    sgst: 0,
    igst: 400,
    totalTax: 400,
    action: "Rejected",
  },
];

const mockAmended: IMSInvoice[] = [
  {
    id: "am1",
    invoiceNo: "SHR/2024/001-A",
    supplierGSTIN: "07AABCU9603R1ZX",
    supplierName: "Sharma Traders",
    invoiceDate: "2024-04-20",
    taxableValue: 90000,
    cgst: 8100,
    sgst: 8100,
    igst: 0,
    totalTax: 16200,
    action: "Pending",
  },
  {
    id: "am2",
    invoiceNo: "MEH/2024/089-A",
    supplierGSTIN: "27AAECM4712A1Z2",
    supplierName: "Mehta Enterprises",
    invoiceDate: "2024-05-25",
    taxableValue: 95000,
    cgst: 0,
    sgst: 0,
    igst: 17100,
    totalTax: 17100,
    action: "Accepted",
  },
];

export default function IMSPage() {
  const [invoices, setInvoices] = useState(mockInwardInvoices);
  const [cdNotes, setCdNotes] = useState(mockCDNotes);
  const [amended, setAmended] = useState(mockAmended);
  const [filter, setFilter] = useState("All");
  const [supplierFilter, setSupplierFilter] = useState("");

  const updateAction = (
    id: string,
    action: ActionType,
    collection: IMSInvoice[],
    setCollection: (v: IMSInvoice[]) => void,
  ) => {
    setCollection(
      collection.map((inv) => (inv.id === id ? { ...inv, action } : inv)),
    );
    toast.success(`Invoice ${action.toLowerCase()} successfully`);
  };

  const getFiltered = (data: IMSInvoice[]) =>
    data.filter((inv) => {
      const matchFilter = filter === "All" || inv.action === filter;
      const matchSupplier =
        !supplierFilter ||
        inv.supplierGSTIN.includes(supplierFilter) ||
        inv.supplierName.toLowerCase().includes(supplierFilter.toLowerCase());
      return matchFilter && matchSupplier;
    });

  const getSummary = (data: IMSInvoice[]) => ({
    total: data.length,
    accepted: data.filter((i) => i.action === "Accepted").length,
    acceptedAmount: data
      .filter((i) => i.action === "Accepted")
      .reduce((s, i) => s + i.totalTax, 0),
    rejected: data.filter((i) => i.action === "Rejected").length,
    rejectedAmount: data
      .filter((i) => i.action === "Rejected")
      .reduce((s, i) => s + i.totalTax, 0),
    pending: data.filter((i) => i.action === "Pending").length,
  });

  const renderTable = (
    data: IMSInvoice[],
    setData: (v: IMSInvoice[]) => void,
  ) => {
    const filtered = getFiltered(data);
    const summary = getSummary(data);
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-4 gap-3">
          {[
            {
              label: "Total Invoices",
              value: summary.total,
              color: "text-gov-navy",
              bg: "bg-blue-50",
            },
            {
              label: "Accepted",
              value: `${summary.accepted} | ₹${summary.acceptedAmount.toLocaleString()}`,
              color: "text-green-700",
              bg: "bg-green-50",
            },
            {
              label: "Rejected",
              value: `${summary.rejected} | ₹${summary.rejectedAmount.toLocaleString()}`,
              color: "text-red-700",
              bg: "bg-red-50",
            },
            {
              label: "Pending",
              value: summary.pending,
              color: "text-yellow-700",
              bg: "bg-yellow-50",
            },
          ].map((s) => (
            <div
              key={s.label}
              className={`${s.bg} rounded border border-gov-border p-3`}
            >
              <div className="text-xs text-gov-muted">{s.label}</div>
              <div className={`text-sm font-bold ${s.color}`}>{s.value}</div>
            </div>
          ))}
        </div>
        <div className="flex gap-3 items-center">
          {["All", "Accepted", "Rejected", "Pending"].map((f) => (
            <button
              type="button"
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 text-xs rounded border transition-colors ${
                filter === f
                  ? "bg-gov-teal text-white border-gov-teal"
                  : "border-gov-border text-gov-muted hover:bg-gov-light"
              }`}
              data-ocid={`ims.${f.toLowerCase()}.tab`}
            >
              {f}
            </button>
          ))}
          <input
            value={supplierFilter}
            onChange={(e) => setSupplierFilter(e.target.value)}
            placeholder="Filter by Supplier GSTIN/Name"
            className="border border-gov-border rounded px-3 py-1 text-xs ml-auto"
            data-ocid="ims.supplier_search_input"
          />
        </div>
        <table className="gov-table">
          <thead>
            <tr>
              <th>Invoice No.</th>
              <th>Supplier GSTIN</th>
              <th>Supplier Name</th>
              <th>Date</th>
              <th>Taxable Value</th>
              <th>CGST</th>
              <th>SGST</th>
              <th>IGST</th>
              <th>Total Tax</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={10}
                  className="text-center py-6 text-gov-muted"
                  data-ocid="ims.empty_state"
                >
                  No invoices found
                </td>
              </tr>
            ) : (
              filtered.map((inv, idx) => (
                <tr key={inv.id} data-ocid={`ims.item.${idx + 1}`}>
                  <td className="font-mono text-xs text-gov-accent">
                    {inv.invoiceNo}
                  </td>
                  <td className="text-xs">{inv.supplierGSTIN}</td>
                  <td className="text-xs">{inv.supplierName}</td>
                  <td className="text-xs">{inv.invoiceDate}</td>
                  <td>₹{inv.taxableValue.toLocaleString()}</td>
                  <td className="text-xs">
                    {inv.cgst > 0 ? `₹${inv.cgst.toLocaleString()}` : "-"}
                  </td>
                  <td className="text-xs">
                    {inv.sgst > 0 ? `₹${inv.sgst.toLocaleString()}` : "-"}
                  </td>
                  <td className="text-xs">
                    {inv.igst > 0 ? `₹${inv.igst.toLocaleString()}` : "-"}
                  </td>
                  <td className="font-semibold">
                    ₹{inv.totalTax.toLocaleString()}
                  </td>
                  <td>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateAction(inv.id, "Accepted", data, setData)
                        }
                        className={`text-xs px-1.5 py-0.5 rounded border flex items-center gap-0.5 ${
                          inv.action === "Accepted"
                            ? "bg-green-600 text-white border-green-600"
                            : "border-green-600 text-green-600 hover:bg-green-50"
                        }`}
                        data-ocid={`ims.accept_button.${idx + 1}`}
                      >
                        <CheckCircle size={10} /> Accept
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateAction(inv.id, "Rejected", data, setData)
                        }
                        className={`text-xs px-1.5 py-0.5 rounded border flex items-center gap-0.5 ${
                          inv.action === "Rejected"
                            ? "bg-red-600 text-white border-red-600"
                            : "border-red-600 text-red-600 hover:bg-red-50"
                        }`}
                        data-ocid={`ims.reject_button.${idx + 1}`}
                      >
                        <XCircle size={10} /> Reject
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateAction(inv.id, "Pending", data, setData)
                        }
                        className={`text-xs px-1.5 py-0.5 rounded border flex items-center gap-0.5 ${
                          inv.action === "Pending"
                            ? "bg-yellow-500 text-white border-yellow-500"
                            : "border-yellow-500 text-yellow-600 hover:bg-yellow-50"
                        }`}
                        data-ocid={`ims.pending_button.${idx + 1}`}
                      >
                        <Clock size={10} /> Pending
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Invoice Management System (IMS)"
        subtitle="View, accept, reject, or keep pending inward invoices reflected in GSTR-2B"
        icon={<FileText size={20} />}
      />
      <div className="mb-3 bg-blue-50 border border-blue-200 rounded p-3 text-xs text-blue-700">
        <strong>IMS Note:</strong> Actions taken here will be reflected in your
        GSTR-2B and subsequent ITC claims. Accepted invoices will be
        auto-populated in GSTR-3B. Last updated: 14-Sep-2024
      </div>
      <Tabs defaultValue="inward">
        <TabsList className="mb-4 bg-gov-light border border-gov-border">
          <TabsTrigger
            value="inward"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="ims.inward_tab"
          >
            Inward Invoices ({mockInwardInvoices.length})
          </TabsTrigger>
          <TabsTrigger
            value="cdnotes"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="ims.cdnotes_tab"
          >
            Credit/Debit Notes ({mockCDNotes.length})
          </TabsTrigger>
          <TabsTrigger
            value="amended"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="ims.amended_tab"
          >
            Amended Invoices ({mockAmended.length})
          </TabsTrigger>
        </TabsList>
        <TabsContent value="inward">
          <SectionCard title="Inward Invoices">
            {renderTable(invoices, setInvoices)}
          </SectionCard>
        </TabsContent>
        <TabsContent value="cdnotes">
          <SectionCard title="Credit/Debit Notes">
            {renderTable(cdNotes, setCdNotes)}
          </SectionCard>
        </TabsContent>
        <TabsContent value="amended">
          <SectionCard title="Amended Invoices">
            {renderTable(amended, setAmended)}
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
