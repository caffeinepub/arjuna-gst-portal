import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockITCRecords } from "../data/mockData";

export interface ITCRecord {
  id: string;
  supplierGSTIN: string;
  supplierName: string;
  invoiceNumber: string;
  invoiceDate: string;
  taxableValue: number;
  igst: number;
  cgst: number;
  sgst: number;
  totalITC: number;
  status: string;
  gstr2bMatch: boolean;
}

interface ITCState {
  itcRecords: ITCRecord[];
  itcSummary: { available: number; utilized: number; balance: number };
  updateITCStatus: (id: string, status: string) => void;
}

export const useITCStore = create<ITCState>()(
  persist(
    (set) => ({
      itcRecords: mockITCRecords as ITCRecord[],
      itcSummary: { available: 122810, utilized: 21000, balance: 101810 },
      updateITCStatus: (id, status) =>
        set((state) => ({
          itcRecords: state.itcRecords.map((r) =>
            r.id === id ? { ...r, status } : r,
          ),
        })),
    }),
    { name: "gst-itc" },
  ),
);
