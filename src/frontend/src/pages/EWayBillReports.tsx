import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, FileText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { mockEWayBills } from "../data/mockData";

const monthlyData = [
  { month: "Apr", count: 120, value: 45000000 },
  { month: "May", count: 145, value: 52000000 },
  { month: "Jun", count: 138, value: 48000000 },
  { month: "Jul", count: 162, value: 61000000 },
  { month: "Aug", count: 155, value: 58000000 },
  { month: "Sep", count: 178, value: 67000000 },
];

const maxCount = Math.max(...monthlyData.map((d) => d.count));

export default function EWayBillReports() {
  const [fromDate, setFromDate] = useState("2024-04-01");
  const [toDate, setToDate] = useState("2024-09-30");
  const [activeTab, setActiveTab] = useState("summary");

  const active = mockEWayBills.filter((e) => e.status === "Active");
  const cancelled = mockEWayBills.filter((e) => e.status === "Cancelled");

  const handleExport = (format: string) => {
    toast.success(`Exporting e-Way Bill report as ${format}...`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="e-Way Bill Reports"
        subtitle="View, filter and export e-Way Bill data for the selected date range"
        icon={<FileText size={20} />}
      />

      <SectionCard className="mb-4" title="Filter">
        <div className="flex items-center gap-4 flex-wrap">
          <div>
            <label
              htmlFor="ewaybi-1-from-date"
              className="text-xs font-semibold text-gov-text block mb-1"
            >
              From Date
            </label>
            <input
              id="ewaybi-1-from-date"
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="ewb_reports.from_date_input"
            />
          </div>
          <div>
            <label
              htmlFor="ewaybi-2-to-date"
              className="text-xs font-semibold text-gov-text block mb-1"
            >
              To Date
            </label>
            <input
              id="ewaybi-2-to-date"
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="border border-gov-border rounded px-3 py-2 text-sm"
              data-ocid="ewb_reports.to_date_input"
            />
          </div>
          <Button
            className="bg-gov-accent text-white text-sm mt-4"
            data-ocid="ewb_reports.search_button"
          >
            Apply Filter
          </Button>
          <div className="ml-auto flex gap-2">
            <Button
              variant="outline"
              className="text-xs"
              onClick={() => handleExport("Excel")}
              data-ocid="ewb_reports.excel_button"
            >
              <Download size={12} className="mr-1" /> Export Excel
            </Button>
            <Button
              variant="outline"
              className="text-xs"
              onClick={() => handleExport("PDF")}
              data-ocid="ewb_reports.pdf_button"
            >
              <Download size={12} className="mr-1" /> Export PDF
            </Button>
          </div>
        </div>
      </SectionCard>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-4 bg-gov-light border border-gov-border">
          <TabsTrigger
            value="summary"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="ewb_reports.summary_tab"
          >
            Summary Report
          </TabsTrigger>
          <TabsTrigger
            value="statewise"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="ewb_reports.statewise_tab"
          >
            State-wise
          </TabsTrigger>
          <TabsTrigger
            value="commodity"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="ewb_reports.commodity_tab"
          >
            Commodity-wise
          </TabsTrigger>
          <TabsTrigger
            value="cancelled"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="ewb_reports.cancelled_tab"
          >
            Cancelled ({cancelled.length})
          </TabsTrigger>
          <TabsTrigger
            value="all"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="ewb_reports.all_tab"
          >
            All Bills
          </TabsTrigger>
        </TabsList>

        <TabsContent value="summary">
          <div className="grid grid-cols-4 gap-4 mb-4">
            {[
              {
                label: "Total EWBs",
                value: mockEWayBills.length,
                color: "text-gov-navy",
                bg: "bg-blue-50",
              },
              {
                label: "Active",
                value: active.length,
                color: "text-green-700",
                bg: "bg-green-50",
              },
              {
                label: "Cancelled",
                value: cancelled.length,
                color: "text-red-700",
                bg: "bg-red-50",
              },
              {
                label: "Total Value",
                value: `₹${mockEWayBills.reduce((s, e) => s + e.value, 0).toLocaleString()}`,
                color: "text-gov-teal",
                bg: "bg-teal-50",
              },
            ].map((s) => (
              <div
                key={s.label}
                className={`${s.bg} rounded border border-gov-border p-4`}
              >
                <div className="text-xs text-gov-muted">{s.label}</div>
                <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <SectionCard title="Monthly EWB Generation Trend">
            <div className="flex items-end gap-3 h-48 px-4">
              {monthlyData.map((d) => (
                <div
                  key={d.month}
                  className="flex flex-col items-center flex-1"
                >
                  <div className="text-xs text-gov-muted mb-1">{d.count}</div>
                  <div
                    className="w-full bg-gov-teal rounded-t hover:bg-gov-blue transition-colors"
                    style={{ height: `${(d.count / maxCount) * 150}px` }}
                  />
                  <div className="text-xs text-gov-muted mt-1">{d.month}</div>
                </div>
              ))}
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="statewise">
          <SectionCard title="State-wise EWB Summary">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>From State</th>
                  <th>To State</th>
                  <th>Count</th>
                  <th>Total Value (₹)</th>
                  <th>% Share</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { from: "Delhi", to: "Maharashtra", count: 2, value: 123310 },
                  {
                    from: "Maharashtra",
                    to: "Telangana",
                    count: 1,
                    value: 106200,
                  },
                  {
                    from: "Karnataka",
                    to: "Maharashtra",
                    count: 1,
                    value: 94500,
                  },
                  { from: "Gujarat", to: "Delhi", count: 1, value: 590000 },
                  { from: "Telangana", to: "Gujarat", count: 1, value: 112000 },
                ].map((r, idx) => (
                  <tr
                    key={`${r.from}-${r.to}`}
                    data-ocid={`ewb_reports.statewise.item.${idx + 1}`}
                  >
                    <td>{r.from}</td>
                    <td>{r.to}</td>
                    <td>{r.count}</td>
                    <td>₹{r.value.toLocaleString()}</td>
                    <td>
                      {((r.count / mockEWayBills.length) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </TabsContent>

        <TabsContent value="commodity">
          <SectionCard title="Commodity-wise EWB Summary">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>HSN Code</th>
                  <th>Commodity</th>
                  <th>Count</th>
                  <th>Total Value (₹)</th>
                </tr>
              </thead>
              <tbody>
                {mockEWayBills.map((e, idx) => (
                  <tr
                    key={e.id}
                    data-ocid={`ewb_reports.commodity.item.${idx + 1}`}
                  >
                    <td className="font-mono">{e.hsn}</td>
                    <td>{e.goods}</td>
                    <td>1</td>
                    <td>₹{e.value.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </TabsContent>

        <TabsContent value="cancelled">
          <SectionCard title="Cancelled e-Way Bills">
            {cancelled.length === 0 ? (
              <div
                className="text-center py-6 text-gov-muted"
                data-ocid="ewb_reports.cancelled.empty_state"
              >
                No cancelled e-Way Bills in selected period
              </div>
            ) : (
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>EWB No.</th>
                    <th>Date</th>
                    <th>Supplier</th>
                    <th>Recipient</th>
                    <th>Goods</th>
                    <th>Value (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {cancelled.map((e, idx) => (
                    <tr
                      key={e.id}
                      data-ocid={`ewb_reports.cancelled.item.${idx + 1}`}
                    >
                      <td className="font-mono text-xs">{e.ewbNumber}</td>
                      <td>{e.date}</td>
                      <td className="text-xs">{e.supplierName}</td>
                      <td className="text-xs">{e.recipientName}</td>
                      <td className="text-xs">{e.goods}</td>
                      <td>₹{e.value.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </SectionCard>
        </TabsContent>

        <TabsContent value="all">
          <SectionCard title="All e-Way Bills">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>EWB No.</th>
                  <th>Date</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Goods</th>
                  <th>Vehicle</th>
                  <th>Value (₹)</th>
                  <th>Valid Upto</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {mockEWayBills.map((e, idx) => (
                  <tr key={e.id} data-ocid={`ewb_reports.item.${idx + 1}`}>
                    <td className="font-mono text-xs text-gov-accent">
                      {e.ewbNumber}
                    </td>
                    <td className="text-xs">{e.date}</td>
                    <td className="text-xs">{e.fromState}</td>
                    <td className="text-xs">{e.toState}</td>
                    <td className="text-xs">{e.goods}</td>
                    <td className="text-xs">{e.vehicleNumber}</td>
                    <td>₹{e.value.toLocaleString()}</td>
                    <td className="text-xs">{e.validUpto}</td>
                    <td>
                      <StatusBadge status={e.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
