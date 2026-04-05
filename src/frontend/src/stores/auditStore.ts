import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockAuditLogs } from "../data/mockData";

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  entity: string;
  details: string;
}

interface AuditState {
  logs: AuditLog[];
  addLog: (log: Omit<AuditLog, "id" | "timestamp">) => void;
}

export const useAuditStore = create<AuditState>()(
  persist(
    (set) => ({
      logs: mockAuditLogs as AuditLog[],
      addLog: (log) =>
        set((state) => ({
          logs: [
            {
              ...log,
              id: Date.now().toString(),
              timestamp: new Date().toISOString(),
            },
            ...state.logs,
          ],
        })),
    }),
    { name: "gst-audit" },
  ),
);
