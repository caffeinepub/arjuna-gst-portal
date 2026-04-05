import PageTitle from "@/components/common/PageTitle";
import { Download, Search } from "lucide-react";
import { useState } from "react";

type TabKey =
  | "acts"
  | "rules"
  | "notifications"
  | "circulars"
  | "orders"
  | "press";

const acts = [
  {
    name: "Central Goods and Services Tax Act, 2017 (CGST)",
    chapters: 21,
    sections: 174,
    link: "#",
  },
  {
    name: "Integrated Goods and Services Tax Act, 2017 (IGST)",
    chapters: 5,
    sections: 25,
    link: "#",
  },
  {
    name: "Union Territory Goods and Services Tax Act, 2017 (UTGST)",
    chapters: 5,
    sections: 26,
    link: "#",
  },
  {
    name: "GST (Compensation to States) Act, 2017",
    chapters: 1,
    sections: 16,
    link: "#",
  },
];

const rules = [
  { chapter: "I", title: "Preliminary", rules: "1", range: "1" },
  { chapter: "II", title: "Composition Levy", rules: "1", range: "3A" },
  { chapter: "III", title: "Registration", rules: "12", range: "8-26" },
  {
    chapter: "IV",
    title: "Determination of Value of Supply",
    rules: "7",
    range: "27-35",
  },
  { chapter: "V", title: "Input Tax Credit", rules: "9", range: "36-45" },
  {
    chapter: "VI",
    title: "Tax Invoice, Credit and Debit Notes",
    rules: "8",
    range: "46-55",
  },
  { chapter: "VII", title: "Accounts and Records", rules: "5", range: "56-58" },
  { chapter: "VIII", title: "Returns", rules: "38", range: "59-84" },
  { chapter: "IX", title: "Payment of Tax", rules: "8", range: "85-92" },
  { chapter: "X", title: "Refund", rules: "14", range: "89-97" },
  { chapter: "XI", title: "Assessment and Audit", rules: "6", range: "98-102" },
  { chapter: "XII", title: "Advance Ruling", rules: "7", range: "103-107A" },
  {
    chapter: "XIII",
    title: "Appeals and Revision",
    rules: "12",
    range: "108-116",
  },
  {
    chapter: "XIV",
    title: "Transitional Provisions",
    rules: "10",
    range: "117-121",
  },
  { chapter: "XV", title: "Anti-profiteering", rules: "6", range: "122-137" },
];

const notifications = [
  {
    no: "50/2024-CT",
    date: "10-Sep-2024",
    subject: "Extension of GSTR-3B due date for August 2024",
  },
  {
    no: "49/2024-CT",
    date: "05-Sep-2024",
    subject: "Advisory on HSN Code reporting in GSTR-1",
  },
  {
    no: "48/2024-CT",
    date: "01-Sep-2024",
    subject: "Notification regarding e-Invoicing threshold changes",
  },
  {
    no: "47/2024-CT",
    date: "25-Aug-2024",
    subject: "Clarification on ITC reversal under Rules 42 and 43",
  },
  {
    no: "46/2024-CT",
    date: "20-Aug-2024",
    subject: "GSTR-9 and GSTR-9C for FY 2023-24 now available",
  },
  {
    no: "45/2024-CT",
    date: "15-Aug-2024",
    subject: "New Invoice Management System (IMS) features",
  },
  {
    no: "44/2024-CT",
    date: "10-Aug-2024",
    subject: "E-Way Bill threshold revision for certain goods",
  },
  {
    no: "43/2024-IT",
    date: "05-Aug-2024",
    subject: "Rate changes for specified services",
  },
  {
    no: "42/2024-CT",
    date: "01-Aug-2024",
    subject: "GSTR-1 QRMP filing advisory for Q2 FY24",
  },
  {
    no: "41/2024-CT",
    date: "25-Jul-2024",
    subject: "Special procedure for online money gaming",
  },
];

const circulars = [
  {
    no: "235/2024",
    date: "10-Sep-2024",
    subject: "Clarification on place of supply for B2B services",
  },
  {
    no: "234/2024",
    date: "01-Sep-2024",
    subject: "Refund application process under RFD-01",
  },
  {
    no: "233/2024",
    date: "20-Aug-2024",
    subject: "ITC matching and reconciliation guidelines",
  },
  {
    no: "232/2024",
    date: "15-Aug-2024",
    subject: "Export of services - zero rating under GST",
  },
  {
    no: "231/2024",
    date: "10-Aug-2024",
    subject: "Anti-profiteering - methodology for calculation",
  },
  {
    no: "230/2024",
    date: "01-Aug-2024",
    subject: "Composition scheme - conditions and procedures",
  },
  {
    no: "229/2024",
    date: "20-Jul-2024",
    subject: "GST on ocean freight - implications",
  },
  {
    no: "228/2024",
    date: "10-Jul-2024",
    subject: "Liability under reverse charge mechanism",
  },
];

const orders = [
  {
    no: "02/2024-CT",
    date: "01-Sep-2024",
    subject: "Extension of amnesty scheme for non-filers",
  },
  {
    no: "01/2024-CT",
    date: "15-Aug-2024",
    subject: "Waiver of interest for delayed GSTR-3B",
  },
  {
    no: "03/2024-AT",
    date: "10-Aug-2024",
    subject: "Refund order - excess ITC carried forward",
  },
];

const pressReleases = [
  {
    date: "01-Sep-2024",
    title: "GST collection for August 2024 stands at ₹1,87,346 crore",
    type: "Press Release",
  },
  {
    date: "15-Aug-2024",
    title: "GST Council 54th Meeting outcome summary",
    type: "Press Release",
  },
  {
    date: "01-Aug-2024",
    title: "New functionalities deployed on GST Portal in July 2024",
    type: "System Advisory",
  },
  {
    date: "20-Jul-2024",
    title: "GST collection for July 2024 stands at ₹1,82,000 crore",
    type: "Press Release",
  },
];

export default function ActsRulesPage() {
  const [tab, setTab] = useState<TabKey>("acts");
  const [search, setSearch] = useState("");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "acts", label: "Acts" },
    { key: "rules", label: "Rules" },
    { key: "notifications", label: "Notifications" },
    { key: "circulars", label: "Circulars" },
    { key: "orders", label: "Orders" },
    { key: "press", label: "Press Releases" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="GST Acts, Rules & Notifications"
        subtitle="Complete GST legal framework - Acts, Rules, Circulars and Notifications"
      />

      <div className="bg-white border border-gov-border shadow-xs rounded-sm">
        <div className="flex border-b border-gov-border overflow-x-auto">
          {tabs.map((t) => (
            <button
              type="button"
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                tab === t.key
                  ? "border-gov-accent text-gov-accent"
                  : "border-transparent text-gov-muted hover:text-gov-navy"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {(tab === "notifications" ||
          tab === "circulars" ||
          tab === "orders" ||
          tab === "press") && (
          <div className="p-4 border-b border-gov-border">
            <div className="flex gap-2 max-w-sm">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 border border-gov-border rounded px-3 py-1.5 text-sm"
                placeholder="Search by keyword or number..."
              />
              <button
                type="button"
                className="flex items-center gap-1 bg-gov-accent text-white px-3 py-1.5 rounded text-sm"
              >
                <Search size={14} />
              </button>
            </div>
          </div>
        )}

        <div className="p-4">
          {tab === "acts" && (
            <div className="space-y-3">
              {acts.map((a) => (
                <div
                  key={a.name}
                  className="border border-gov-border rounded p-4 hover:bg-gov-light transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gov-navy text-sm">
                        {a.name}
                      </h3>
                      <div className="text-xs text-gov-muted mt-1">
                        {a.chapters} Chapters | {a.sections} Sections
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        type="button"
                        className="flex items-center gap-1 text-gov-accent text-xs hover:underline"
                      >
                        <Download size={12} /> PDF
                      </button>
                      <button
                        type="button"
                        className="text-gov-accent text-xs hover:underline"
                      >
                        HTML
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "rules" && (
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Chapter</th>
                  <th>Title</th>
                  <th>No. of Rules</th>
                  <th>Rule Range</th>
                  <th>Download</th>
                </tr>
              </thead>
              <tbody>
                {rules.map((r) => (
                  <tr key={r.chapter}>
                    <td className="font-bold">{r.chapter}</td>
                    <td>{r.title}</td>
                    <td className="text-center">{r.rules}</td>
                    <td>Rule {r.range}</td>
                    <td>
                      <button
                        type="button"
                        className="flex items-center gap-1 text-gov-accent text-xs hover:underline"
                      >
                        <Download size={12} /> PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === "notifications" && (
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Notification No.</th>
                  <th>Date</th>
                  <th>Subject</th>
                  <th>Download</th>
                </tr>
              </thead>
              <tbody>
                {notifications
                  .filter(
                    (n) =>
                      !search ||
                      n.subject.toLowerCase().includes(search.toLowerCase()) ||
                      n.no.includes(search),
                  )
                  .map((n) => (
                    <tr key={n.no}>
                      <td className="text-gov-accent font-medium">{n.no}</td>
                      <td>{n.date}</td>
                      <td>{n.subject}</td>
                      <td>
                        <button
                          type="button"
                          className="flex items-center gap-1 text-gov-accent text-xs hover:underline"
                        >
                          <Download size={12} /> PDF
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}

          {tab === "circulars" && (
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Circular No.</th>
                  <th>Date</th>
                  <th>Subject</th>
                  <th>Download</th>
                </tr>
              </thead>
              <tbody>
                {circulars
                  .filter(
                    (c) =>
                      !search ||
                      c.subject.toLowerCase().includes(search.toLowerCase()),
                  )
                  .map((c) => (
                    <tr key={c.no}>
                      <td className="text-gov-accent font-medium">{c.no}</td>
                      <td>{c.date}</td>
                      <td>{c.subject}</td>
                      <td>
                        <button
                          type="button"
                          className="flex items-center gap-1 text-gov-accent text-xs hover:underline"
                        >
                          <Download size={12} /> PDF
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}

          {tab === "orders" && (
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Order No.</th>
                  <th>Date</th>
                  <th>Subject</th>
                  <th>Download</th>
                </tr>
              </thead>
              <tbody>
                {orders
                  .filter(
                    (o) =>
                      !search ||
                      o.subject.toLowerCase().includes(search.toLowerCase()),
                  )
                  .map((o) => (
                    <tr key={o.no}>
                      <td className="text-gov-accent font-medium">{o.no}</td>
                      <td>{o.date}</td>
                      <td>{o.subject}</td>
                      <td>
                        <button
                          type="button"
                          className="flex items-center gap-1 text-gov-accent text-xs hover:underline"
                        >
                          <Download size={12} /> PDF
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}

          {tab === "press" && (
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Download</th>
                </tr>
              </thead>
              <tbody>
                {pressReleases
                  .filter(
                    (p) =>
                      !search ||
                      p.title.toLowerCase().includes(search.toLowerCase()),
                  )
                  .map((p) => (
                    <tr key={p.title}>
                      <td>{p.date}</td>
                      <td>{p.title}</td>
                      <td>
                        <span className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-xs">
                          {p.type}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="flex items-center gap-1 text-gov-accent text-xs hover:underline"
                        >
                          <Download size={12} /> PDF
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
