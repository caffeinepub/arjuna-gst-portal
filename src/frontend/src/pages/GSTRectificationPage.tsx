import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Scale } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";

const mockApplications = [
  {
    id: "RFA001",
    type: "Rectification",
    orderNo: "ORD/DRC-01/2024/00123",
    orderDate: "2024-05-10",
    status: "Filed",
    arn: "AA07082400056789",
    filedDate: "2024-06-01",
  },
  {
    id: "APL001",
    type: "Appeal",
    orderNo: "ORD/ADT-01/2024/00045",
    orderDate: "2024-03-15",
    status: "Pending",
    arn: "AA07052400034567",
    filedDate: "2024-04-10",
  },
];

export default function GSTRectificationPage() {
  const [form, setForm] = useState({
    orderNo: "",
    orderDate: "",
    period: "",
    grounds: "",
    errorDesc: "",
    rectifiedPosition: "",
  });
  const [appealForm, setAppealForm] = useState({
    orderNo: "",
    orderDate: "",
    groundsOfAppeal: "",
    reliefSought: "",
    preDeposit: "",
    preDepositMode: "Cash Ledger",
  });

  const handleRectification = () => {
    if (!form.orderNo || !form.grounds || !form.errorDesc) {
      toast.error("Please fill all required fields");
      return;
    }
    toast.success(
      `Rectification application (RFA-01) submitted! ARN: AA07${Math.random().toString().slice(2, 10)}`,
    );
    setForm({
      orderNo: "",
      orderDate: "",
      period: "",
      grounds: "",
      errorDesc: "",
      rectifiedPosition: "",
    });
  };

  const handleAppeal = () => {
    if (!appealForm.orderNo || !appealForm.groundsOfAppeal) {
      toast.error("Please fill all required fields");
      return;
    }
    toast.success(
      `Appeal application (APL-01) submitted! ARN: AA07${Math.random().toString().slice(2, 10)}`,
    );
    setAppealForm({
      orderNo: "",
      orderDate: "",
      groundsOfAppeal: "",
      reliefSought: "",
      preDeposit: "",
      preDepositMode: "Cash Ledger",
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="Rectification & Appeals"
        subtitle="File rectification applications (RFA-01) or appeals (APL-01) against GST assessment orders"
        icon={<Scale size={20} />}
      />

      <Tabs defaultValue="rectification">
        <TabsList className="mb-4 bg-gov-light border border-gov-border">
          <TabsTrigger
            value="rectification"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="rectification.rectification_tab"
          >
            Rectification (RFA-01)
          </TabsTrigger>
          <TabsTrigger
            value="appeal"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="rectification.appeal_tab"
          >
            Appeal (APL-01)
          </TabsTrigger>
          <TabsTrigger
            value="status"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="rectification.status_tab"
          >
            Application Status
          </TabsTrigger>
        </TabsList>

        <TabsContent value="rectification">
          <SectionCard title="Rectification Application (RFA-01)">
            <div className="bg-blue-50 border border-blue-200 rounded p-3 text-xs text-blue-700 mb-4">
              <strong>Note:</strong> Rectification application can be filed for
              apparent errors on the face of the record in an order. The
              original order must be available to file this application.
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  className="text-xs font-semibold text-gov-text block mb-1"
                  htmlFor="gstrec-1-order-number"
                >
                  Order Number <span className="text-red-500">*</span>
                </label>
                <input
                  id="gstrec-1-order-number"
                  value={form.orderNo}
                  onChange={(e) =>
                    setForm({ ...form, orderNo: e.target.value })
                  }
                  placeholder="e.g., ORD/DRC-01/2024/00123"
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="rectification.order_no_input"
                />
              </div>
              <div>
                <label
                  htmlFor="gstrec-1-order-date"
                  className="text-xs font-semibold text-gov-text block mb-1"
                >
                  Order Date
                </label>
                <input
                  id="gstrec-1-order-date"
                  type="date"
                  value={form.orderDate}
                  onChange={(e) =>
                    setForm({ ...form, orderDate: e.target.value })
                  }
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="rectification.order_date_input"
                />
              </div>
              <div>
                <label
                  htmlFor="gstrec-2-tax-period"
                  className="text-xs font-semibold text-gov-text block mb-1"
                >
                  Tax Period
                </label>
                <input
                  id="gstrec-2-tax-period"
                  value={form.period}
                  onChange={(e) => setForm({ ...form, period: e.target.value })}
                  placeholder="e.g., Apr 2024"
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="rectification.period_input"
                />
              </div>
              <div>
                <label
                  className="text-xs font-semibold text-gov-text block mb-1"
                  htmlFor="gstrec-2-grounds-of-rectifica"
                >
                  Grounds of Rectification{" "}
                  <span className="text-red-500">*</span>
                </label>
                <select
                  id="gstrec-2-grounds-of-rectifica"
                  value={form.grounds}
                  onChange={(e) =>
                    setForm({ ...form, grounds: e.target.value })
                  }
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="rectification.grounds_select"
                >
                  <option value="">-- Select --</option>
                  <option>Arithmetical error in the order</option>
                  <option>Error in computation</option>
                  <option>Incorrect rate applied</option>
                  <option>Credit/debit not accounted</option>
                  <option>Other apparent error on face of record</option>
                </select>
              </div>
              <div className="col-span-2">
                <label
                  className="text-xs font-semibold text-gov-text block mb-1"
                  htmlFor="gstrec-3-description-of-error"
                >
                  Description of Error <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="gstrec-3-description-of-error"
                  value={form.errorDesc}
                  onChange={(e) =>
                    setForm({ ...form, errorDesc: e.target.value })
                  }
                  placeholder="Clearly describe the error in the original order..."
                  rows={3}
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm resize-none"
                  data-ocid="rectification.error_desc_textarea"
                />
              </div>
              <div className="col-span-2">
                <label
                  htmlFor="gstrec-3-rectified-position-s"
                  className="text-xs font-semibold text-gov-text block mb-1"
                >
                  Rectified Position Sought
                </label>
                <textarea
                  id="gstrec-3-rectified-position-s"
                  value={form.rectifiedPosition}
                  onChange={(e) =>
                    setForm({ ...form, rectifiedPosition: e.target.value })
                  }
                  placeholder="What should the correct order state..."
                  rows={3}
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm resize-none"
                  data-ocid="rectification.rectified_position_textarea"
                />
              </div>
            </div>
            <Button
              onClick={handleRectification}
              className="mt-4 bg-gov-teal text-white text-sm"
              data-ocid="rectification.submit_button"
            >
              Submit Rectification Application
            </Button>
          </SectionCard>
        </TabsContent>

        <TabsContent value="appeal">
          <SectionCard title="Appeal Application (APL-01)">
            <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs text-yellow-700 mb-4">
              <strong>Important:</strong> Appeal should be filed within 3 months
              from the date of communication of the order. Pre-deposit of 10% of
              the disputed tax amount (in Cash Ledger) is mandatory.
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  className="text-xs font-semibold text-gov-text block mb-1"
                  htmlFor="gstrec-4-order-number-appeale"
                >
                  Order Number Appealed Against{" "}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  id="gstrec-4-order-number-appeale"
                  value={appealForm.orderNo}
                  onChange={(e) =>
                    setAppealForm({ ...appealForm, orderNo: e.target.value })
                  }
                  placeholder="Order number"
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="rectification.appeal_order_input"
                />
              </div>
              <div>
                <label
                  htmlFor="gstrec-4-date-of-order"
                  className="text-xs font-semibold text-gov-text block mb-1"
                >
                  Date of Order
                </label>
                <input
                  id="gstrec-4-date-of-order"
                  type="date"
                  value={appealForm.orderDate}
                  onChange={(e) =>
                    setAppealForm({ ...appealForm, orderDate: e.target.value })
                  }
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="rectification.appeal_date_input"
                />
              </div>
              <div className="col-span-2">
                <label
                  className="text-xs font-semibold text-gov-text block mb-1"
                  htmlFor="gstrec-5-grounds-of-appeal"
                >
                  Grounds of Appeal <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="gstrec-5-grounds-of-appeal"
                  value={appealForm.groundsOfAppeal}
                  onChange={(e) =>
                    setAppealForm({
                      ...appealForm,
                      groundsOfAppeal: e.target.value,
                    })
                  }
                  placeholder="State grounds for appeal clearly and concisely..."
                  rows={4}
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm resize-none"
                  data-ocid="rectification.grounds_textarea"
                />
              </div>
              <div className="col-span-2">
                <label
                  htmlFor="gstrec-5-relief-sought"
                  className="text-xs font-semibold text-gov-text block mb-1"
                >
                  Relief Sought
                </label>
                <textarea
                  id="gstrec-5-relief-sought"
                  value={appealForm.reliefSought}
                  onChange={(e) =>
                    setAppealForm({
                      ...appealForm,
                      reliefSought: e.target.value,
                    })
                  }
                  placeholder="Specify the relief/modification in the order sought..."
                  rows={2}
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm resize-none"
                  data-ocid="rectification.relief_textarea"
                />
              </div>
              <div>
                <label
                  htmlFor="gstrec-6-pre-deposit-amount-1"
                  className="text-xs font-semibold text-gov-text block mb-1"
                >
                  Pre-deposit Amount (₹) - 10% of disputed tax
                </label>
                <input
                  id="gstrec-6-pre-deposit-amount-1"
                  type="number"
                  value={appealForm.preDeposit}
                  onChange={(e) =>
                    setAppealForm({ ...appealForm, preDeposit: e.target.value })
                  }
                  placeholder="e.g., 45000"
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="rectification.predeposit_input"
                />
              </div>
              <div>
                <label
                  htmlFor="gstrec-7-mode-of-pre-deposit"
                  className="text-xs font-semibold text-gov-text block mb-1"
                >
                  Mode of Pre-deposit Payment
                </label>
                <select
                  id="gstrec-7-mode-of-pre-deposit"
                  value={appealForm.preDepositMode}
                  onChange={(e) =>
                    setAppealForm({
                      ...appealForm,
                      preDepositMode: e.target.value,
                    })
                  }
                  className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                  data-ocid="rectification.payment_mode_select"
                >
                  <option>Electronic Cash Ledger</option>
                  <option>Electronic Credit Ledger</option>
                </select>
              </div>
            </div>
            <Button
              onClick={handleAppeal}
              className="mt-4 bg-gov-teal text-white text-sm"
              data-ocid="rectification.appeal_submit_button"
            >
              Submit Appeal Application
            </Button>
          </SectionCard>
        </TabsContent>

        <TabsContent value="status">
          <SectionCard title="Application Status">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Application ID</th>
                  <th>Type</th>
                  <th>Order No.</th>
                  <th>Order Date</th>
                  <th>Filed Date</th>
                  <th>ARN</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {mockApplications.map((app, idx) => (
                  <tr key={app.id} data-ocid={`rectification.item.${idx + 1}`}>
                    <td className="font-mono text-xs">{app.id}</td>
                    <td>
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded font-medium ${app.type === "Rectification" ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"}`}
                      >
                        {app.type}
                      </span>
                    </td>
                    <td className="text-xs">{app.orderNo}</td>
                    <td>{app.orderDate}</td>
                    <td>{app.filedDate}</td>
                    <td className="font-mono text-xs text-gov-accent">
                      {app.arn}
                    </td>
                    <td>
                      <StatusBadge status={app.status} />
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
