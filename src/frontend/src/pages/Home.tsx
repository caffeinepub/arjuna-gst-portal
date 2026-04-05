import { Link } from "@tanstack/react-router";
import {
  Bell,
  Calculator,
  ChevronRight,
  ClipboardList,
  Download,
  FileText,
  MessageCircle,
  Phone,
  Play,
  RefreshCw,
  Search,
  TrendingUp,
  Truck,
  UserPlus,
} from "lucide-react";

const stats = [
  {
    label: "Registered Taxpayers",
    value: "1.40 Crore+",
    sub: "Active Registrations",
  },
  { label: "Returns Filed", value: "8.5 Crore+", sub: "Monthly Returns" },
  {
    label: "Challans Paid",
    value: "\u20b91.87 Lakh Cr",
    sub: "Monthly Collection",
  },
  {
    label: "e-Way Bills Generated",
    value: "95 Crore+",
    sub: "Since inception",
  },
];

const updates = [
  {
    date: "10-Sep-2024",
    title: "GSTR-3B due date extended to 22nd for some states",
    type: "Notification",
  },
  {
    date: "05-Sep-2024",
    title: "Advisory on HSN code reporting in GSTR-1 for B2B supplies",
    type: "Advisory",
  },
  {
    date: "01-Sep-2024",
    title: "New functionality for amendment of Registration in GST portal",
    type: "Update",
  },
  {
    date: "25-Aug-2024",
    title: "Clarification on ITC reversal under Rule 42 and 43",
    type: "Circular",
  },
  {
    date: "20-Aug-2024",
    title: "GSTR-9 and GSTR-9C filing for FY 2023-24 now available",
    type: "Notification",
  },
  {
    date: "15-Aug-2024",
    title: "New Invoice Management System (IMS) to be launched from Oct 2024",
    type: "Advisory",
  },
];

const importantNotifications = [
  {
    date: "10-Sep-2024",
    type: "Notification No. 45/2024",
    title: "Extension of GSTR-3B due date",
  },
  {
    date: "05-Sep-2024",
    type: "Advisory",
    title: "HSN Code reporting in GSTR-1",
  },
  {
    date: "01-Sep-2024",
    type: "Circular No. 235/2024",
    title: "ITC reversal clarification",
  },
  {
    date: "25-Aug-2024",
    type: "Notification No. 44/2024",
    title: "E-Way Bill threshold changes",
  },
  {
    date: "15-Aug-2024",
    type: "Press Release",
    title: "GST collection for August 2024",
  },
];

const quickActions1 = [
  {
    icon: <FileText size={24} />,
    label: "File Return",
    sub: "GSTR-1, 3B, 9",
    to: "/returns",
    color: "text-blue-600",
  },
  {
    icon: <Search size={24} />,
    label: "Search Taxpayer",
    sub: "By GSTIN or PAN",
    to: "/search-taxpayer",
    color: "text-teal-600",
  },
  {
    icon: <UserPlus size={24} />,
    label: "New Registration",
    sub: "REG-01 Application",
    to: "/registration",
    color: "text-green-600",
  },
  {
    icon: <Truck size={24} />,
    label: "e-Way Bill",
    sub: "Generate & Manage",
    to: "/eway-bill",
    color: "text-purple-600",
  },
  {
    icon: <Calculator size={24} />,
    label: "Tax Calculator",
    sub: "GST Rate Finder",
    to: "/tax-calculator",
    color: "text-orange-600",
  },
  {
    icon: <ClipboardList size={24} />,
    label: "ITC Ledger",
    sub: "Input Tax Credit",
    to: "/ledger",
    color: "text-indigo-600",
  },
];

const quickActions2 = [
  {
    icon: <RefreshCw size={22} />,
    label: "Apply Refund",
    sub: "RFD-01 Application",
    to: "/refund",
    color: "text-green-600",
  },
  {
    icon: <ClipboardList size={22} />,
    label: "Track App.",
    sub: "ARN Status Check",
    to: "/track-application",
    color: "text-blue-600",
  },
  {
    icon: <TrendingUp size={22} />,
    label: "e-Way Reports",
    sub: "Summary & Analytics",
    to: "/eway-bill-reports",
    color: "text-purple-600",
  },
  {
    icon: <FileText size={22} />,
    label: "Invoice IMS",
    sub: "Accept/Reject Bills",
    to: "/ims",
    color: "text-teal-600",
  },
  {
    icon: <Search size={22} />,
    label: "HSN/SAC",
    sub: "Code Rate Finder",
    to: "/hsn-search",
    color: "text-orange-600",
  },
  {
    icon: <UserPlus size={22} />,
    label: "Composition",
    sub: "Scheme Mgmt",
    to: "/composition",
    color: "text-indigo-600",
  },
];

const popularHelpTopics = [
  { q: "How do I register with GST?", to: "/registration" },
  { q: "How do I apply for refund?", to: "/refund" },
  { q: "How do I file returns?", to: "/returns" },
  { q: "How can I use Returns Offline Tool?", to: "/bulk-upload" },
  { q: "How do I file an appeal?", to: "/rectification" },
  { q: "How do I file voluntary payment?", to: "/voluntary-payment" },
];

const featuredVideos = [
  {
    title: "How to Register for GST",
    duration: "12:34",
    category: "Registration",
  },
  {
    title: "Filing GSTR-1 - Complete Tutorial",
    duration: "18:20",
    category: "Returns",
  },
  {
    title: "How to Apply for GST Refund",
    duration: "14:10",
    category: "Refunds",
  },
];

export default function Home() {
  const tickerText = updates.map((u) => u.title).join(" \u2022 ");

  return (
    <div>
      {/* Hero Banner */}
      <div
        className="w-full py-7 md:py-10 px-4 relative"
        style={{
          background:
            "linear-gradient(135deg, #0A2A57 0%, #1E5B95 50%, #0B6FA6 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
            Welcome to{" "}
            <span className="text-gov-gold">GST Learning Portal</span>
          </h1>
          <p className="text-gray-200 text-sm md:text-base mb-5 max-w-2xl">
            A complete simulation of the Goods and Services Tax Portal for
            learning and practice. Master GST compliance, filing, and more.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3">
            <Link
              to="/returns"
              className="flex items-center justify-center gap-2 bg-gov-gold text-gov-navy px-5 py-2.5 rounded font-semibold text-sm hover:bg-yellow-400 transition-colors"
            >
              <FileText size={16} /> File Return
            </Link>
            <Link
              to="/search-taxpayer"
              className="flex items-center justify-center gap-2 bg-white text-gov-navy px-5 py-2.5 rounded font-semibold text-sm hover:bg-gray-100 transition-colors"
            >
              <Search size={16} /> Search Taxpayer
            </Link>
            <Link
              to="/registration"
              className="flex items-center justify-center gap-2 border border-white text-white px-5 py-2.5 rounded font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              <UserPlus size={16} /> New Registration
            </Link>
          </div>
        </div>
      </div>

      {/* Latest Updates Ticker */}
      <div className="w-full bg-gov-navy text-white py-1.5 overflow-hidden flex items-center">
        <span className="bg-gov-gold text-gov-navy text-xs font-bold px-3 py-1 flex-shrink-0 mr-4">
          LATEST
        </span>
        <div className="overflow-hidden flex-1">
          <p className="text-xs whitespace-nowrap animate-ticker">
            {tickerText} &nbsp;&nbsp;&nbsp; {tickerText}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-3 md:px-4 py-4 md:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            {/* GST At A Glance */}
            <div className="bg-white border border-gov-border shadow-xs rounded-sm">
              <div
                className="px-4 py-3 border-b border-gov-border"
                style={{ backgroundColor: "#0B6FA6" }}
              >
                <h2 className="text-white font-semibold text-sm flex items-center gap-2">
                  <TrendingUp size={16} /> GST at a Glance
                </h2>
              </div>
              {/* 2 cols on mobile, 4 on md+ */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-gov-border">
                {stats.map((stat) => (
                  <div key={stat.label} className="p-3 md:p-4 text-center">
                    <div className="text-lg md:text-xl font-bold text-gov-accent">
                      {stat.value}
                    </div>
                    <div className="text-xs font-semibold text-gov-text mt-1">
                      {stat.label}
                    </div>
                    <div className="text-xs text-gov-muted hidden sm:block">
                      {stat.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions Row 1 */}
            <div>
              <h2 className="text-xs font-bold text-gov-muted uppercase tracking-wide mb-2">
                Common Services
              </h2>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
                {quickActions1.map((action) => (
                  <Link
                    key={action.label}
                    to={action.to}
                    className="bg-white border border-gov-border shadow-xs rounded-sm p-2 md:p-3 text-center hover:border-gov-accent hover:shadow-gov transition-all group"
                  >
                    <div
                      className={`${action.color} flex justify-center mb-1 md:mb-2 group-hover:scale-110 transition-transform`}
                    >
                      {action.icon}
                    </div>
                    <div className="text-xs font-semibold text-gov-navy leading-tight">
                      {action.label}
                    </div>
                    <div className="hidden sm:block text-xs text-gov-muted mt-0.5 leading-tight">
                      {action.sub}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Actions Row 2 */}
            <div>
              <h2 className="text-xs font-bold text-gov-muted uppercase tracking-wide mb-2">
                More Services
              </h2>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
                {quickActions2.map((action) => (
                  <Link
                    key={action.label}
                    to={action.to}
                    className="bg-white border border-gov-border shadow-xs rounded-sm p-2 md:p-3 text-center hover:border-gov-accent hover:shadow-gov transition-all group"
                  >
                    <div
                      className={`${action.color} flex justify-center mb-1 md:mb-2 group-hover:scale-110 transition-transform`}
                    >
                      {action.icon}
                    </div>
                    <div className="text-xs font-semibold text-gov-navy leading-tight">
                      {action.label}
                    </div>
                    <div className="hidden sm:block text-xs text-gov-muted mt-0.5 leading-tight">
                      {action.sub}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Popular Help Topics */}
            <div className="bg-white border border-gov-border shadow-xs rounded-sm">
              <div className="px-4 py-3 border-b border-gov-border bg-gov-navy">
                <h2 className="text-white font-semibold text-sm">
                  Popular Help Topics
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-gov-border">
                {[0, 1].map((col) => (
                  <div key={col} className="divide-y divide-gov-border">
                    {popularHelpTopics.slice(col * 3, col * 3 + 3).map((t) => (
                      <Link
                        key={t.q}
                        to={t.to}
                        className="flex items-center gap-2 px-4 py-3 text-xs text-gov-text hover:bg-gov-light hover:text-gov-accent transition-colors"
                      >
                        <ChevronRight
                          size={12}
                          className="text-gov-accent flex-shrink-0"
                        />
                        {t.q}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Important Notifications - scrollable on mobile */}
            <div className="bg-white border border-gov-border shadow-xs rounded-sm">
              <div
                className="px-4 py-3 border-b border-gov-border"
                style={{ backgroundColor: "#0B6FA6" }}
              >
                <h2 className="text-white font-semibold text-sm flex items-center gap-2">
                  <Bell size={16} /> Important Notifications / Circulars
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="gov-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Type</th>
                      <th>Title</th>
                      <th>Download</th>
                    </tr>
                  </thead>
                  <tbody>
                    {importantNotifications.map((n) => (
                      <tr key={n.type + n.date}>
                        <td className="whitespace-nowrap">{n.date}</td>
                        <td className="text-gov-accent text-xs whitespace-nowrap">
                          {n.type}
                        </td>
                        <td className="min-w-[160px]">{n.title}</td>
                        <td>
                          <button
                            type="button"
                            className="text-gov-accent hover:underline text-xs flex items-center gap-1 whitespace-nowrap"
                          >
                            <Download size={12} /> PDF
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* GST Media Section */}
            <div className="bg-white border border-gov-border shadow-xs rounded-sm">
              <div
                className="px-4 py-3 border-b border-gov-border"
                style={{ backgroundColor: "#0B6FA6" }}
              >
                <h2 className="text-white font-semibold text-sm flex items-center gap-2">
                  <Play size={16} /> GST Media
                </h2>
              </div>
              <div className="p-3 md:p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-3">
                  {featuredVideos.map((v) => (
                    <Link
                      key={v.title}
                      to="/gst-media"
                      className="border border-gov-border rounded overflow-hidden hover:shadow-gov transition-shadow group cursor-pointer"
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
                        <div className="text-xs text-gov-muted mt-0.5">
                          {v.category}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link
                  to="/gst-media"
                  className="text-xs text-gov-accent hover:underline flex items-center gap-1"
                >
                  View all videos <ChevronRight size={12} />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Sidebar — full width on mobile, 1/3 on lg+ */}
          <div className="space-y-4">
            {/* Recent Updates */}
            <div className="bg-white border border-gov-border shadow-xs rounded-sm">
              <div className="px-4 py-3 border-b border-gov-border bg-gov-navy">
                <h3 className="text-white font-semibold text-sm">
                  Recent Updates
                </h3>
              </div>
              <div className="divide-y divide-gov-border">
                {updates.slice(0, 5).map((u) => (
                  <div
                    key={u.title}
                    className="px-4 py-3 hover:bg-gov-light transition-colors cursor-pointer"
                  >
                    <div className="flex gap-2">
                      <span className="text-xs font-medium bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded flex-shrink-0">
                        {u.type}
                      </span>
                    </div>
                    <p className="text-xs text-gov-text mt-1 leading-relaxed">
                      {u.title}
                    </p>
                    <p className="text-xs text-gov-muted mt-1">{u.date}</p>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 border-t border-gov-border">
                <Link
                  to="/notifications"
                  className="text-xs text-gov-accent hover:underline flex items-center gap-1"
                >
                  View all updates <ChevronRight size={12} />
                </Link>
              </div>
            </div>

            {/* Important Dates */}
            <div className="bg-white border border-gov-border shadow-xs rounded-sm">
              <div className="px-4 py-3 border-b border-gov-border bg-gov-teal">
                <h3 className="text-white font-semibold text-sm">
                  Important Due Dates
                </h3>
              </div>
              <div className="divide-y divide-gov-border">
                {[
                  { return: "GSTR-1", period: "Aug 2024", due: "11-Sep-2024" },
                  { return: "GSTR-3B", period: "Aug 2024", due: "20-Sep-2024" },
                  { return: "GSTR-7", period: "Aug 2024", due: "10-Sep-2024" },
                  {
                    return: "GSTR-9",
                    period: "FY 2023-24",
                    due: "31-Dec-2024",
                  },
                  {
                    return: "GSTR-4",
                    period: "Apr-Jun 2024",
                    due: "18-Jul-2024",
                  },
                ].map((d) => (
                  <div
                    key={d.return}
                    className="px-4 py-2 flex justify-between items-center"
                  >
                    <div>
                      <div className="text-xs font-semibold text-gov-navy">
                        {d.return}
                      </div>
                      <div className="text-xs text-gov-muted">{d.period}</div>
                    </div>
                    <div className="text-xs font-medium text-red-600">
                      {d.due}
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 border-t border-gov-border">
                <Link
                  to="/due-dates"
                  className="text-xs text-gov-accent hover:underline flex items-center gap-1"
                >
                  Full Due Date Calendar <ChevronRight size={12} />
                </Link>
              </div>
            </div>

            {/* Grievance Redressal */}
            <div className="bg-white border border-gov-border shadow-xs rounded-sm">
              <div
                className="px-4 py-3 border-b border-gov-border"
                style={{ backgroundColor: "#0B6FA6" }}
              >
                <h3 className="text-white font-semibold text-sm flex items-center gap-2">
                  <MessageCircle size={14} /> Grievance Redressal
                </h3>
              </div>
              <div className="p-3 space-y-2">
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gov-border">
                  <Phone size={16} className="text-gov-accent flex-shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-gov-navy">
                      Help Desk: 1800-103-4786
                    </div>
                    <div className="text-xs text-gov-muted">
                      Toll Free | Mon-Sat 9AM-6PM
                    </div>
                  </div>
                </div>
                <Link
                  to="/grievance"
                  className="block w-full text-center bg-gov-accent text-white text-xs font-medium py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  Lodge Grievance
                </Link>
                <Link
                  to="/grievance"
                  className="block w-full text-center border border-gov-border text-gov-navy text-xs font-medium py-2 rounded hover:bg-gov-light transition-colors"
                >
                  Track Grievance
                </Link>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white border border-gov-border shadow-xs rounded-sm">
              <div
                className="px-4 py-3 border-b border-gov-border"
                style={{ backgroundColor: "#0B6FA6" }}
              >
                <h3 className="text-white font-semibold text-sm">
                  Quick Links
                </h3>
              </div>
              <div className="p-3 space-y-1">
                {[
                  { label: "GSTIN Verification", to: "/gstin-verification" },
                  { label: "Know Your Supplier", to: "/know-your-supplier" },
                  { label: "ITC Match/Mismatch", to: "/match-mismatch" },
                  { label: "Acts & Rules", to: "/acts-rules" },
                  { label: "Due Date Calendar", to: "/due-dates" },
                  { label: "Demand & Recovery", to: "/demand-orders" },
                  { label: "Personal Hearing", to: "/personal-hearing" },
                  { label: "Advance Ruling", to: "/advance-ruling" },
                  {
                    label: "Communication Center",
                    to: "/communication-center",
                  },
                  { label: "Rectification & Appeals", to: "/rectification" },
                ].map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="flex items-center gap-1 text-xs text-gov-accent hover:underline py-0.5"
                  >
                    <ChevronRight size={10} /> {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
