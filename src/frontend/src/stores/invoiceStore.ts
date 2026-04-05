import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockInvoices } from "../data/mockData";

export interface InvoiceItem {
  description: string;
  hsn: string;
  qty: number;
  unit: string;
  rate: number;
  taxableValue: number;
  gstRate: number;
  cgst: number;
  sgst: number;
  igst: number;
}

export interface LocalInvoice {
  id: string;
  invoiceNumber: string;
  supplierGSTIN: string;
  supplierName: string;
  receiverGSTIN: string;
  receiverName: string;
  date: string;
  invoiceType: string;
  status: string;
  items: InvoiceItem[];
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
  grandTotal: number;
}

interface InvoiceState {
  invoices: LocalInvoice[];
  createInvoice: (inv: Omit<LocalInvoice, "id">) => void;
  updateInvoice: (id: string, updates: Partial<LocalInvoice>) => void;
  deleteInvoice: (id: string) => void;
}

export const useInvoiceStore = create<InvoiceState>()(
  persist(
    (set) => ({
      invoices: mockInvoices as LocalInvoice[],
      createInvoice: (inv) =>
        set((state) => ({
          invoices: [...state.invoices, { ...inv, id: Date.now().toString() }],
        })),
      updateInvoice: (id, updates) =>
        set((state) => ({
          invoices: state.invoices.map((inv) =>
            inv.id === id ? { ...inv, ...updates } : inv,
          ),
        })),
      deleteInvoice: (id) =>
        set((state) => ({
          invoices: state.invoices.filter((inv) => inv.id !== id),
        })),
    }),
    { name: "gst-invoices" },
  ),
);
