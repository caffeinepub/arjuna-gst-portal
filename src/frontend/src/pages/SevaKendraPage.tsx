import { useState } from "react";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

const centersByState: Record<
  string,
  { name: string; addr: string; phone: string; hours: string }[]
> = {
  Maharashtra: [
    {
      name: "GST Seva Kendra Mumbai",
      addr: "Aaykar Bhavan, M.K. Marg, Churchgate, Mumbai - 400020",
      phone: "022-22842261",
      hours: "Mon-Fri: 9:30 AM to 6:00 PM",
    },
    {
      name: "GST Seva Kendra Pune",
      addr: "GST Bhavan, 3rd Floor, Sadhu Waswani Chowk, Pune - 411001",
      phone: "020-26051234",
      hours: "Mon-Fri: 9:30 AM to 5:30 PM",
    },
  ],
  Delhi: [
    {
      name: "GST Seva Kendra Delhi (Central)",
      addr: "CR Building, IP Estate, New Delhi - 110002",
      phone: "011-23370258",
      hours: "Mon-Fri: 9:00 AM to 5:30 PM",
    },
  ],
  Karnataka: [
    {
      name: "GST Seva Kendra Bengaluru",
      addr: "1st Floor, Kendriya Sadhan, Palace Road, Bengaluru - 560001",
      phone: "080-22261876",
      hours: "Mon-Fri: 9:30 AM to 5:30 PM",
    },
  ],
};

export default function SevaKendraPage() {
  const [selectedState, setSelectedState] = useState("Maharashtra");
  const centers = centersByState[selectedState] || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="GST Seva Kendra"
          subtitle="Find your nearest GST help center and facilitation center"
        />

        <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-4 text-sm text-blue-700">
          GST Seva Kendra centers provide in-person assistance for GST
          registration, return filing, refunds, and other GST-related queries.
          National helpline: <strong>1800-103-4786</strong> (Toll Free)
        </div>

        <div className="mb-4 flex gap-3 items-center">
          <label
            htmlFor="state-select"
            className="text-sm font-medium text-gray-700"
          >
            Select State:
          </label>
          <select
            id="state-select"
            className="border border-gray-300 rounded px-3 py-2 text-sm"
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
          >
            {Object.keys(centersByState).map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {centers.map((c) => (
            <div
              key={c.name}
              className="bg-white border border-gray-200 rounded shadow-sm p-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gov-navy rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  GST
                </div>
                <div>
                  <div className="font-semibold text-gov-navy">{c.name}</div>
                  <div className="text-xs text-gray-600 mt-1">{c.addr}</div>
                  <div className="mt-2 space-y-1">
                    <div className="text-xs">
                      <span className="text-gray-500">Phone:</span>{" "}
                      <a href={`tel:${c.phone}`} className="text-blue-600">
                        {c.phone}
                      </a>
                    </div>
                    <div className="text-xs">
                      <span className="text-gray-500">Hours:</span> {c.hours}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="mt-3 text-xs bg-gov-navy text-white px-3 py-1.5 rounded"
                  >
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-white border border-gray-200 rounded shadow-sm p-4">
          <h3 className="font-semibold text-gov-navy mb-3">
            Services Available at GST Seva Kendra
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              "New GST Registration assistance",
              "Return filing help (GSTR-1, 3B, 9)",
              "Payment challan creation",
              "Refund application guidance",
              "E-Way Bill generation",
              "Amendment of registration",
              "Notice reply assistance",
              "ITC reconciliation help",
              "GST training and awareness",
            ].map((s) => (
              <div
                key={s}
                className="flex items-center gap-2 text-sm text-gray-700"
              >
                <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs">
                  ✓
                </span>
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
