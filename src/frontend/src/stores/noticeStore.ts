import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockNotices } from "../data/mockData";

export interface Notice {
  id: string;
  noticeNumber: string;
  type: string;
  title: string;
  issuedDate: string;
  dueDate: string;
  status: string;
  gstin: string;
  details: string;
  replies: { date: string; content: string; attachments: string[] }[];
}

interface NoticeState {
  notices: Notice[];
  replyToNotice: (id: string, content: string) => void;
  closeNotice: (id: string) => void;
}

export const useNoticeStore = create<NoticeState>()(
  persist(
    (set) => ({
      notices: mockNotices as Notice[],
      replyToNotice: (id, content) =>
        set((state) => ({
          notices: state.notices.map((n) =>
            n.id === id
              ? {
                  ...n,
                  status: "Replied",
                  replies: [
                    ...n.replies,
                    {
                      date: new Date().toISOString().split("T")[0],
                      content,
                      attachments: [],
                    },
                  ],
                }
              : n,
          ),
        })),
      closeNotice: (id) =>
        set((state) => ({
          notices: state.notices.map((n) =>
            n.id === id ? { ...n, status: "Closed" } : n,
          ),
        })),
    }),
    { name: "gst-notices" },
  ),
);
