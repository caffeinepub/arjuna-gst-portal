import PageTitle from "@/components/common/PageTitle";
import { Calendar, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { useState } from "react";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

type DueEntry = { date: number; return: string; color: string; bg: string };

const monthlyDueDates: DueEntry[] = [
  { date: 10, return: "GSTR-7/8", color: "text-green-700", bg: "bg-green-100" },
  { date: 11, return: "GSTR-1", color: "text-blue-700", bg: "bg-blue-100" },
  {
    date: 13,
    return: "IFF (Opt QRMP)",
    color: "text-purple-700",
    bg: "bg-purple-100",
  },
  {
    date: 18,
    return: "GSTR-5A",
    color: "text-orange-700",
    bg: "bg-orange-100",
  },
  {
    date: 20,
    return: "GSTR-3B (Monthly)",
    color: "text-red-700",
    bg: "bg-red-100",
  },
  {
    date: 22,
    return: "GSTR-3B (QRMP Cat-I)",
    color: "text-pink-700",
    bg: "bg-pink-100",
  },
  {
    date: 24,
    return: "GSTR-3B (QRMP Cat-II)",
    color: "text-indigo-700",
    bg: "bg-indigo-100",
  },
  { date: 25, return: "GSTR-5", color: "text-teal-700", bg: "bg-teal-100" },
  { date: 28, return: "GSTR-11", color: "text-gray-700", bg: "bg-gray-100" },
];

const annualDueDates = [
  {
    month: "April",
    return: "GSTR-4 (Composition)",
    due: "30 April",
    note: "Annual return for composition taxpayers",
  },
  {
    month: "December",
    return: "GSTR-9 / 9C",
    due: "31 December",
    note: "Annual return for regular taxpayers",
  },
  {
    month: "December",
    return: "GSTR-10",
    due: "3 months from cancellation",
    note: "Final return after cancellation",
  },
];

export default function DueDateCalendarPage() {
  const [month, setMonth] = useState(8);
  const [year, setYear] = useState(2024);
  const [view, setView] = useState<"calendar" | "list">("calendar");
  const [type, setType] = useState<"monthly" | "quarterly">("monthly");

  const prevMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear(year - 1);
    } else setMonth(month - 1);
  };
  const nextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear(year + 1);
    } else setMonth(month + 1);
  };

  // Build calendar grid
  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const rawCells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (rawCells.length % 7 !== 0) rawCells.push(null);
  const cells = rawCells.map((day, i) => ({
    day,
    id: `${year}-${month}-${i}`,
  }));

  const getDues = (day: number) =>
    monthlyDueDates.filter((d) => d.date === day);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="GST Due Date Calendar"
        subtitle="Monthly and annual GST return filing due dates"
        icon={<Calendar size={20} />}
      />

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevMonth}
            className="p-2 border border-gov-border rounded hover:bg-gov-light"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="font-semibold text-gov-navy min-w-32 text-center">
            {monthNames[month - 1]} {year}
          </div>
          <button
            type="button"
            onClick={nextMonth}
            className="p-2 border border-gov-border rounded hover:bg-gov-light"
          >
            <ChevronRight size={16} />
          </button>
        </div>
        <div className="flex gap-2">
          <div className="flex rounded border border-gov-border overflow-hidden">
            <button
              type="button"
              onClick={() => setView("calendar")}
              className={`px-3 py-1.5 text-xs font-medium ${
                view === "calendar"
                  ? "bg-gov-accent text-white"
                  : "bg-white text-gov-navy hover:bg-gov-light"
              }`}
            >
              Calendar
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              className={`px-3 py-1.5 text-xs font-medium ${
                view === "list"
                  ? "bg-gov-accent text-white"
                  : "bg-white text-gov-navy hover:bg-gov-light"
              }`}
            >
              List
            </button>
          </div>
          <div className="flex rounded border border-gov-border overflow-hidden">
            <button
              type="button"
              onClick={() => setType("monthly")}
              className={`px-3 py-1.5 text-xs font-medium ${
                type === "monthly"
                  ? "bg-gov-navy text-white"
                  : "bg-white text-gov-navy hover:bg-gov-light"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setType("quarterly")}
              className={`px-3 py-1.5 text-xs font-medium ${
                type === "quarterly"
                  ? "bg-gov-navy text-white"
                  : "bg-white text-gov-navy hover:bg-gov-light"
              }`}
            >
              Quarterly
            </button>
          </div>
          <button
            type="button"
            className="flex items-center gap-1 border border-gov-border px-3 py-1.5 rounded text-xs hover:bg-gov-light"
          >
            <Download size={12} /> PDF
          </button>
        </div>
      </div>

      {view === "calendar" ? (
        <div className="bg-white border border-gov-border shadow-xs rounded-sm">
          <div className="grid grid-cols-7">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div
                key={d}
                className="py-2 text-center text-xs font-semibold text-gov-muted bg-gov-light border-b border-gov-border"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {cells.map(({ day, id }) => {
              const dues = day ? getDues(day) : [];
              return (
                <div
                  key={id}
                  className={`min-h-16 p-1 border-b border-r border-gov-border text-xs ${
                    day ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  {day && (
                    <>
                      <div
                        className={`font-semibold mb-0.5 ${
                          dues.length > 0 ? "text-gov-navy" : "text-gov-muted"
                        }`}
                      >
                        {day}
                      </div>
                      {dues.map((d) => (
                        <div
                          key={d.return}
                          className={`px-1 py-0.5 rounded mb-0.5 text-xs leading-tight ${d.bg} ${d.color}`}
                        >
                          {d.return}
                        </div>
                      ))}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gov-border shadow-xs rounded-sm">
          <div
            className="px-4 py-3 border-b border-gov-border"
            style={{ backgroundColor: "#0B6FA6" }}
          >
            <h2 className="text-white font-semibold text-sm">
              Due Dates - {monthNames[month - 1]} {year}
            </h2>
          </div>
          <table className="gov-table">
            <thead>
              <tr>
                <th>Due Date</th>
                <th>Return Type</th>
                <th>Who Files?</th>
                <th>Penalty for Late Filing</th>
              </tr>
            </thead>
            <tbody>
              {monthlyDueDates.map((d) => (
                <tr key={d.return}>
                  <td className="font-bold">
                    <span className={`px-2 py-0.5 rounded ${d.bg} ${d.color}`}>
                      {d.date}-{monthNames[month - 1].substring(0, 3)}-{year}
                    </span>
                  </td>
                  <td className="font-semibold text-gov-navy">{d.return}</td>
                  <td className="text-xs">
                    {d.return.includes("7")
                      ? "TDS Deductors"
                      : d.return.includes("8")
                        ? "E-Commerce Operators"
                        : d.return.includes("3B")
                          ? "Regular Taxpayers"
                          : d.return.includes("1")
                            ? "Regular Taxpayers"
                            : "As applicable"}
                  </td>
                  <td className="text-xs text-red-600">
                    ₹50/day (CGST+SGST) | ₹25/day (IGST)
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Annual Returns */}
      <div className="mt-4 bg-white border border-gov-border shadow-xs rounded-sm">
        <div className="px-4 py-3 border-b border-gov-border bg-gov-navy">
          <h2 className="text-white font-semibold text-sm">
            Annual / Other Returns
          </h2>
        </div>
        <table className="gov-table">
          <thead>
            <tr>
              <th>Return</th>
              <th>Due Date</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {annualDueDates.map((a) => (
              <tr key={a.return}>
                <td className="font-semibold text-gov-navy">{a.return}</td>
                <td className="text-red-600 font-medium">{a.due}</td>
                <td className="text-xs">{a.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-3">
        {[
          { color: "bg-blue-100 text-blue-700", label: "GSTR-1" },
          { color: "bg-red-100 text-red-700", label: "GSTR-3B" },
          { color: "bg-green-100 text-green-700", label: "GSTR-7/8" },
          { color: "bg-purple-100 text-purple-700", label: "IFF" },
          { color: "bg-orange-100 text-orange-700", label: "GSTR-5A" },
        ].map((l) => (
          <div
            key={l.label}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${l.color}`}
          >
            {l.label}
          </div>
        ))}
      </div>
    </div>
  );
}
