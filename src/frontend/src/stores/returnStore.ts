import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockReturns } from "../data/mockData";

export interface GSTReturnLocal {
  id: string;
  gstin: string;
  returnType: string;
  period: string;
  filingDate: string | null;
  status: string;
  totalTaxableValue: number;
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
  totalTax: number;
}

interface ReturnState {
  returns: GSTReturnLocal[];
  createReturn: (r: Omit<GSTReturnLocal, "id">) => void;
  updateReturn: (id: string, updates: Partial<GSTReturnLocal>) => void;
  submitReturn: (id: string) => void;
}

export const useReturnStore = create<ReturnState>()(
  persist(
    (set) => ({
      returns: mockReturns as GSTReturnLocal[],
      createReturn: (r) =>
        set((state) => ({
          returns: [...state.returns, { ...r, id: Date.now().toString() }],
        })),
      updateReturn: (id, updates) =>
        set((state) => ({
          returns: state.returns.map((r) =>
            r.id === id ? { ...r, ...updates } : r,
          ),
        })),
      submitReturn: (id) =>
        set((state) => ({
          returns: state.returns.map((r) =>
            r.id === id
              ? {
                  ...r,
                  status: "Submitted",
                  filingDate: new Date().toISOString().split("T")[0],
                }
              : r,
          ),
        })),
    }),
    { name: "gst-returns" },
  ),
);
