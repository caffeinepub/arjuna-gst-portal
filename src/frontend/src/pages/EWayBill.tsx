import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Edit2, Plus, Truck, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { stateCodes } from "../data/constants";
import {
  type EWayBill as EWayBillType,
  useEWayBillStore,
} from "../stores/ewayBillStore";

const defaultForm = {
  supplierGSTIN: "",
  supplierName: "",
  recipientGSTIN: "",
  recipientName: "",
  fromState: "",
  toState: "",
  goods: "",
  hsn: "",
  value: "",
  taxableValue: "",
  vehicleNumber: "",
  vehicleType: "Regular",
  transporter: "",
  transporterId: "",
  distance: "",
  validUpto: "",
  status: "Active",
};

export default function EWayBill() {
  const { ewayBills, generateEWB, cancelEWB, updateVehicle } =
    useEWayBillStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(defaultForm);
  const [selected, setSelected] = useState<EWayBillType | null>(null);
  const [vehicleUpdate, setVehicleUpdate] = useState("");
  const [showVehicleModal, setShowVehicleModal] = useState(false);

  const handleGenerate = () => {
    if (!form.supplierGSTIN || !form.goods || !form.vehicleNumber) {
      toast.error("Please fill all required fields");
      return;
    }
    const validDate = new Date();
    validDate.setDate(validDate.getDate() + 3);
    generateEWB({
      ...form,
      value: Number.parseFloat(form.value) || 0,
      taxableValue: Number.parseFloat(form.taxableValue) || 0,
      distance: Number.parseInt(form.distance) || 0,
      date: new Date().toISOString().split("T")[0],
      validUpto: validDate.toISOString().split("T")[0],
    });
    toast.success("E-Way Bill generated successfully!");
    setShowForm(false);
    setForm(defaultForm);
  };

  const handleCancel = (id: string, ewbNum: string) => {
    cancelEWB(id);
    toast.success(`E-Way Bill ${ewbNum} cancelled`);
  };

  const handleVehicleUpdate = () => {
    if (selected && vehicleUpdate) {
      updateVehicle(selected.id, vehicleUpdate);
      toast.success("Vehicle number updated");
      setShowVehicleModal(false);
      setVehicleUpdate("");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="e-Way Bill System"
        subtitle="Generate, cancel, and manage electronic way bills"
        icon={<Truck size={20} />}
        action={
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-gov-accent text-white text-sm"
            data-ocid="eway.generate_button"
          >
            <Plus size={16} className="mr-1" /> Generate e-Way Bill
          </Button>
        }
      />

      {showForm && (
        <SectionCard title="Generate New e-Way Bill" className="mb-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { key: "supplierGSTIN", label: "Supplier GSTIN *", mono: true },
              { key: "supplierName", label: "Supplier Name" },
              { key: "recipientGSTIN", label: "Recipient GSTIN" },
              { key: "recipientName", label: "Recipient Name" },
              { key: "goods", label: "Goods Description *" },
              { key: "hsn", label: "HSN Code" },
              { key: "value", label: "Invoice Value (₹) *", type: "number" },
              {
                key: "taxableValue",
                label: "Taxable Value (₹)",
                type: "number",
              },
              { key: "vehicleNumber", label: "Vehicle Number *" },
              { key: "transporter", label: "Transporter Name" },
              { key: "transporterId", label: "Transporter GSTIN" },
              { key: "distance", label: "Distance (KM)", type: "number" },
            ].map((f) => (
              <div key={f.key}>
                <Label className="text-xs font-medium">{f.label}</Label>
                <Input
                  value={form[f.key as keyof typeof form]}
                  onChange={(e) =>
                    setForm({ ...form, [f.key]: e.target.value })
                  }
                  type={f.type || "text"}
                  className={`mt-1 text-sm ${f.mono ? "font-mono uppercase" : ""}`}
                  data-ocid={`eway.${f.key}_input`}
                />
              </div>
            ))}
            <div>
              <Label className="text-xs font-medium">From State *</Label>
              <select
                value={form.fromState}
                onChange={(e) =>
                  setForm({ ...form, fromState: e.target.value })
                }
                className="mt-1 w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="eway.from_state_select"
              >
                <option value="">Select State</option>
                {stateCodes.map((s) => (
                  <option key={s.code} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label className="text-xs font-medium">To State *</Label>
              <select
                value={form.toState}
                onChange={(e) => setForm({ ...form, toState: e.target.value })}
                className="mt-1 w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="eway.to_state_select"
              >
                <option value="">Select State</option>
                {stateCodes.map((s) => (
                  <option key={s.code} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button
              onClick={handleGenerate}
              className="bg-gov-teal text-white"
              data-ocid="eway.submit_button"
            >
              Generate
            </Button>
            <Button
              onClick={() => setShowForm(false)}
              variant="outline"
              data-ocid="eway.cancel_button"
            >
              Cancel
            </Button>
          </div>
        </SectionCard>
      )}

      {/* EWB List */}
      <SectionCard title={`e-Way Bills (${ewayBills.length})`}>
        <table className="gov-table">
          <thead>
            <tr>
              <th>EWB No.</th>
              <th>Date</th>
              <th>From-To</th>
              <th>Goods</th>
              <th>Value</th>
              <th>Vehicle</th>
              <th>Valid Upto</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {ewayBills.map((ewb, idx) => (
              <tr key={ewb.id} data-ocid={`eway.item.${idx + 1}`}>
                <td className="font-mono text-xs text-gov-accent">
                  {ewb.ewbNumber}
                </td>
                <td>{ewb.date}</td>
                <td className="text-xs">
                  {ewb.fromState} → {ewb.toState}
                </td>
                <td className="text-xs">{ewb.goods}</td>
                <td>₹{ewb.value.toLocaleString()}</td>
                <td className="font-mono text-xs">{ewb.vehicleNumber}</td>
                <td
                  className={
                    new Date(ewb.validUpto) < new Date() &&
                    ewb.status === "Active"
                      ? "text-red-600 font-medium"
                      : ""
                  }
                >
                  {ewb.validUpto}
                </td>
                <td>
                  <StatusBadge status={ewb.status} />
                </td>
                <td>
                  <div className="flex gap-1">
                    {ewb.status === "Active" && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setSelected(ewb);
                            setShowVehicleModal(true);
                          }}
                          className="text-xs text-blue-600 hover:underline flex items-center gap-0.5"
                          data-ocid={`eway.update_vehicle_button.${idx + 1}`}
                        >
                          <Edit2 size={11} /> Update Vehicle
                        </button>
                        <span className="text-gov-muted">|</span>
                        <button
                          type="button"
                          onClick={() => handleCancel(ewb.id, ewb.ewbNumber)}
                          className="text-xs text-red-500 hover:underline flex items-center gap-0.5"
                          data-ocid={`eway.cancel_button.${idx + 1}`}
                        >
                          <X size={11} /> Cancel
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>

      {/* Vehicle Update Modal */}
      <Dialog open={showVehicleModal} onOpenChange={setShowVehicleModal}>
        <DialogContent data-ocid="eway.dialog">
          <DialogHeader>
            <DialogTitle className="text-gov-navy text-sm">
              Update Vehicle - EWB {selected?.ewbNumber}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label className="text-xs">New Vehicle Number</Label>
              <Input
                value={vehicleUpdate}
                onChange={(e) => setVehicleUpdate(e.target.value.toUpperCase())}
                placeholder="e.g. DL01AB1234"
                className="mt-1 font-mono"
                data-ocid="eway.vehicle_input"
              />
            </div>
            <div className="flex gap-3">
              <Button
                onClick={handleVehicleUpdate}
                className="bg-gov-accent text-white text-sm"
                data-ocid="eway.confirm_vehicle_button"
              >
                Update
              </Button>
              <Button
                onClick={() => setShowVehicleModal(false)}
                variant="outline"
                className="text-sm"
                data-ocid="eway.cancel_vehicle_button"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
