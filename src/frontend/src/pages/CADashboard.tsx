import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ChevronRight,
  FileText,
  TrendingUp,
  UserMinus,
  UserPlus,
  Users,
} from "lucide-react";
import { useState } from "react";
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
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { mockCAClients } from "../data/mockData";

const clientChartData = [
  { client: "Sharma", returns: 8, pending: 2 },
  { client: "Mehta", returns: 12, pending: 1 },
  { client: "Reddy", returns: 5, pending: 3 },
  { client: "Khan", returns: 7, pending: 2 },
];

export default function CADashboard() {
  const [clients, setClients] = useState(mockCAClients);
  const [addGstin, setAddGstin] = useState("");
  const [selectedClient, setSelectedClient] = useState<
    (typeof mockCAClients)[0] | null
  >(null);

  const handleAddClient = () => {
    if (!addGstin) {
      toast.error("Enter GSTIN");
      return;
    }
    if (
      !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(
        addGstin,
      )
    ) {
      toast.error("Invalid GSTIN format");
      return;
    }
    toast.success(`Client ${addGstin} added successfully`);
    setAddGstin("");
  };

  const handleRemoveClient = (id: string, name: string) => {
    setClients(clients.filter((c) => c.id !== id));
    toast.success(`Client ${name} removed`);
  };

  const totalPending = clients.reduce(
    (sum, c) => sum + c.pendingReturns.length,
    0,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="CA Dashboard"
        subtitle="Manage your clients and file returns on their behalf"
        icon={<Users size={20} />}
      />

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          {
            label: "Total Clients",
            value: clients.length,
            color: "bg-blue-50 text-blue-700 border-blue-200",
          },
          {
            label: "Pending Filings",
            value: totalPending,
            color: "bg-orange-50 text-orange-700 border-orange-200",
          },
          {
            label: "Returns Filed (Sep)",
            value: 14,
            color: "bg-green-50 text-green-700 border-green-200",
          },
          {
            label: "Active Notices",
            value: 3,
            color: "bg-red-50 text-red-700 border-red-200",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`border rounded-sm p-4 shadow-xs ${stat.color}`}
          >
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-xs font-medium mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Add Client */}
          <SectionCard title="Add New Client">
            <div className="flex gap-3">
              <Input
                value={addGstin}
                onChange={(e) => setAddGstin(e.target.value.toUpperCase())}
                placeholder="Enter client GSTIN"
                className="flex-1 font-mono text-sm"
                maxLength={15}
                data-ocid="ca.add_client_input"
              />
              <Button
                onClick={handleAddClient}
                className="bg-gov-accent text-white"
                data-ocid="ca.add_client_button"
              >
                <UserPlus size={14} className="mr-1" /> Add Client
              </Button>
            </div>
          </SectionCard>

          {/* Client Table */}
          <SectionCard title={`My Clients (${clients.length})`}>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>GSTIN</th>
                  <th>Business Name</th>
                  <th>Last Filing</th>
                  <th>Pending Returns</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((c, idx) => (
                  <tr key={c.id} data-ocid={`ca.client.item.${idx + 1}`}>
                    <td className="font-mono text-xs text-gov-accent">
                      {c.gstin}
                    </td>
                    <td className="font-medium">{c.name}</td>
                    <td>{c.lastFiling}</td>
                    <td>
                      <span
                        className={`text-xs font-bold ${c.pendingReturns.length > 0 ? "text-red-600" : "text-green-600"}`}
                      >
                        {c.pendingReturns.length}
                      </span>
                    </td>
                    <td>
                      <StatusBadge status={c.status} />
                    </td>
                    <td>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => setSelectedClient(c)}
                          className="text-xs text-gov-accent hover:underline flex items-center gap-1"
                          data-ocid={`ca.view_client_button.${idx + 1}`}
                        >
                          <ChevronRight size={12} /> View
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveClient(c.id, c.name)}
                          className="text-xs text-red-500 hover:underline flex items-center gap-1"
                          data-ocid={`ca.remove_client_button.${idx + 1}`}
                        >
                          <UserMinus size={12} /> Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>

          {/* Client Analytics */}
          <SectionCard title="Client Filing Analytics">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={clientChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3E9F1" />
                <XAxis dataKey="client" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar
                  dataKey="returns"
                  fill="#0B6FA6"
                  name="Returns Filed"
                  radius={[2, 2, 0, 0]}
                />
                <Bar
                  dataKey="pending"
                  fill="#F4C542"
                  name="Pending"
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </SectionCard>
        </div>

        {/* Client Details */}
        <div>
          {selectedClient ? (
            <SectionCard
              title={selectedClient.name}
              headerAction={
                <button
                  type="button"
                  onClick={() => setSelectedClient(null)}
                  className="text-xs text-gov-muted"
                >
                  ✕
                </button>
              }
            >
              <div className="space-y-3">
                <div className="text-xs space-y-1">
                  {[
                    { l: "GSTIN", v: selectedClient.gstin },
                    { l: "Phone", v: selectedClient.phone },
                    { l: "Email", v: selectedClient.email },
                    { l: "Last Filing", v: selectedClient.lastFiling },
                  ].map((r) => (
                    <div key={r.l} className="flex gap-2">
                      <span className="text-gov-muted w-24">{r.l}:</span>
                      <span className="font-medium text-gov-text">{r.v}</span>
                    </div>
                  ))}
                </div>
                {selectedClient.pendingReturns.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-red-700 mb-2">
                      Pending Returns:
                    </p>
                    {selectedClient.pendingReturns.map((r) => (
                      <div
                        key={r}
                        className="text-xs text-red-600 bg-red-50 border border-red-200 rounded p-2 mb-1"
                      >
                        <FileText size={10} className="inline mr-1" />
                        {r}
                      </div>
                    ))}
                  </div>
                )}
                <Button
                  className="w-full bg-gov-teal text-white text-xs"
                  data-ocid="ca.file_return_button"
                  onClick={() =>
                    toast.success("Filing on behalf of client (mock)")
                  }
                >
                  File Return on Behalf
                </Button>
              </div>
            </SectionCard>
          ) : (
            <SectionCard title="Quick Actions">
              <div className="space-y-2">
                {[
                  "File GSTR-1 for client",
                  "File GSTR-3B for client",
                  "Generate E-Way Bill",
                  "View all notices",
                  "Upload documents",
                ].map((action) => (
                  <button
                    type="button"
                    key={action}
                    className="w-full text-left text-xs p-2 border border-gov-border rounded hover:bg-gov-light text-gov-accent hover:text-gov-navy transition-colors"
                  >
                    ▸ {action}
                  </button>
                ))}
              </div>
            </SectionCard>
          )}
        </div>
      </div>
    </div>
  );
}
