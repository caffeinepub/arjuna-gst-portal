import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockEWayBills } from "../data/mockData";

export interface EWayBill {
  id: string;
  ewbNumber: string;
  date: string;
  supplierGSTIN: string;
  supplierName: string;
  recipientGSTIN: string;
  recipientName: string;
  fromState: string;
  toState: string;
  goods: string;
  hsn: string;
  value: number;
  taxableValue: number;
  vehicleNumber: string;
  vehicleType: string;
  transporter: string;
  transporterId: string;
  validUpto: string;
  status: string;
  distance: number;
}

interface EWayBillState {
  ewayBills: EWayBill[];
  generateEWB: (ewb: Omit<EWayBill, "id" | "ewbNumber">) => EWayBill;
  cancelEWB: (id: string) => void;
  updateVehicle: (id: string, vehicleNumber: string) => void;
}

export const useEWayBillStore = create<EWayBillState>()(
  persist(
    (set) => ({
      ewayBills: mockEWayBills as EWayBill[],
      generateEWB: (ewb) => {
        const newEWB: EWayBill = {
          ...ewb,
          id: Date.now().toString(),
          ewbNumber: (430000000000 + (Date.now() % 1000000000)).toString(),
        };
        set((state) => ({ ewayBills: [...state.ewayBills, newEWB] }));
        return newEWB;
      },
      cancelEWB: (id) =>
        set((state) => ({
          ewayBills: state.ewayBills.map((e) =>
            e.id === id ? { ...e, status: "Cancelled" } : e,
          ),
        })),
      updateVehicle: (id, vehicleNumber) =>
        set((state) => ({
          ewayBills: state.ewayBills.map((e) =>
            e.id === id ? { ...e, vehicleNumber } : e,
          ),
        })),
    }),
    { name: "gst-ewaybills" },
  ),
);
