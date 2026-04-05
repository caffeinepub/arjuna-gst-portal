import PageTitle from "@/components/common/PageTitle";
import { BookOpen, Download, Play, Video } from "lucide-react";
import { useState } from "react";

const categories = [
  "All",
  "Registration",
  "Returns",
  "Payments",
  "e-Way Bill",
  "Refunds",
  "ITC",
  "New Features",
];

const videos = [
  {
    id: 1,
    title: "How to Register for GST - Step by Step Guide",
    category: "Registration",
    duration: "12:34",
    views: "2.3L",
    date: "15-Jan-2024",
  },
  {
    id: 2,
    title: "Filing GSTR-1 - Complete Tutorial for Beginners",
    category: "Returns",
    duration: "18:20",
    views: "3.1L",
    date: "10-Feb-2024",
  },
  {
    id: 3,
    title: "Filing GSTR-3B - Monthly Return Filing Process",
    category: "Returns",
    duration: "15:45",
    views: "2.8L",
    date: "12-Feb-2024",
  },
  {
    id: 4,
    title: "How to Create a Challan and Make Payment",
    category: "Payments",
    duration: "8:15",
    views: "1.5L",
    date: "20-Feb-2024",
  },
  {
    id: 5,
    title: "Generate e-Way Bill Online - Full Process",
    category: "e-Way Bill",
    duration: "10:30",
    views: "1.9L",
    date: "05-Mar-2024",
  },
  {
    id: 6,
    title: "How to Apply for GST Refund (RFD-01)",
    category: "Refunds",
    duration: "14:10",
    views: "1.2L",
    date: "15-Mar-2024",
  },
  {
    id: 7,
    title: "ITC Reconciliation with GSTR-2A and 2B",
    category: "ITC",
    duration: "20:00",
    views: "2.0L",
    date: "01-Apr-2024",
  },
  {
    id: 8,
    title: "Invoice Management System (IMS) - New Feature",
    category: "New Features",
    duration: "11:25",
    views: "95K",
    date: "10-Apr-2024",
  },
  {
    id: 9,
    title: "Annual Return GSTR-9 Filing Guide",
    category: "Returns",
    duration: "25:40",
    views: "1.7L",
    date: "20-Apr-2024",
  },
  {
    id: 10,
    title: "How to Amend GST Registration",
    category: "Registration",
    duration: "9:50",
    views: "80K",
    date: "01-May-2024",
  },
  {
    id: 11,
    title: "Input Service Distributor - GSTR-6 Filing",
    category: "Returns",
    duration: "16:15",
    views: "60K",
    date: "15-May-2024",
  },
  {
    id: 12,
    title: "TDS under GST - Section 51 Explained",
    category: "Returns",
    duration: "13:00",
    views: "70K",
    date: "01-Jun-2024",
  },
  {
    id: 13,
    title: "Composition Scheme - CMP-02 Opt-in Process",
    category: "Registration",
    duration: "7:30",
    views: "55K",
    date: "10-Jun-2024",
  },
  {
    id: 14,
    title: "Voluntary Payment DRC-03 - How to File",
    category: "Payments",
    duration: "9:00",
    views: "48K",
    date: "20-Jun-2024",
  },
  {
    id: 15,
    title: "e-Way Bill Reports and Analytics",
    category: "e-Way Bill",
    duration: "6:45",
    views: "42K",
    date: "01-Jul-2024",
  },
  {
    id: 16,
    title: "Know Your Supplier - KYS Tool Demo",
    category: "New Features",
    duration: "8:20",
    views: "38K",
    date: "15-Jul-2024",
  },
  {
    id: 17,
    title: "HSN Code Search and Rate Finder",
    category: "New Features",
    duration: "5:15",
    views: "35K",
    date: "20-Jul-2024",
  },
  {
    id: 18,
    title: "GSTR-9C Reconciliation Statement",
    category: "Returns",
    duration: "22:30",
    views: "90K",
    date: "01-Aug-2024",
  },
  {
    id: 19,
    title: "Letter of Undertaking (LUT) for Exporters",
    category: "Refunds",
    duration: "11:00",
    views: "65K",
    date: "10-Aug-2024",
  },
  {
    id: 20,
    title: "Advance Ruling Application (ARA-01)",
    category: "New Features",
    duration: "14:45",
    views: "30K",
    date: "15-Aug-2024",
  },
];

const manuals = [
  {
    title: "GST Registration User Manual v3.2",
    size: "2.4 MB",
    date: "Jun 2024",
  },
  { title: "GSTR-1 Filing Guide", size: "1.8 MB", date: "May 2024" },
  { title: "GSTR-3B Filing Guide", size: "1.5 MB", date: "May 2024" },
  { title: "e-Way Bill User Manual v2.1", size: "3.1 MB", date: "Apr 2024" },
  {
    title: "IMS (Invoice Management System) Guide",
    size: "1.2 MB",
    date: "Apr 2024",
  },
  { title: "GSTR-9 Annual Return Manual", size: "4.5 MB", date: "Mar 2024" },
];

export default function GSTMediaPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? videos
      : videos.filter((v) => v.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="GST Media & Video Tutorials"
        subtitle="Official GST learning videos, webinars, and user manuals"
      />

      {/* Featured */}
      <div className="bg-white border border-gov-border shadow-xs rounded-sm mb-6">
        <div
          className="px-4 py-3 border-b border-gov-border"
          style={{ backgroundColor: "#0B6FA6" }}
        >
          <h2 className="text-white font-semibold text-sm">Featured Video</h2>
        </div>
        <div className="p-4 flex flex-col md:flex-row gap-4">
          <div className="md:w-80 flex-shrink-0">
            <div className="relative bg-gov-navy rounded aspect-video flex items-center justify-center cursor-pointer group">
              <div className="absolute inset-0 bg-gradient-to-br from-gov-navy to-blue-800 rounded" />
              <div className="relative z-10 flex flex-col items-center text-white">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <Play size={24} className="ml-1" />
                </div>
                <span className="text-xs mt-2">18:20</span>
              </div>
            </div>
          </div>
          <div>
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-medium">
              Returns
            </span>
            <h3 className="text-base font-bold text-gov-navy mt-2">
              Filing GSTR-1 - Complete Tutorial for Beginners
            </h3>
            <p className="text-sm text-gov-muted mt-2">
              Step-by-step guide to filing GSTR-1 (Outward Supply Statement).
              Covers B2B invoices, B2C supplies, credit/debit notes, amendments
              and HSN summary.
            </p>
            <div className="flex gap-4 mt-3 text-xs text-gov-muted">
              <span>3.1 Lakh views</span>
              <span>10-Feb-2024</span>
              <span>18 min 20 sec</span>
            </div>
            <button
              type="button"
              className="mt-3 flex items-center gap-2 bg-gov-accent text-white px-4 py-2 rounded text-sm hover:bg-blue-700"
            >
              <Play size={14} /> Watch Now
            </button>
          </div>
        </div>
      </div>

      {/* Webinars */}
      <div className="bg-white border border-gov-border shadow-xs rounded-sm mb-6">
        <div className="px-4 py-3 border-b border-gov-border bg-gov-navy">
          <h2 className="text-white font-semibold text-sm">
            Upcoming Webinars
          </h2>
        </div>
        <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            {
              title: "GSTR-9 Filing for FY 2023-24",
              date: "25-Sep-2024",
              time: "3:00 PM IST",
              seats: "500",
            },
            {
              title: "New IMS Features - Live Demo",
              date: "02-Oct-2024",
              time: "2:00 PM IST",
              seats: "300",
            },
            {
              title: "E-Invoicing Updates 2024",
              date: "10-Oct-2024",
              time: "4:00 PM IST",
              seats: "400",
            },
          ].map((w) => (
            <div key={w.title} className="border border-gov-border rounded p-3">
              <div className="text-sm font-semibold text-gov-navy">
                {w.title}
              </div>
              <div className="text-xs text-gov-muted mt-1">
                {w.date} • {w.time}
              </div>
              <div className="text-xs text-gov-muted">Seats: {w.seats}</div>
              <button
                type="button"
                className="mt-2 text-xs bg-gov-accent text-white px-3 py-1 rounded hover:bg-blue-700"
              >
                Register Free
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Video Library */}
      <div className="bg-white border border-gov-border shadow-xs rounded-sm mb-6">
        <div
          className="px-4 py-3 border-b border-gov-border"
          style={{ backgroundColor: "#0B6FA6" }}
        >
          <h2 className="text-white font-semibold text-sm flex items-center gap-2">
            <Video size={16} /> Video Library
          </h2>
        </div>
        <div className="p-4">
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`px-3 py-1 rounded text-xs font-medium border ${
                  activeCategory === c
                    ? "bg-gov-accent text-white border-gov-accent"
                    : "border-gov-border text-gov-navy hover:bg-gov-light"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filtered.map((v) => (
              <div
                key={v.id}
                className="border border-gov-border rounded overflow-hidden cursor-pointer hover:shadow-gov transition-shadow group"
              >
                <div className="relative bg-gov-navy aspect-video flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-gov-navy to-blue-900" />
                  <div className="relative z-10 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30">
                    <Play size={16} className="text-white ml-0.5" />
                  </div>
                  <div className="absolute bottom-1 right-1 bg-black/60 text-white text-xs px-1 rounded">
                    {v.duration}
                  </div>
                </div>
                <div className="p-2">
                  <div className="text-xs font-semibold text-gov-navy leading-tight">
                    {v.title}
                  </div>
                  <div className="flex justify-between text-xs text-gov-muted mt-1">
                    <span>{v.views} views</span>
                    <span>{v.date}</span>
                  </div>
                  <span className="text-xs bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded mt-1 inline-block">
                    {v.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Manuals */}
      <div className="bg-white border border-gov-border shadow-xs rounded-sm">
        <div className="px-4 py-3 border-b border-gov-border bg-gov-navy">
          <h2 className="text-white font-semibold text-sm flex items-center gap-2">
            <BookOpen size={16} /> User Manuals & Downloads
          </h2>
        </div>
        <div className="divide-y divide-gov-border">
          {manuals.map((m) => (
            <div
              key={m.title}
              className="px-4 py-3 flex items-center justify-between hover:bg-gov-light"
            >
              <div>
                <div className="text-sm font-medium text-gov-navy">
                  {m.title}
                </div>
                <div className="text-xs text-gov-muted">
                  {m.size} • Updated {m.date}
                </div>
              </div>
              <button
                type="button"
                className="flex items-center gap-1 text-gov-accent text-xs hover:underline"
              >
                <Download size={12} /> PDF
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
