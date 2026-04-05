import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  Bell,
  Building2,
  Calendar,
  ChevronRight,
  CreditCard,
  FileText,
  Printer,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { GSTRole } from "../backend";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import DashboardSidebar from "../components/layout/DashboardSidebar";
import { useAuthStore } from "../stores/authStore";
import { useBusinessStore } from "../stores/businessStore";
import { useLedgerStore } from "../stores/ledgerStore";
import { useNoticeStore } from "../stores/noticeStore";
import { useNotificationStore } from "../stores/notificationStore";
import { usePaymentStore } from "../stores/paymentStore";
import { useReturnStore } from "../stores/returnStore";

const chartData = [
  { month: "Apr", taxPaid: 49000, taxLiability: 52000 },
  { month: "May", taxPaid: 58700, taxLiability: 58700 },
  { month: "Jun", taxPaid: 50600, taxLiability: 50600 },
  { month: "Jul", taxPaid: 45200, taxLiability: 48000 },
  { month: "Aug", taxPaid: 0, taxLiability: 55000 },
];

function handleExportPDF() {
  toast.success("Generating PDF...");
  setTimeout(() => {
    toast.success("PDF ready for download");
    window.print();
  }, 800);
}

export default function Dashboard() {
  const { user, role } = useAuthStore();
  const { returns } = useReturnStore();
  const { notices } = useNoticeStore();
  const ledger = useLedgerStore();
  const { cashBalance } = usePaymentStore();
  const { notifications } = useNotificationStore();
  const { businesses } = useBusinessStore();
  const navigate = useNavigate();

  if (!user) {
    navigate({ to: "/login" });
    return null;
  }

  const pendingNotices = notices.filter((n) => n.status === "Pending").length;
  const unreadNotifs = notifications.filter((n) => !n.read).length;
  const myReturns = returns.filter((r) => r.gstin === user.gstin);
  const pendingReturns = myReturns.filter((r) => r.status === "Draft");

  if (role === GSTRole.admin) {
    return (
      <DashboardSidebar>
        <AdminDashboard />
      </DashboardSidebar>
    );
  }

  if (role === GSTRole.chartered_accountant) {
    navigate({ to: "/ca-dashboard" });
    return null;
  }

  return (
    <DashboardSidebar>
      <div className="max-w-full px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-lg font-bold text-gov-navy">
              Welcome, {user.name}
            </h1>
            <p className="text-xs text-gov-muted">
              GSTIN: {user.gstin || "Not Registered"} | Last Login: Today
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleExportPDF}
              className="text-xs border border-gov-border text-gov-muted px-3 py-1.5 rounded hover:bg-gov-light transition-colors flex items-center gap-1"
              data-ocid="dashboard.export_pdf.button"
            >
              <Printer size={12} />
              Export PDF
            </button>
            <Link
              to="/returns"
              className="text-xs bg-gov-accent text-white px-3 py-1.5 rounded hover:bg-gov-blue transition-colors"
              data-ocid="dashboard.file_return_button"
            >
              File Return
            </Link>
            <Link
              to="/payment"
              className="text-xs border border-gov-accent text-gov-accent px-3 py-1.5 rounded hover:bg-gov-light transition-colors"
              data-ocid="dashboard.payment_button"
            >
              Make Payment
            </Link>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            {
              label: "Cash Balance",
              value: `₹${cashBalance.toLocaleString()}`,
              icon: <CreditCard size={20} />,
              color: "text-blue-600",
              bg: "bg-blue-50",
              to: "/ledger",
            },
            {
              label: "ITC Balance",
              value: `₹${ledger.getCreditBalance().toLocaleString()}`,
              icon: <TrendingUp size={20} />,
              color: "text-green-600",
              bg: "bg-green-50",
              to: "/itc",
            },
            {
              label: "Pending Notices",
              value: pendingNotices.toString(),
              icon: <Bell size={20} />,
              color: "text-orange-600",
              bg: "bg-orange-50",
              to: "/notices",
            },
            {
              label: "Pending Returns",
              value: pendingReturns.length.toString(),
              icon: <FileText size={20} />,
              color: "text-red-600",
              bg: "bg-red-50",
              to: "/returns",
            },
          ].map((card) => (
            <Link
              key={card.label}
              to={card.to}
              className="bg-white border border-gov-border rounded-sm shadow-xs p-4 hover:shadow-gov transition-shadow cursor-pointer"
              data-ocid={`dashboard.${card.label.toLowerCase().replace(/ /g, "_")}.card`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${card.bg} ${card.color} flex items-center justify-center`}
                >
                  {card.icon}
                </div>
                <div>
                  <div className="text-xl font-bold text-gov-navy">
                    {card.value}
                  </div>
                  <div className="text-xs text-gov-muted">{card.label}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {/* Recent Returns */}
            <SectionCard
              title="Return Filing Status"
              headerAction={
                <Link
                  to="/returns"
                  className="text-xs text-gov-accent hover:underline"
                >
                  View All
                </Link>
              }
            >
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>Return Type</th>
                    <th>Period</th>
                    <th>Status</th>
                    <th>Filing Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {myReturns.slice(0, 5).map((r, idx) => (
                    <tr
                      key={r.id}
                      data-ocid={`dashboard.returns.item.${idx + 1}`}
                    >
                      <td className="font-medium">{r.returnType}</td>
                      <td>{r.period}</td>
                      <td>
                        <StatusBadge status={r.status} />
                      </td>
                      <td>{r.filingDate || "-"}</td>
                      <td>
                        {r.status === "Draft" && (
                          <Link
                            to="/returns"
                            className="text-xs text-gov-accent hover:underline"
                          >
                            File Now
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </SectionCard>

            {/* Tax Chart */}
            <SectionCard title="Tax Liability vs Tax Paid (FY 2024-25)">
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E3E9F1" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    formatter={(v: number) => `₹${v.toLocaleString()}`}
                  />
                  <Bar
                    dataKey="taxLiability"
                    fill="#0B6FA6"
                    name="Tax Liability"
                    radius={[2, 2, 0, 0]}
                  />
                  <Bar
                    dataKey="taxPaid"
                    fill="#1E73BE"
                    name="Tax Paid"
                    radius={[2, 2, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </SectionCard>
          </div>

          {/* Right Panel */}
          <div className="space-y-4">
            {/* Pending Actions */}
            <SectionCard title="Pending Actions">
              <div className="space-y-2">
                {pendingReturns.length > 0 ? (
                  pendingReturns.map((r, idx) => (
                    <div
                      key={r.id}
                      className="flex items-center gap-2 p-2 bg-red-50 border border-red-200 rounded text-xs"
                      data-ocid={`dashboard.pending.item.${idx + 1}`}
                    >
                      <AlertCircle
                        size={14}
                        className="text-red-600 flex-shrink-0"
                      />
                      <div className="flex-1">
                        <span className="font-medium text-red-800">
                          {r.returnType} - {r.period}
                        </span>
                        <p className="text-red-600">Pending filing</p>
                      </div>
                      <Link
                        to="/returns"
                        className="text-red-600 hover:text-red-800"
                      >
                        <ChevronRight size={14} />
                      </Link>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-green-600 text-center py-2">
                    ✓ No pending actions
                  </p>
                )}
                {unreadNotifs > 0 && (
                  <div className="flex items-center gap-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs">
                    <Bell size={14} className="text-yellow-600 flex-shrink-0" />
                    <div className="flex-1">
                      <span className="font-medium text-yellow-800">
                        {unreadNotifs} unread notifications
                      </span>
                    </div>
                    <Link to="/notifications" className="text-yellow-600">
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                )}
              </div>
            </SectionCard>

            {/* Businesses */}
            <SectionCard
              title="My Businesses"
              headerAction={
                <Link
                  to="/business"
                  className="text-xs text-gov-accent hover:underline"
                >
                  Manage
                </Link>
              }
            >
              {businesses.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center gap-3 p-2 hover:bg-gov-light rounded transition-colors"
                >
                  <Building2
                    size={16}
                    className="text-gov-teal flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-gov-navy truncate">
                      {b.name}
                    </div>
                    <div className="text-xs text-gov-muted font-mono">
                      {b.gstin}
                    </div>
                  </div>
                  <StatusBadge status={b.status} size="sm" />
                </div>
              ))}
            </SectionCard>

            {/* Due Dates */}
            <SectionCard title="Upcoming Due Dates">
              {[
                { return: "GSTR-1", due: "11 Sep 2024", urgent: false },
                { return: "GSTR-3B", due: "20 Sep 2024", urgent: false },
                { return: "GSTR-9", due: "31 Dec 2024", urgent: false },
              ].map((d) => (
                <div
                  key={d.return}
                  className="flex justify-between items-center py-2 border-b border-gov-border last:border-0"
                >
                  <div className="flex items-center gap-2">
                    <Calendar size={12} className="text-gov-teal" />
                    <span className="text-xs font-medium">{d.return}</span>
                  </div>
                  <span
                    className={`text-xs ${d.urgent ? "text-red-600 font-bold" : "text-gov-muted"}`}
                  >
                    {d.due}
                  </span>
                </div>
              ))}
            </SectionCard>
          </div>
        </div>
      </div>
    </DashboardSidebar>
  );
}

function AdminDashboard() {
  return (
    <div className="max-w-full px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-bold text-gov-navy">Admin Dashboard</h1>
        <button
          type="button"
          onClick={handleExportPDF}
          className="text-xs border border-gov-border text-gov-muted px-3 py-1.5 rounded hover:bg-gov-light transition-colors flex items-center gap-1"
          data-ocid="admin_dashboard.export_pdf.button"
        >
          <Printer size={12} />
          Export PDF
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          {
            label: "Total Users",
            value: "1,247",
            color: "bg-blue-50 text-blue-700",
          },
          {
            label: "Businesses",
            value: "892",
            color: "bg-green-50 text-green-700",
          },
          {
            label: "Returns Filed",
            value: "4,521",
            color: "bg-teal-50 text-teal-700",
          },
          {
            label: "Active Notices",
            value: "23",
            color: "bg-orange-50 text-orange-700",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`rounded-sm shadow-xs p-4 border border-gov-border ${stat.color}`}
          >
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-xs font-medium mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SectionCard title="Quick Actions">
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "User Management", to: "/admin" },
              { label: "All Returns", to: "/returns" },
              { label: "All Businesses", to: "/business" },
              { label: "Audit Trail", to: "/audit-trail" },
            ].map((action) => (
              <Link
                key={action.label}
                to={action.to}
                className="p-3 border border-gov-border rounded text-xs text-gov-accent hover:bg-gov-light transition-colors text-center font-medium"
              >
                {action.label}
              </Link>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="System Activity">
          <div className="space-y-2">
            {[
              {
                user: "Ramesh Sharma",
                action: "Filed GSTR-3B",
                time: "2 min ago",
              },
              {
                user: "Priya Mehta",
                action: "Generated E-Way Bill",
                time: "15 min ago",
              },
              {
                user: "Suresh Reddy",
                action: "Created Invoice",
                time: "1 hr ago",
              },
            ].map((log) => (
              <div
                key={log.user + log.action}
                className="flex justify-between items-center py-2 border-b border-gov-border last:border-0"
              >
                <div>
                  <span className="text-xs font-medium text-gov-navy">
                    {log.user}
                  </span>
                  <span className="text-xs text-gov-muted ml-2">
                    {log.action}
                  </span>
                </div>
                <span className="text-xs text-gov-muted">{log.time}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
