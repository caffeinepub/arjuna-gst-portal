import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockLedgerEntries } from "../data/mockData";

export interface LedgerEntry {
  id: string;
  date: string;
  description: string;
  credit: number;
  debit: number;
  balance: number;
  [key: string]: string | number;
}

interface LedgerState {
  cashLedger: LedgerEntry[];
  creditLedger: LedgerEntry[];
  liabilityLedger: LedgerEntry[];
  addTransaction: (
    ledger: "cashLedger" | "creditLedger" | "liabilityLedger",
    entry: Omit<LedgerEntry, "id">,
  ) => void;
  getCashBalance: () => number;
  getCreditBalance: () => number;
  getLiabilityBalance: () => number;
}

export const useLedgerStore = create<LedgerState>()(
  persist(
    (set, get) => ({
      cashLedger: mockLedgerEntries.cashLedger as LedgerEntry[],
      creditLedger: mockLedgerEntries.creditLedger as LedgerEntry[],
      liabilityLedger: mockLedgerEntries.liabilityLedger as LedgerEntry[],
      addTransaction: (ledger, entry) =>
        set((state) => ({
          [ledger]: [...state[ledger], { ...entry, id: Date.now().toString() }],
        })),
      getCashBalance: () => {
        const entries = get().cashLedger;
        return entries.length > 0 ? entries[entries.length - 1].balance : 0;
      },
      getCreditBalance: () => {
        const entries = get().creditLedger;
        return entries.length > 0 ? entries[entries.length - 1].balance : 0;
      },
      getLiabilityBalance: () => {
        const entries = get().liabilityLedger;
        return entries.length > 0 ? entries[entries.length - 1].balance : 0;
      },
    }),
    { name: "gst-ledger" },
  ),
);
