import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockChallans } from "../data/mockData";

export interface Challan {
  id: string;
  cpin: string;
  date: string;
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
  total: number;
  status: string;
  mode: string;
}

interface PaymentState {
  challans: Challan[];
  cashBalance: number;
  createChallan: (c: Omit<Challan, "id" | "cpin" | "status">) => Challan;
  paymentHistory: Challan[];
  topUpCashLedger: (amount: number) => void;
  markChallaPaid: (id: string) => void;
}

export const usePaymentStore = create<PaymentState>()(
  persist(
    (set) => ({
      challans: mockChallans as Challan[],
      cashBalance: 104400,
      paymentHistory: mockChallans as Challan[],
      createChallan: (c) => {
        const challan: Challan = {
          ...c,
          id: Date.now().toString(),
          cpin: `24${Date.now().toString().slice(-10)}`,
          status: "Pending",
        };
        set((state) => ({
          challans: [...state.challans, challan],
          paymentHistory: [...state.paymentHistory, challan],
        }));
        return challan;
      },
      topUpCashLedger: (amount) =>
        set((state) => ({ cashBalance: state.cashBalance + amount })),
      markChallaPaid: (id) =>
        set((state) => ({
          challans: state.challans.map((c) =>
            c.id === id ? { ...c, status: "Paid", mode: "Net Banking" } : c,
          ),
        })),
    }),
    { name: "gst-payment" },
  ),
);
