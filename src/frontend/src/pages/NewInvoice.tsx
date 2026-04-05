import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import { FileDown, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import SectionCard from "../components/common/SectionCard";
import { gstRates } from "../data/constants";
import { useInvoiceStore } from "../stores/invoiceStore";

interface LineItem {
  description: string;
  hsn: string;
  qty: number;
  unit: string;
  rate: number;
  gstRate: number;
}

const calculateTax = (items: LineItem[], isInterState: boolean) => {
  let taxableAmount = 0;
  let cgst = 0;
  let sgst = 0;
  let igst = 0;
  for (const item of items) {
    const taxable = item.qty * item.rate;
    taxableAmount += taxable;
    const tax = (taxable * item.gstRate) / 100;
    if (isInterState) {
      igst += tax;
    } else {
      cgst += tax / 2;
      sgst += tax / 2;
    }
  }
  return {
    taxableAmount,
    cgst,
    sgst,
    igst,
    totalTax: cgst + sgst + igst,
    grandTotal: taxableAmount + cgst + sgst + igst,
  };
};

export default function NewInvoice() {
  const { createInvoice } = useInvoiceStore();
  const navigate = useNavigate();
  const [invoiceType, setInvoiceType] = useState<"B2B" | "B2C">("B2B");
  const [form, setForm] = useState({
    invoiceNumber: "",
    supplierGSTIN: "",
    receiverGSTIN: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [items, setItems] = useState<LineItem[]>([
    { description: "", hsn: "", qty: 1, unit: "NOS", rate: 0, gstRate: 18 },
  ]);
  const [isInterState, setIsInterState] = useState(false);

  const calc = calculateTax(items, isInterState);

  const addItem = () =>
    setItems([
      ...items,
      { description: "", hsn: "", qty: 1, unit: "NOS", rate: 0, gstRate: 18 },
    ]);
  const removeItem = (idx: number) =>
    setItems(items.filter((_, i) => i !== idx));
  const updateItem = (idx: number, key: keyof LineItem, val: string | number) =>
    setItems(
      items.map((item, i) => (i === idx ? { ...item, [key]: val } : item)),
    );

  const handleSubmit = () => {
    if (!form.invoiceNumber) {
      toast.error("Invoice number is required");
      return;
    }
    createInvoice({
      invoiceNumber: form.invoiceNumber,
      supplierGSTIN: form.supplierGSTIN,
      supplierName: "",
      receiverGSTIN: invoiceType === "B2C" ? "B2C" : form.receiverGSTIN,
      receiverName: "",
      date: form.date,
      invoiceType,
      status: "Draft",
      items: items.map((item) => ({
        ...item,
        taxableValue: item.qty * item.rate,
        cgst: isInterState
          ? 0
          : (item.qty * item.rate * item.gstRate) / 100 / 2,
        sgst: isInterState
          ? 0
          : (item.qty * item.rate * item.gstRate) / 100 / 2,
        igst: isInterState ? (item.qty * item.rate * item.gstRate) / 100 : 0,
      })),
      ...calc,
    });
    toast.success("Invoice created!");
    navigate({ to: "/invoices" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-lg font-bold text-gov-navy mb-4">
        Create New Invoice
      </h1>
      <div className="space-y-4">
        <SectionCard title="Invoice Details">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <Label className="text-xs font-medium">Invoice Type</Label>
              <div className="flex gap-2 mt-1">
                {["B2B", "B2C"].map((t) => (
                  <label
                    key={t}
                    className={`flex items-center gap-1 px-3 py-1.5 border rounded text-xs cursor-pointer ${
                      invoiceType === t
                        ? "border-gov-accent bg-blue-50"
                        : "border-gov-border"
                    }`}
                  >
                    <input
                      type="radio"
                      value={t}
                      checked={invoiceType === t}
                      onChange={() => setInvoiceType(t as "B2B" | "B2C")}
                      className="hidden"
                    />
                    {t}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <Label htmlFor="invoice-number" className="text-xs font-medium">
                Invoice Number *
              </Label>
              <Input
                id="invoice-number"
                value={form.invoiceNumber}
                onChange={(e) =>
                  setForm({ ...form, invoiceNumber: e.target.value })
                }
                placeholder="e.g. INV/2024-25/001"
                className="mt-1 text-sm"
                data-ocid="new_invoice.number_input"
              />
            </div>
            <div>
              <Label htmlFor="invoice-date" className="text-xs font-medium">
                Invoice Date
              </Label>
              <Input
                id="invoice-date"
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="mt-1 text-sm"
              />
            </div>
            <div className="flex items-center gap-2 mt-5">
              <input
                type="checkbox"
                id="interstate"
                checked={isInterState}
                onChange={(e) => setIsInterState(e.target.checked)}
                className="text-gov-accent"
              />
              <label htmlFor="interstate" className="text-xs cursor-pointer">
                Inter-State (IGST)
              </label>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <Label htmlFor="supplier-gstin" className="text-xs font-medium">
                Supplier GSTIN
              </Label>
              <Input
                id="supplier-gstin"
                value={form.supplierGSTIN}
                onChange={(e) =>
                  setForm({
                    ...form,
                    supplierGSTIN: e.target.value.toUpperCase(),
                  })
                }
                placeholder="07AABCU9603R1ZX"
                className="mt-1 text-sm font-mono"
                data-ocid="new_invoice.supplier_input"
              />
            </div>
            {invoiceType === "B2B" && (
              <div>
                <Label htmlFor="receiver-gstin" className="text-xs font-medium">
                  Receiver GSTIN
                </Label>
                <Input
                  id="receiver-gstin"
                  value={form.receiverGSTIN}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      receiverGSTIN: e.target.value.toUpperCase(),
                    })
                  }
                  placeholder="27AAECM4712A1Z2"
                  className="mt-1 text-sm font-mono"
                  data-ocid="new_invoice.receiver_input"
                />
              </div>
            )}
          </div>
        </SectionCard>

        <SectionCard
          title="Line Items"
          headerAction={
            <Button
              type="button"
              onClick={addItem}
              className="bg-gov-teal text-white text-xs py-1 px-2 h-auto"
              data-ocid="new_invoice.add_item_button"
            >
              <Plus size={12} className="mr-1" /> Add Item
            </Button>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gov-teal text-white">
                  {[
                    "Description",
                    "HSN/SAC",
                    "Qty",
                    "Unit",
                    "Rate (₹)",
                    "GST %",
                    "Taxable",
                    "Tax Amt",
                    "",
                  ].map((h) => (
                    <th key={h} className="px-2 py-2 text-left font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => (
                  <tr
                    key={`item-${item.description || "empty"}-${item.hsn || "0"}-${idx}`}
                    className="border-b border-gov-border"
                  >
                    <td className="px-1 py-1">
                      <input
                        value={item.description}
                        onChange={(e) =>
                          updateItem(idx, "description", e.target.value)
                        }
                        className="border border-gov-border rounded px-2 py-1 w-full text-xs"
                        placeholder="Description"
                      />
                    </td>
                    <td className="px-1 py-1">
                      <input
                        value={item.hsn}
                        onChange={(e) => updateItem(idx, "hsn", e.target.value)}
                        className="border border-gov-border rounded px-2 py-1 w-20 text-xs"
                        placeholder="HSN"
                      />
                    </td>
                    <td className="px-1 py-1">
                      <input
                        type="number"
                        value={item.qty}
                        onChange={(e) =>
                          updateItem(
                            idx,
                            "qty",
                            Number.parseFloat(e.target.value) || 0,
                          )
                        }
                        className="border border-gov-border rounded px-2 py-1 w-16 text-xs"
                      />
                    </td>
                    <td className="px-1 py-1">
                      <input
                        value={item.unit}
                        onChange={(e) =>
                          updateItem(idx, "unit", e.target.value)
                        }
                        className="border border-gov-border rounded px-2 py-1 w-16 text-xs"
                      />
                    </td>
                    <td className="px-1 py-1">
                      <input
                        type="number"
                        value={item.rate}
                        onChange={(e) =>
                          updateItem(
                            idx,
                            "rate",
                            Number.parseFloat(e.target.value) || 0,
                          )
                        }
                        className="border border-gov-border rounded px-2 py-1 w-24 text-xs"
                      />
                    </td>
                    <td className="px-1 py-1">
                      <select
                        value={item.gstRate}
                        onChange={(e) =>
                          updateItem(
                            idx,
                            "gstRate",
                            Number.parseFloat(e.target.value),
                          )
                        }
                        className="border border-gov-border rounded px-1 py-1 w-16 text-xs"
                      >
                        {gstRates.map((r) => (
                          <option key={r} value={r}>
                            {r}%
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-2 py-1 font-medium">
                      ₹{(item.qty * item.rate).toFixed(2)}
                    </td>
                    <td className="px-2 py-1 font-medium">
                      ₹
                      {((item.qty * item.rate * item.gstRate) / 100).toFixed(2)}
                    </td>
                    <td className="px-1 py-1">
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ✕
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex justify-end">
            <div className="bg-gov-light rounded p-3 min-w-64 text-xs space-y-1">
              <div className="flex justify-between">
                <span>Taxable Amount:</span>
                <span className="font-medium">
                  ₹{calc.taxableAmount.toFixed(2)}
                </span>
              </div>
              {!isInterState && (
                <>
                  <div className="flex justify-between">
                    <span>CGST:</span>
                    <span>₹{calc.cgst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SGST:</span>
                    <span>₹{calc.sgst.toFixed(2)}</span>
                  </div>
                </>
              )}
              {isInterState && (
                <div className="flex justify-between">
                  <span>IGST:</span>
                  <span>₹{calc.igst.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold border-t border-gov-border pt-1">
                <span>Grand Total:</span>
                <span>₹{calc.grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </SectionCard>

        <div className="flex gap-3">
          <Button
            onClick={handleSubmit}
            className="bg-gov-accent hover:bg-gov-blue text-white"
            data-ocid="new_invoice.submit_button"
          >
            <FileDown size={14} className="mr-1" /> Save Invoice
          </Button>
          <Button
            onClick={() => navigate({ to: "/invoices" })}
            variant="outline"
            data-ocid="new_invoice.cancel_button"
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
