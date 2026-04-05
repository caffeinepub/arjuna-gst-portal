import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

const mockInvoices = [
  {
    id: 1,
    invoiceNo: "INV-2024-001",
    date: "2024-01-15",
    gstin: "27AAPFU0939F1ZV",
    buyer: "ABC Pvt Ltd",
    amount: 118000,
    irn: "a5c12...f9e1",
    status: "Active",
    ack: "ACK20240001",
  },
  {
    id: 2,
    invoiceNo: "INV-2024-002",
    date: "2024-01-18",
    gstin: "07AADCM6781E1ZW",
    buyer: "XYZ Corp",
    amount: 59000,
    irn: "b7d34...a2c3",
    status: "Active",
    ack: "ACK20240002",
  },
  {
    id: 3,
    invoiceNo: "INV-2024-003",
    date: "2024-01-20",
    gstin: "06BZAHM6385P6Z2",
    buyer: "PQR Industries",
    amount: 236000,
    irn: "c9e56...b4d5",
    status: "Cancelled",
    ack: "ACK20240003",
  },
];

export default function EInvoicePage() {
  const [activeTab, setActiveTab] = useState<"list" | "generate">("list");
  const [form, setForm] = useState({
    invoiceNo: "",
    invoiceDate: "",
    buyerGstin: "",
    buyerName: "",
    buyerAddr: "",
    supplyType: "B2B",
    taxableValue: "",
    igst: "",
    cgst: "",
    sgst: "",
    total: "",
    itemDesc: "",
    hsnCode: "",
    qty: "",
    unit: "NOS",
  });
  const [generated, setGenerated] = useState<{
    irn: string;
    ackNo: string;
    qr: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.invoiceNo || !form.buyerGstin || !form.taxableValue) {
      toast.error("Please fill all mandatory fields");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setGenerated({
        irn: `${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 10)}`.toUpperCase(),
        ackNo: `ACK${Date.now()}`,
        qr: "https://einvoice1.gst.gov.in/qr",
      });
      toast.success("e-Invoice generated successfully! IRN created.");
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="e-Invoice System"
          subtitle="Generate, manage and cancel e-Invoices with IRN"
        />

        {/* Tabs */}
        <div className="flex border-b border-gray-300 mb-6 bg-white">
          {(["list", "generate"] as const).map((tab) => (
            <button
              type="button"
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setGenerated(null);
              }}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-gov-navy text-gov-navy bg-blue-50"
                  : "border-transparent text-gray-600 hover:text-gov-navy"
              }`}
            >
              {tab === "list" ? "e-Invoice List" : "Generate New e-Invoice"}
            </button>
          ))}
        </div>

        {activeTab === "list" && (
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold flex justify-between items-center">
              <span>e-Invoice Register</span>
              <button
                type="button"
                onClick={() => setActiveTab("generate")}
                className="bg-gov-gold text-gov-navy text-xs px-3 py-1 rounded font-bold hover:opacity-90"
              >
                + Generate New
              </button>
            </div>
            <div className="p-4">
              {/* Filters */}
              <div className="grid grid-cols-4 gap-3 mb-4">
                <div>
                  <label
                    htmlFor="einv-from-date"
                    className="text-xs text-gray-600"
                  >
                    From Date
                  </label>
                  <input
                    id="einv-from-date"
                    type="date"
                    className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="einv-to-date"
                    className="text-xs text-gray-600"
                  >
                    To Date
                  </label>
                  <input
                    id="einv-to-date"
                    type="date"
                    className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="einv-status"
                    className="text-xs text-gray-600"
                  >
                    Status
                  </label>
                  <select
                    id="einv-status"
                    className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                  >
                    <option>All</option>
                    <option>Active</option>
                    <option>Cancelled</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    className="bg-gov-navy text-white text-sm px-4 py-1.5 rounded w-full"
                  >
                    Search
                  </button>
                </div>
              </div>
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-gov-light">
                    {[
                      "#",
                      "Invoice No",
                      "Date",
                      "Buyer GSTIN",
                      "Buyer Name",
                      "Amount (₹)",
                      "IRN",
                      "Ack No",
                      "Status",
                      "Actions",
                    ].map((h) => (
                      <th
                        key={h}
                        className="border border-gray-300 px-2 py-2 text-left text-gov-navy font-semibold"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mockInvoices.map((inv, i) => (
                    <tr
                      key={inv.id}
                      className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      <td className="border border-gray-200 px-2 py-1.5">
                        {i + 1}
                      </td>
                      <td className="border border-gray-200 px-2 py-1.5 text-blue-700 font-medium">
                        {inv.invoiceNo}
                      </td>
                      <td className="border border-gray-200 px-2 py-1.5">
                        {inv.date}
                      </td>
                      <td className="border border-gray-200 px-2 py-1.5 font-mono">
                        {inv.gstin}
                      </td>
                      <td className="border border-gray-200 px-2 py-1.5">
                        {inv.buyer}
                      </td>
                      <td className="border border-gray-200 px-2 py-1.5 text-right">
                        ₹{inv.amount.toLocaleString()}
                      </td>
                      <td className="border border-gray-200 px-2 py-1.5 font-mono text-xs">
                        {inv.irn}...
                      </td>
                      <td className="border border-gray-200 px-2 py-1.5">
                        {inv.ack}
                      </td>
                      <td className="border border-gray-200 px-2 py-1.5">
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-medium ${
                            inv.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {inv.status}
                        </span>
                      </td>
                      <td className="border border-gray-200 px-2 py-1.5">
                        <div className="flex gap-1">
                          <button
                            type="button"
                            className="text-xs text-blue-600 hover:underline"
                          >
                            Print
                          </button>
                          {inv.status === "Active" && (
                            <button
                              type="button"
                              onClick={() =>
                                toast.success("Cancellation request submitted")
                              }
                              className="text-xs text-red-600 hover:underline"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "generate" && (
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
              Generate e-Invoice (Form IRN-1)
            </div>
            {generated ? (
              <div className="p-6">
                <div className="bg-green-50 border border-green-300 rounded p-6 text-center">
                  <div className="text-green-600 text-4xl mb-3">✓</div>
                  <h3 className="text-lg font-bold text-green-700 mb-2">
                    e-Invoice Generated Successfully!
                  </h3>
                  <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto text-left mt-4">
                    <div className="bg-white border border-gray-200 p-3 rounded">
                      <div className="text-xs text-gray-500">
                        Invoice Reference Number (IRN)
                      </div>
                      <div className="font-mono text-sm font-bold text-gov-navy mt-1">
                        {generated.irn}
                      </div>
                    </div>
                    <div className="bg-white border border-gray-200 p-3 rounded">
                      <div className="text-xs text-gray-500">
                        Acknowledgement Number
                      </div>
                      <div className="font-mono text-sm font-bold text-gov-navy mt-1">
                        {generated.ackNo}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-gray-100 rounded inline-block">
                    <div className="text-xs text-gray-500 mb-1">
                      QR Code (Mock)
                    </div>
                    <div className="w-24 h-24 bg-white border border-gray-300 mx-auto grid grid-cols-5 gap-0.5 p-1">
                      {[
                        "b",
                        "w",
                        "b",
                        "b",
                        "w",
                        "w",
                        "b",
                        "w",
                        "b",
                        "b",
                        "b",
                        "b",
                        "b",
                        "w",
                        "b",
                        "w",
                        "b",
                        "b",
                        "w",
                        "b",
                        "b",
                        "w",
                        "b",
                        "b",
                        "w",
                      ].map((color, cellIdx) => {
                        const cellKey = `qr-${cellIdx}-${color}`;
                        return (
                          <div
                            key={cellKey}
                            className={`${color === "b" ? "bg-black" : "bg-white"} w-full aspect-square`}
                          />
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex gap-3 justify-center mt-4">
                    <button
                      type="button"
                      onClick={() => toast.success("e-Invoice printed (mock)")}
                      className="bg-gov-navy text-white text-sm px-4 py-2 rounded"
                    >
                      Print e-Invoice
                    </button>
                    <button
                      type="button"
                      onClick={() => toast.success("PDF downloaded (mock)")}
                      className="bg-gov-gold text-gov-navy text-sm px-4 py-2 rounded font-bold"
                    >
                      Download PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGenerated(null);
                        setForm({
                          invoiceNo: "",
                          invoiceDate: "",
                          buyerGstin: "",
                          buyerName: "",
                          buyerAddr: "",
                          supplyType: "B2B",
                          taxableValue: "",
                          igst: "",
                          cgst: "",
                          sgst: "",
                          total: "",
                          itemDesc: "",
                          hsnCode: "",
                          qty: "",
                          unit: "NOS",
                        });
                      }}
                      className="bg-gray-200 text-gray-700 text-sm px-4 py-2 rounded"
                    >
                      Generate Another
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleGenerate} className="p-4 space-y-5">
                {/* Supplier Info */}
                <div>
                  <h4 className="text-sm font-bold text-gov-navy border-b border-gray-200 pb-1 mb-3">
                    A. Supplier Details
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label
                        htmlFor="einv-f1-supplier-gstin"
                        className="text-xs text-gray-600"
                      >
                        Supplier GSTIN *
                      </label>
                      <input
                        id="einv-f1-supplier-gstin"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value="29AABCT1332L1ZD"
                        readOnly
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f2-legal-name"
                        className="text-xs text-gray-600"
                      >
                        Legal Name
                      </label>
                      <input
                        id="einv-f2-legal-name"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value="Test Taxpayer"
                        readOnly
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f3-trade-name"
                        className="text-xs text-gray-600"
                      >
                        Trade Name
                      </label>
                      <input
                        id="einv-f3-trade-name"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value="Test Trade"
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                {/* Transaction Details */}
                <div>
                  <h4 className="text-sm font-bold text-gov-navy border-b border-gray-200 pb-1 mb-3">
                    B. Transaction Details
                  </h4>
                  <div className="grid grid-cols-4 gap-3">
                    <div>
                      <label
                        htmlFor="einv-f4-supply-type"
                        className="text-xs text-gray-600"
                      >
                        Supply Type *
                      </label>
                      <select
                        id="einv-f4-supply-type"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.supplyType}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, supplyType: e.target.value }))
                        }
                      >
                        <option>B2B</option>
                        <option>B2C</option>
                        <option>SEZWP</option>
                        <option>SEZWOP</option>
                        <option>EXPWP</option>
                        <option>EXPWOP</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f5-invoice-no"
                        className="text-xs text-gray-600"
                      >
                        Invoice No *
                      </label>
                      <input
                        id="einv-f5-invoice-no"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.invoiceNo}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, invoiceNo: e.target.value }))
                        }
                        placeholder="INV-2024-XXX"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f6-invoice-date"
                        className="text-xs text-gray-600"
                      >
                        Invoice Date *
                      </label>
                      <input
                        id="einv-f6-invoice-date"
                        type="date"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.invoiceDate}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            invoiceDate: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f7-document-type"
                        className="text-xs text-gray-600"
                      >
                        Document Type
                      </label>
                      <select
                        id="einv-f7-document-type"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                      >
                        <option>INV</option>
                        <option>CRN</option>
                        <option>DBN</option>
                      </select>
                    </div>
                  </div>
                </div>
                {/* Buyer Details */}
                <div>
                  <h4 className="text-sm font-bold text-gov-navy border-b border-gray-200 pb-1 mb-3">
                    C. Buyer Details
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label
                        htmlFor="einv-f8-buyer-gstin"
                        className="text-xs text-gray-600"
                      >
                        Buyer GSTIN *
                      </label>
                      <input
                        id="einv-f8-buyer-gstin"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.buyerGstin}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, buyerGstin: e.target.value }))
                        }
                        placeholder="27AAPFU0939F1ZV"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f9-buyer-name"
                        className="text-xs text-gray-600"
                      >
                        Buyer Name *
                      </label>
                      <input
                        id="einv-f9-buyer-name"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.buyerName}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, buyerName: e.target.value }))
                        }
                        placeholder="ABC Pvt Ltd"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f10-state"
                        className="text-xs text-gray-600"
                      >
                        State
                      </label>
                      <select
                        id="einv-f10-state"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                      >
                        <option>Maharashtra - 27</option>
                        <option>Delhi - 07</option>
                        <option>Karnataka - 29</option>
                      </select>
                    </div>
                    <div className="col-span-3">
                      <label
                        htmlFor="einv-f11-buyer-address"
                        className="text-xs text-gray-600"
                      >
                        Buyer Address
                      </label>
                      <input
                        id="einv-f11-buyer-address"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.buyerAddr}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, buyerAddr: e.target.value }))
                        }
                      />
                    </div>
                  </div>
                </div>
                {/* Item Details */}
                <div>
                  <h4 className="text-sm font-bold text-gov-navy border-b border-gray-200 pb-1 mb-3">
                    D. Item Details
                  </h4>
                  <div className="grid grid-cols-5 gap-3">
                    <div className="col-span-2">
                      <label
                        htmlFor="einv-f12-item-description"
                        className="text-xs text-gray-600"
                      >
                        Item Description *
                      </label>
                      <input
                        id="einv-f12-item-description"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.itemDesc}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, itemDesc: e.target.value }))
                        }
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f13-hsn-sac-code"
                        className="text-xs text-gray-600"
                      >
                        HSN/SAC Code *
                      </label>
                      <input
                        id="einv-f13-hsn-sac-code"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.hsnCode}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, hsnCode: e.target.value }))
                        }
                        placeholder="8471"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f14-qty"
                        className="text-xs text-gray-600"
                      >
                        Qty
                      </label>
                      <input
                        id="einv-f14-qty"
                        type="number"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.qty}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, qty: e.target.value }))
                        }
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f15-unit"
                        className="text-xs text-gray-600"
                      >
                        Unit
                      </label>
                      <select
                        id="einv-f15-unit"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.unit}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, unit: e.target.value }))
                        }
                      >
                        <option>NOS</option>
                        <option>KGS</option>
                        <option>MTR</option>
                        <option>LTR</option>
                        <option>BOX</option>
                      </select>
                    </div>
                  </div>
                </div>
                {/* Tax Details */}
                <div>
                  <h4 className="text-sm font-bold text-gov-navy border-b border-gray-200 pb-1 mb-3">
                    E. Value & Tax Details
                  </h4>
                  <div className="grid grid-cols-5 gap-3">
                    <div>
                      <label
                        htmlFor="einv-f16-taxable-value"
                        className="text-xs text-gray-600"
                      >
                        Taxable Value (₹) *
                      </label>
                      <input
                        id="einv-f16-taxable-value"
                        type="number"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.taxableValue}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            taxableValue: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f17-igst"
                        className="text-xs text-gray-600"
                      >
                        IGST (₹)
                      </label>
                      <input
                        id="einv-f17-igst"
                        type="number"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.igst}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, igst: e.target.value }))
                        }
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f18-cgst"
                        className="text-xs text-gray-600"
                      >
                        CGST (₹)
                      </label>
                      <input
                        id="einv-f18-cgst"
                        type="number"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.cgst}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, cgst: e.target.value }))
                        }
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f19-sgst-utgst"
                        className="text-xs text-gray-600"
                      >
                        SGST/UTGST (₹)
                      </label>
                      <input
                        id="einv-f19-sgst-utgst"
                        type="number"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.sgst}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, sgst: e.target.value }))
                        }
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="einv-f20-total-invoice-value"
                        className="text-xs text-gray-600"
                      >
                        Total Invoice Value (₹)
                      </label>
                      <input
                        id="einv-f20-total-invoice-value"
                        type="number"
                        className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
                        value={form.total}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, total: e.target.value }))
                        }
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-gov-navy text-white text-sm px-6 py-2 rounded font-medium disabled:opacity-60"
                  >
                    {loading ? "Generating IRN..." : "Generate e-Invoice"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("list")}
                    className="bg-gray-200 text-gray-700 text-sm px-4 py-2 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
