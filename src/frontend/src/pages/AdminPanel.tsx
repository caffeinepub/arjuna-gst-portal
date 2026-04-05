import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart2, Building2, FileText, Shield, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { mockTaxpayers } from "../data/mockData";

export default function AdminPanel() {
  const [users] = useState(mockTaxpayers);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Admin Panel"
        subtitle="Manage users, businesses, and system configuration"
        icon={<Shield size={20} />}
      />

      {/* System Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          {
            label: "Total Users",
            value: "1,247",
            icon: <Users size={20} />,
            color: "bg-blue-50 text-blue-700",
          },
          {
            label: "Total Businesses",
            value: "892",
            icon: <Building2 size={20} />,
            color: "bg-green-50 text-green-700",
          },
          {
            label: "Returns Filed",
            value: "4,521",
            icon: <FileText size={20} />,
            color: "bg-teal-50 text-teal-700",
          },
          {
            label: "Active Sessions",
            value: "34",
            icon: <BarChart2 size={20} />,
            color: "bg-purple-50 text-purple-700",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`border border-gov-border rounded-sm p-4 shadow-xs ${stat.color}`}
          >
            <div className="flex items-center gap-3">
              <div>{stat.icon}</div>
              <div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs font-medium mt-0.5">{stat.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="users">
        <TabsList className="mb-4 bg-gov-light border border-gov-border">
          <TabsTrigger
            value="users"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="admin.users.tab"
          >
            User Management
          </TabsTrigger>
          <TabsTrigger
            value="businesses"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="admin.businesses.tab"
          >
            Businesses
          </TabsTrigger>
          <TabsTrigger
            value="system"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="admin.system.tab"
          >
            System
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <SectionCard title="User Management">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>GSTIN</th>
                  <th>PAN</th>
                  <th>State</th>
                  <th>Business Type</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, idx) => (
                  <tr key={u.id} data-ocid={`admin.user.item.${idx + 1}`}>
                    <td className="font-medium">{u.name}</td>
                    <td className="font-mono text-xs">{u.gstin}</td>
                    <td className="font-mono text-xs">{u.pan}</td>
                    <td>{u.state}</td>
                    <td>{u.businessType}</td>
                    <td>
                      <StatusBadge status={u.status} />
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <Button
                          onClick={() =>
                            toast.success(`Role assigned to ${u.name} (mock)`)
                          }
                          className="text-xs bg-gov-accent text-white py-1 px-2 h-auto"
                          data-ocid={`admin.assign_role_button.${idx + 1}`}
                        >
                          Assign Role
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </TabsContent>

        <TabsContent value="businesses">
          <SectionCard title="All Registered Businesses">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Business Name</th>
                  <th>GSTIN</th>
                  <th>PAN</th>
                  <th>Type</th>
                  <th>State</th>
                  <th>Turnover</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {users.map((b, idx) => (
                  <tr key={b.id} data-ocid={`admin.business.item.${idx + 1}`}>
                    <td className="font-medium">{b.businessName}</td>
                    <td className="font-mono text-xs">{b.gstin}</td>
                    <td className="font-mono text-xs">{b.pan}</td>
                    <td>{b.businessType}</td>
                    <td>{b.state}</td>
                    <td>₹{(b.turnover / 100000).toFixed(1)}L</td>
                    <td>
                      <StatusBadge status={b.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </TabsContent>

        <TabsContent value="system">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SectionCard title="System Health">
              <div className="space-y-3">
                {[
                  { service: "Portal", status: "Operational", uptime: "99.9%" },
                  {
                    service: "e-Way Bill API",
                    status: "Operational",
                    uptime: "99.5%",
                  },
                  {
                    service: "Payment Gateway",
                    status: "Operational",
                    uptime: "99.8%",
                  },
                  {
                    service: "SMS Service",
                    status: "Degraded",
                    uptime: "95.0%",
                  },
                ].map((s) => (
                  <div
                    key={s.service}
                    className="flex justify-between items-center py-2 border-b border-gov-border last:border-0"
                  >
                    <span className="text-sm font-medium">{s.service}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gov-muted">{s.uptime}</span>
                      <StatusBadge
                        status={
                          s.status === "Operational" ? "Active" : "Pending"
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
            <SectionCard title="Quick Admin Actions">
              <div className="space-y-2">
                {[
                  "Clear Cache",
                  "Force Sync Returns",
                  "Export User Data",
                  "Send Bulk Notifications",
                  "Generate Reports",
                ].map((action) => (
                  <button
                    type="button"
                    key={action}
                    onClick={() => toast.success(`${action} triggered (mock)`)}
                    className="w-full text-left text-xs p-2 border border-gov-border rounded hover:bg-gov-light text-gov-accent font-medium transition-colors"
                  >
                    ▸ {action}
                  </button>
                ))}
              </div>
            </SectionCard>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
