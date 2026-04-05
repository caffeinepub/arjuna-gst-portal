import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare } from "lucide-react";
import { useState } from "react";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";

const mockNotices = [
  {
    id: "N001",
    date: "2024-09-10",
    subject: "ADT-02 - Annual Audit Notice",
    refNo: "ZA0724000001",
    from: "SGST Ward 7, Delhi",
    status: "Unread",
  },
  {
    id: "N002",
    date: "2024-07-25",
    subject: "GSTR-3A - Non-filing Notice",
    refNo: "GSTR0624000023",
    from: "GST Portal",
    status: "Read",
  },
  {
    id: "N003",
    date: "2024-05-10",
    subject: "DRC-01 - Show Cause Notice",
    refNo: "DRC0524000045",
    from: "Additional Commissioner",
    status: "Read",
  },
];

const mockOrders = [
  {
    id: "O001",
    date: "2024-06-15",
    subject: "Assessment Order - FY 2022-23",
    refNo: "ORD/ASS/2024/001",
    from: "SGST Officer",
    status: "Unread",
  },
  {
    id: "O002",
    date: "2024-04-20",
    subject: "Registration Amendment Order",
    refNo: "REG-06/2024/056",
    from: "Registration Unit",
    status: "Read",
  },
];

const mockCirculars = [
  {
    id: "C001",
    date: "2024-09-05",
    subject: "Circular No. 235/2024 - ITC reversal clarification",
    refNo: "CBIC/GST/235/2024",
    from: "CBIC",
    status: "Read",
  },
  {
    id: "C002",
    date: "2024-08-20",
    subject: "Circular No. 234/2024 - Export refund procedure",
    refNo: "CBIC/GST/234/2024",
    from: "CBIC",
    status: "Read",
  },
  {
    id: "C003",
    date: "2024-07-15",
    subject: "Circular No. 232/2024 - E-Way Bill amendment",
    refNo: "CBIC/EWB/232/2024",
    from: "CBIC",
    status: "Unread",
  },
];

const mockLetters = [
  {
    id: "L001",
    date: "2024-09-08",
    subject: "Request for additional documents - Refund",
    refNo: "RFD-08/2024/012",
    from: "Refund Processing Unit",
    status: "Unread",
  },
  {
    id: "L002",
    date: "2024-08-01",
    subject: "Intimation of registration data update",
    refNo: "REG-INFO/2024/089",
    from: "Registration Unit",
    status: "Read",
  },
];

interface CommItem {
  id: string;
  date: string;
  subject: string;
  refNo: string;
  from: string;
  status: string;
}

function CommTable({ items }: { items: CommItem[] }) {
  const [localItems, setLocalItems] = useState(items);
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const markRead = (id: string) => {
    setLocalItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "Read" } : i)),
    );
  };

  const filtered = localItems.filter((item) => {
    const matchSearch =
      !search ||
      item.subject.toLowerCase().includes(search.toLowerCase()) ||
      item.refNo.toLowerCase().includes(search.toLowerCase());
    const matchFrom = !fromDate || item.date >= fromDate;
    const matchTo = !toDate || item.date <= toDate;
    return matchSearch && matchFrom && matchTo;
  });

  return (
    <div className="space-y-3">
      <div className="flex gap-3 items-end flex-wrap">
        <div>
          <label
            htmlFor="commun-1-search"
            className="text-xs font-semibold text-gov-text block mb-1"
          >
            Search
          </label>
          <input
            id="commun-1-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by subject or reference no."
            className="border border-gov-border rounded px-3 py-1.5 text-xs w-64"
            data-ocid="comm.search_input"
          />
        </div>
        <div>
          <label
            htmlFor="commun-2-from"
            className="text-xs font-semibold text-gov-text block mb-1"
          >
            From
          </label>
          <input
            id="commun-2-from"
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="border border-gov-border rounded px-3 py-1.5 text-xs"
            data-ocid="comm.from_date_input"
          />
        </div>
        <div>
          <label
            htmlFor="commun-3-to"
            className="text-xs font-semibold text-gov-text block mb-1"
          >
            To
          </label>
          <input
            id="commun-3-to"
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="border border-gov-border rounded px-3 py-1.5 text-xs"
            data-ocid="comm.to_date_input"
          />
        </div>
      </div>
      <table className="gov-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Subject / Title</th>
            <th>Reference No.</th>
            <th>From</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                className="text-center py-6 text-gov-muted"
                data-ocid="comm.empty_state"
              >
                No communications found
              </td>
            </tr>
          ) : (
            filtered.map((item, idx) => (
              <tr
                key={item.id}
                className={item.status === "Unread" ? "bg-blue-50" : ""}
                data-ocid={`comm.item.${idx + 1}`}
              >
                <td className="text-xs">{item.date}</td>
                <td className="text-xs">
                  {item.status === "Unread" && (
                    <span className="inline-block w-2 h-2 rounded-full bg-blue-500 mr-1.5" />
                  )}
                  {item.subject}
                </td>
                <td className="font-mono text-xs text-gov-accent">
                  {item.refNo}
                </td>
                <td className="text-xs">{item.from}</td>
                <td>
                  <StatusBadge status={item.status} />
                </td>
                <td>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => markRead(item.id)}
                      className="text-xs text-gov-accent hover:underline"
                      data-ocid={`comm.view_button.${idx + 1}`}
                    >
                      View
                    </button>
                    <span className="text-gov-border">|</span>
                    <button
                      type="button"
                      className="text-xs text-gov-accent hover:underline"
                      data-ocid={`comm.download_button.${idx + 1}`}
                    >
                      Download
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function CommunicationCenterPage() {
  const unreadNotices = mockNotices.filter((n) => n.status === "Unread").length;
  const unreadOrders = mockOrders.filter((n) => n.status === "Unread").length;
  const unreadCirculars = mockCirculars.filter(
    (n) => n.status === "Unread",
  ).length;
  const unreadLetters = mockLetters.filter((n) => n.status === "Unread").length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Communication Center"
        subtitle="All official GST communications - notices, orders, circulars and letters"
        icon={<MessageSquare size={20} />}
      />

      <Tabs defaultValue="notices">
        <TabsList className="mb-4 bg-gov-light border border-gov-border">
          {[
            { value: "notices", label: "Notices", unread: unreadNotices },
            { value: "orders", label: "Orders", unread: unreadOrders },
            { value: "circulars", label: "Circulars", unread: unreadCirculars },
            { value: "letters", label: "Letters", unread: unreadLetters },
          ].map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
              data-ocid={`comm.${tab.value}_tab`}
            >
              {tab.label}
              {tab.unread > 0 && (
                <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 text-xs bg-red-500 text-white rounded-full">
                  {tab.unread}
                </span>
              )}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="notices">
          <SectionCard title={`Notices (${mockNotices.length})`}>
            <CommTable items={mockNotices} />
          </SectionCard>
        </TabsContent>
        <TabsContent value="orders">
          <SectionCard title={`Orders (${mockOrders.length})`}>
            <CommTable items={mockOrders} />
          </SectionCard>
        </TabsContent>
        <TabsContent value="circulars">
          <SectionCard
            title={`Circulars & Notifications (${mockCirculars.length})`}
          >
            <CommTable items={mockCirculars} />
          </SectionCard>
        </TabsContent>
        <TabsContent value="letters">
          <SectionCard title={`Letters (${mockLetters.length})`}>
            <CommTable items={mockLetters} />
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
