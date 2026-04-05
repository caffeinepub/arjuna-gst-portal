import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

export default function AppealPage() {
  const [form, setForm] = useState({
    appealType: "APL-01",
    orderNo: "",
    orderDate: "",
    demandAmt: "",
    preDepositAmt: "",
    groundsOfAppeal: "",
    reliefSought: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const pendingAppeals = [
    {
      id: "APL-2024-001",
      type: "APL-01",
      orderNo: "OIO-2023-001",
      filed: "2024-01-10",
      status: "Under Review",
      forum: "Appellate Authority",
    },
    {
      id: "APL-2024-002",
      type: "APL-02",
      orderNo: "OIA-2023-005",
      filed: "2024-02-15",
      status: "Admitted",
      forum: "GST Tribunal",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="Appeals & Revision"
          subtitle="File appeals against GST orders (APL-01, APL-02)"
        />

        {/* Existing Appeals */}
        <div className="bg-white border border-gray-200 rounded shadow-sm mb-4">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
            My Appeals
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gov-light">
                {[
                  "Appeal ID",
                  "Type",
                  "Order No",
                  "Filed Date",
                  "Forum",
                  "Status",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="border border-gray-300 px-3 py-2 text-left"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pendingAppeals.map((a) => (
                <tr
                  key={a.id}
                  className={
                    pendingAppeals.indexOf(a) % 2 === 0
                      ? "bg-white"
                      : "bg-gray-50"
                  }
                >
                  <td className="border border-gray-200 px-3 py-2 font-medium text-blue-700">
                    {a.id}
                  </td>
                  <td className="border border-gray-200 px-3 py-2">{a.type}</td>
                  <td className="border border-gray-200 px-3 py-2">
                    {a.orderNo}
                  </td>
                  <td className="border border-gray-200 px-3 py-2">
                    {a.filed}
                  </td>
                  <td className="border border-gray-200 px-3 py-2">
                    {a.forum}
                  </td>
                  <td className="border border-gray-200 px-3 py-2">
                    <span
                      className={`px-2 py-0.5 rounded font-medium ${
                        a.status === "Admitted"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>
                  <td className="border border-gray-200 px-3 py-2">
                    <button
                      type="button"
                      onClick={() => toast.info("View appeal details")}
                      className="text-xs text-blue-600 hover:underline"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* New Appeal Form */}
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
            File New Appeal
          </div>
          {submitted ? (
            <div className="p-6 text-center">
              <div className="text-green-600 text-4xl mb-2">✓</div>
              <div className="font-bold text-green-700 text-lg">
                Appeal Filed Successfully!
              </div>
              <div className="text-sm text-green-600 mt-2">
                Appeal ID: APL-{Date.now()} | Form: {form.appealType}
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 bg-gray-200 text-gray-700 text-sm px-4 py-2 rounded"
              >
                File Another
              </button>
            </div>
          ) : (
            <form
              className="p-4 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!form.orderNo || !form.groundsOfAppeal) {
                  toast.error("Fill all mandatory fields");
                  return;
                }
                setSubmitted(true);
                toast.success("Appeal filed!");
              }}
            >
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="appeal-type"
                    className="text-xs font-medium text-gray-700"
                  >
                    Appeal Type *
                  </label>
                  <select
                    id="appeal-type"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.appealType}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, appealType: e.target.value }))
                    }
                  >
                    <option value="APL-01">
                      APL-01 (First Appeal to Commissioner)
                    </option>
                    <option value="APL-02">
                      APL-02 (Second Appeal to Tribunal)
                    </option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="order-no"
                    className="text-xs font-medium text-gray-700"
                  >
                    Order Number *
                  </label>
                  <input
                    id="order-no"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.orderNo}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, orderNo: e.target.value }))
                    }
                    placeholder="OIO-2024-XXX"
                  />
                </div>
                <div>
                  <label
                    htmlFor="order-date"
                    className="text-xs font-medium text-gray-700"
                  >
                    Order Date *
                  </label>
                  <input
                    id="order-date"
                    type="date"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.orderDate}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, orderDate: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label
                    htmlFor="demand-amt"
                    className="text-xs font-medium text-gray-700"
                  >
                    Demand Amount (₹)
                  </label>
                  <input
                    id="demand-amt"
                    type="number"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.demandAmt}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, demandAmt: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label
                    htmlFor="pre-deposit-amt"
                    className="text-xs font-medium text-gray-700"
                  >
                    Pre-deposit Amount (₹) *
                  </label>
                  <input
                    id="pre-deposit-amt"
                    type="number"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.preDepositAmt}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, preDepositAmt: e.target.value }))
                    }
                  />
                  <p className="text-xs text-gray-400 mt-0.5">
                    Minimum 10% of disputed amount
                  </p>
                </div>
              </div>
              <div>
                <label
                  htmlFor="grounds-of-appeal"
                  className="text-xs font-medium text-gray-700"
                >
                  Grounds of Appeal *
                </label>
                <textarea
                  id="grounds-of-appeal"
                  rows={4}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm mt-1"
                  placeholder="State the grounds on which you are challenging the order..."
                  value={form.groundsOfAppeal}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, groundsOfAppeal: e.target.value }))
                  }
                />
              </div>
              <div>
                <label
                  htmlFor="relief-sought"
                  className="text-xs font-medium text-gray-700"
                >
                  Relief Sought
                </label>
                <textarea
                  id="relief-sought"
                  rows={2}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm mt-1"
                  placeholder="Specify the relief/remedy you are seeking..."
                  value={form.reliefSought}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, reliefSought: e.target.value }))
                  }
                />
              </div>
              <div className="border border-dashed border-gray-300 rounded p-3">
                <input
                  type="file"
                  id="appeal-docs"
                  className="hidden"
                  multiple
                />
                <label
                  htmlFor="appeal-docs"
                  className="text-sm text-blue-600 cursor-pointer hover:underline"
                >
                  Upload Supporting Documents (Order copy, challans, etc.)
                </label>
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-gov-navy text-white text-sm px-6 py-2 rounded"
                >
                  File Appeal
                </button>
                <button
                  type="button"
                  onClick={() => toast.success("Draft saved")}
                  className="bg-gray-200 text-gray-700 text-sm px-4 py-2 rounded"
                >
                  Save Draft
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
