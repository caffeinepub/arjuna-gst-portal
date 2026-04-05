import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Business {
  id: string;
  name: string;
  pan: string;
  address: string;
  stateCode: string;
  businessType: string;
  turnover: number;
  gstin: string;
  status: string;
  registrationDate: string;
}

interface BusinessState {
  businesses: Business[];
  selectedBusiness: Business | null;
  addBusiness: (b: Omit<Business, "id">) => void;
  updateBusiness: (id: string, updates: Partial<Business>) => void;
  selectBusiness: (b: Business | null) => void;
  removeBusiness: (id: string) => void;
}

export const useBusinessStore = create<BusinessState>()(
  persist(
    (set) => ({
      businesses: [
        {
          id: "b1",
          name: "Sharma Traders & Co.",
          pan: "AABCU9603R",
          address: "123, Karol Bagh, New Delhi - 110005",
          stateCode: "07",
          businessType: "Proprietorship",
          turnover: 15000000,
          gstin: "07AABCU9603R1ZX",
          status: "Active",
          registrationDate: "2018-07-01",
        },
      ],
      selectedBusiness: null,
      addBusiness: (b) =>
        set((state) => ({
          businesses: [
            ...state.businesses,
            { ...b, id: Date.now().toString() },
          ],
        })),
      updateBusiness: (id, updates) =>
        set((state) => ({
          businesses: state.businesses.map((b) =>
            b.id === id ? { ...b, ...updates } : b,
          ),
        })),
      selectBusiness: (b) => set({ selectedBusiness: b }),
      removeBusiness: (id) =>
        set((state) => ({
          businesses: state.businesses.filter((b) => b.id !== id),
        })),
    }),
    { name: "gst-businesses" },
  ),
);
