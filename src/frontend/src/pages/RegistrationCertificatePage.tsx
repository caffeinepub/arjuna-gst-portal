import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

export default function RegistrationCertificatePage() {
  const regData = {
    gstin: "29AABCT1332L1ZD",
    legalName: "Test Taxpayer Private Limited",
    tradeName: "Test Taxpayer",
    pan: "AABCT1332L",
    regDate: "01/04/2021",
    type: "Regular",
    state: "Karnataka",
    address: "123, Industrial Area, Bengaluru - 560001",
    status: "Active",
    constitution: "Private Limited Company",
    email: "taxpayer@test.com",
    mobile: "9876543210",
    jurisdictionType: "State",
    jurisdiction: "BELGAUM COMMISSIONERATE",
    natureOfBusiness: ["Manufacturer", "Wholesaler / Distributor / Supplier"],
    goods: [
      { hsn: "8471", desc: "Automatic Data Processing Machines" },
      { hsn: "8517", desc: "Telephone Sets" },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="GST Registration Certificate"
          subtitle="View and download your GST Certificate of Registration"
        />

        <div className="flex justify-end gap-3 mb-4">
          <button
            type="button"
            onClick={() =>
              toast.success("Certificate downloaded as PDF (mock)")
            }
            className="bg-gov-navy text-white text-sm px-4 py-2 rounded flex items-center gap-2"
          >
            ⇩ Download PDF
          </button>
          <button
            type="button"
            onClick={() => toast.success("Sent to registered email (mock)")}
            className="border border-gov-navy text-gov-navy text-sm px-4 py-2 rounded"
          >
            Send to Email
          </button>
        </div>

        {/* Certificate */}
        <div className="bg-white border-2 border-gray-300 rounded shadow-lg">
          {/* Header */}
          <div className="bg-gov-navy text-white text-center py-4 px-6">
            <div className="text-xs uppercase tracking-widest text-gray-300">
              Government of India
            </div>
            <div className="text-xl font-bold mt-1">
              GST REGISTRATION CERTIFICATE
            </div>
            <div className="text-sm text-gray-300 mt-0.5">
              Goods and Services Tax Network
            </div>
          </div>

          {/* Form Header */}
          <div className="bg-gov-light px-6 py-3 border-b border-gray-300">
            <div className="flex justify-between">
              <div className="text-sm">
                <span className="font-semibold">Form REG-06</span> | Certificate
                of Registration
              </div>
              <div className="text-sm font-bold text-gov-navy">
                GSTIN: {regData.gstin}
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Registration Details */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {[
                ["Legal Name of Business", regData.legalName],
                ["Trade Name (if any)", regData.tradeName],
                ["GSTIN", regData.gstin],
                ["PAN", regData.pan],
                ["Registration Date", regData.regDate],
                ["Type of Taxpayer", regData.type],
                ["Constitution of Business", regData.constitution],
                ["Status", regData.status],
              ].map(([label, val]) => (
                <div key={label} className="flex gap-2">
                  <span className="text-xs text-gray-500 min-w-48">
                    {label}:
                  </span>
                  <span
                    className={`text-sm font-medium ${label === "Status" ? "text-green-600" : "text-gray-800"}`}
                  >
                    {val}
                  </span>
                </div>
              ))}
            </div>

            <hr className="border-gray-200" />

            {/* Address */}
            <div>
              <div className="text-xs font-semibold text-gov-navy uppercase tracking-wide mb-2">
                Principal Place of Business
              </div>
              <div className="text-sm">{regData.address}</div>
              <div className="text-sm text-gray-600">
                State: {regData.state}
              </div>
            </div>

            <hr className="border-gray-200" />

            {/* Jurisdiction */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-gray-500">Jurisdiction Type</div>
                <div className="text-sm font-medium">
                  {regData.jurisdictionType}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500">Jurisdiction</div>
                <div className="text-sm font-medium">
                  {regData.jurisdiction}
                </div>
              </div>
            </div>

            <hr className="border-gray-200" />

            {/* Nature of Business */}
            <div>
              <div className="text-xs font-semibold text-gov-navy uppercase tracking-wide mb-2">
                Nature of Business Activities
              </div>
              <div className="flex gap-2 flex-wrap">
                {regData.natureOfBusiness.map((n) => (
                  <span
                    key={n}
                    className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>

            <hr className="border-gray-200" />

            {/* Goods/Services */}
            <div>
              <div className="text-xs font-semibold text-gov-navy uppercase tracking-wide mb-2">
                Goods/Services Supplied
              </div>
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-gov-light">
                    <th className="border border-gray-300 px-3 py-2 text-left">
                      HSN/SAC Code
                    </th>
                    <th className="border border-gray-300 px-3 py-2 text-left">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {regData.goods.map((g) => (
                    <tr key={g.hsn}>
                      <td className="border border-gray-200 px-3 py-2 font-mono">
                        {g.hsn}
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        {g.desc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 border-t border-gray-300 px-6 py-3 flex justify-between items-center">
            <div className="text-xs text-gray-500">
              This is a computer generated Certificate. No signature required.
            </div>
            <div className="text-xs text-gray-500">
              Valid as on: {new Date().toLocaleDateString("en-IN")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
