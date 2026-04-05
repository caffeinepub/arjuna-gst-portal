import { BarChart2, Download, FileText, TrendingUp } from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { useReturnStore } from "../stores/returnStore";

const monthlyData = [
  { month: "Apr", taxable: 450000, taxPaid: 49000, itc: 18810 },
  { month: "May", taxable: 520000, taxPaid: 58700, itc: 25310 },
  { month: "Jun", taxable: 480000, taxPaid: 50600, itc: 29810 },
  { month: "Jul", taxable: 510000, taxPaid: 45200, itc: 38810 },
  { month: "Aug", taxable: 490000, taxPaid: 0, itc: 0 },
];

const complianceData = [
  { return: "GSTR-1 Apr", filed: true, delay: 0 },
  { return: "GSTR-3B Apr", filed: true, delay: 0 },
  { return: "GSTR-1 May", filed: true, delay: 1 },
  { return: "GSTR-3B May", filed: true, delay: 0 },
  { return: "GSTR-1 Jun", filed: false, delay: 0 },
  { return: "GSTR-3B Jun", filed: false, delay: 0 },
];

export default function Reports() {
  const { returns } = useReturnStore();
  const [dateRange, setDateRange] = useState({
    from: "2024-04-01",
    to: "2024-09-30",
  });

  const totalTaxPaid = monthlyData.reduce((s, m) => s + m.taxPaid, 0);
  const totalTaxable = monthlyData.reduce((s, m) => s + m.taxable, 0);
  const complianceRate = (
    (complianceData.filter((c) => c.filed).length / complianceData.length) *
    100
  ).toFixed(0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Reports & Analytics"
        subtitle="Filing history, tax summaries, and compliance analytics"
        icon={<BarChart2 size={20} />}
      />

      {/* Date Range */}
      <div className="flex gap-4 items-center mb-6 bg-white border border-gov-border rounded-sm p-3">
        <span className="text-xs font-medium text-gov-text">Date Range:</span>
        <input
          type="date"
          value={dateRange.from}
          onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
          className="border border-gov-border rounded px-2 py-1 text-xs"
        />
        <span className="text-gov-muted">to</span>
        <input
          type="date"
          value={dateRange.to}
          onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
          className="border border-gov-border rounded px-2 py-1 text-xs"
        />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          {
            label: "Total Taxable Value",
            value: `₹${(totalTaxable / 100000).toFixed(1)}L`,
            color: "bg-blue-50 text-blue-700",
          },
          {
            label: "Total Tax Paid",
            value: `₹${(totalTaxPaid / 100000).toFixed(1)}L`,
            color: "bg-green-50 text-green-700",
          },
          {
            label: "Compliance Rate",
            value: `${complianceRate}%`,
            color: "bg-teal-50 text-teal-700",
          },
          {
            label: "Returns Filed",
            value: returns
              .filter((r) => r.status === "Filed")
              .length.toString(),
            color: "bg-purple-50 text-purple-700",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`border border-gov-border rounded-sm p-4 shadow-xs ${stat.color}`}
          >
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-xs font-medium mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Tax Paid Chart */}
        <SectionCard title="Monthly Tax Liability vs Paid">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3E9F1" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip formatter={(v: number) => `₹${v.toLocaleString()}`} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar
                dataKey="taxable"
                fill="#0A2A57"
                name="Taxable Value"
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

        {/* ITC Trend */}
        <SectionCard title="ITC Accumulation Trend">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3E9F1" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip formatter={(v: number) => `₹${v.toLocaleString()}`} />
              <Line
                type="monotone"
                dataKey="itc"
                stroke="#0B6FA6"
                strokeWidth={2}
                name="ITC"
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="taxPaid"
                stroke="#F4C542"
                strokeWidth={2}
                name="Tax Paid"
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>

      {/* Returns Summary Table */}
      <SectionCard
        title="Filing History"
        headerAction={
          <button
            type="button"
            className="flex items-center gap-1 text-xs text-gov-accent hover:underline"
          >
            <Download size={12} /> Export CSV
          </button>
        }
      >
        <table className="gov-table">
          <thead>
            <tr>
              <th>Return Type</th>
              <th>Period</th>
              <th>Taxable Value</th>
              <th>CGST</th>
              <th>SGST</th>
              <th>IGST</th>
              <th>Total Tax</th>
              <th>Status</th>
              <th>Filing Date</th>
            </tr>
          </thead>
          <tbody>
            {returns.slice(0, 10).map((r, idx) => (
              <tr key={r.id} data-ocid={`reports.item.${idx + 1}`}>
                <td className="font-medium">{r.returnType}</td>
                <td>{r.period}</td>
                <td>₹{r.totalTaxableValue.toLocaleString()}</td>
                <td>₹{r.cgst.toLocaleString()}</td>
                <td>₹{r.sgst.toLocaleString()}</td>
                <td>₹{r.igst.toLocaleString()}</td>
                <td className="font-bold">₹{r.totalTax.toLocaleString()}</td>
                <td>
                  <StatusBadge status={r.status} />
                </td>
                <td>{r.filingDate || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}
