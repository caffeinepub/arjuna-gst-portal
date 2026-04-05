import {
  AlertCircle,
  BarChart2,
  CheckCircle,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { useITCStore } from "../stores/itcStore";

const itcChartData = [
  { month: "Apr", available: 18810, utilized: 12000, balance: 6810 },
  { month: "May", available: 25310, utilized: 21000, balance: 4310 },
  { month: "Jun", available: 29810, utilized: 25000, balance: 4810 },
  { month: "Jul", available: 38810, utilized: 30000, balance: 8810 },
  { month: "Aug", available: 122810, utilized: 21000, balance: 101810 },
];

export default function ITCManagement() {
  const { itcRecords, itcSummary } = useITCStore();
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? itcRecords
      : itcRecords.filter((r) => r.status === filter);

  const summaryCards = [
    {
      label: "Total ITC Available",
      value: itcSummary.available,
      icon: <TrendingUp size={20} />,
      color: "bg-blue-50 text-blue-700",
      border: "border-blue-200",
    },
    {
      label: "ITC Utilized",
      value: itcSummary.utilized,
      icon: <CheckCircle size={20} />,
      color: "bg-orange-50 text-orange-700",
      border: "border-orange-200",
    },
    {
      label: "ITC Balance",
      value: itcSummary.balance,
      icon: <BarChart2 size={20} />,
      color: "bg-green-50 text-green-700",
      border: "border-green-200",
    },
    {
      label: "Ineligible ITC",
      value: itcRecords
        .filter((r) => r.status === "Ineligible")
        .reduce((sum, r) => sum + r.totalITC, 0),
      icon: <XCircle size={20} />,
      color: "bg-red-50 text-red-700",
      border: "border-red-200",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Input Tax Credit (ITC)"
        subtitle="Track and manage your Input Tax Credit"
        icon={<TrendingUp size={20} />}
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className={`bg-white border ${card.border} rounded-sm p-4 shadow-xs`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full ${card.color} flex items-center justify-center`}
              >
                {card.icon}
              </div>
              <div>
                <div className="text-xl font-bold text-gov-navy">
                  ₹{card.value.toLocaleString()}
                </div>
                <div className="text-xs text-gov-muted">{card.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* ITC Table */}
          <SectionCard
            title="ITC Register"
            headerAction={
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="text-xs border border-gov-border rounded px-2 py-1"
                data-ocid="itc.filter_select"
              >
                <option>All</option>
                <option>Eligible</option>
                <option>Ineligible</option>
                <option>Pending</option>
              </select>
            }
          >
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Supplier GSTIN</th>
                  <th>Invoice No.</th>
                  <th>Date</th>
                  <th>Taxable Value</th>
                  <th>ITC Amount</th>
                  <th>GSTR-2B Match</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="text-center py-6 text-gov-muted"
                      data-ocid="itc.empty_state"
                    >
                      No ITC records found
                    </td>
                  </tr>
                ) : (
                  filtered.map((r, idx) => (
                    <tr key={r.id} data-ocid={`itc.item.${idx + 1}`}>
                      <td className="font-mono text-xs">{r.supplierGSTIN}</td>
                      <td className="text-xs">{r.invoiceNumber}</td>
                      <td>{r.invoiceDate}</td>
                      <td>₹{r.taxableValue.toLocaleString()}</td>
                      <td className="font-medium">
                        ₹{r.totalITC.toLocaleString()}
                      </td>
                      <td>
                        <span
                          className={`text-xs font-medium ${r.gstr2bMatch ? "text-green-600" : "text-red-600"}`}
                        >
                          {r.gstr2bMatch ? (
                            <CheckCircle size={14} className="inline" />
                          ) : (
                            <AlertCircle size={14} className="inline" />
                          )}{" "}
                          {r.gstr2bMatch ? "Matched" : "Not Matched"}
                        </span>
                      </td>
                      <td>
                        <StatusBadge status={r.status} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </SectionCard>
        </div>

        <div className="space-y-4">
          {/* ITC Chart */}
          <SectionCard title="ITC Trend (FY 2024-25)">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={itcChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3E9F1" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis
                  tick={{ fontSize: 10 }}
                  tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip formatter={(v: number) => `₹${v.toLocaleString()}`} />
                <Bar
                  dataKey="available"
                  fill="#0B6FA6"
                  name="Available"
                  radius={[2, 2, 0, 0]}
                />
                <Bar
                  dataKey="utilized"
                  fill="#1E73BE"
                  name="Utilized"
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </SectionCard>

          {/* ITC Rules */}
          <SectionCard title="ITC Eligibility Rules">
            <ul className="text-xs text-gov-text space-y-2">
              {[
                "Goods/services used for business purposes",
                "Supplier has filed GSTR-1/GSTR-3B",
                "Invoice appears in GSTR-2B",
                "Payment made to supplier within 180 days",
                "Not used for personal/exempt supplies",
              ].map((rule) => (
                <li key={rule.slice(0, 20)} className="flex items-start gap-2">
                  <CheckCircle
                    size={12}
                    className="text-green-600 mt-0.5 flex-shrink-0"
                  />
                  {rule}
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
