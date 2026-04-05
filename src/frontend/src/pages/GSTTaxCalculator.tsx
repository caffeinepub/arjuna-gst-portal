import { Calculator } from "lucide-react";
import { useState } from "react";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";

const GST_RATES = [0, 0.1, 0.25, 1, 1.5, 3, 5, 6, 7.5, 12, 18, 28];

export default function GSTTaxCalculator() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState(18);
  const [cess, setCess] = useState("");
  const [supplyType, setSupplyType] = useState<"intrastate" | "interstate">(
    "intrastate",
  );
  const [inclusive, setInclusive] = useState(false);

  const parseAmount = Number.parseFloat(amount) || 0;
  const parseCess = Number.parseFloat(cess) || 0;

  let baseAmount = parseAmount;
  if (inclusive && parseAmount > 0) {
    baseAmount = parseAmount / (1 + rate / 100 + parseCess / 100);
  }

  const totalGST = (baseAmount * rate) / 100;
  const cessAmount = (baseAmount * parseCess) / 100;
  const cgst = supplyType === "intrastate" ? totalGST / 2 : 0;
  const sgst = supplyType === "intrastate" ? totalGST / 2 : 0;
  const igst = supplyType === "interstate" ? totalGST : 0;
  const finalAmount = baseAmount + totalGST + cessAmount;

  const fmt = (n: number) => n.toFixed(2);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="GST Tax Calculator"
        subtitle="Calculate GST for intrastate and interstate supplies with real-time breakdown"
        icon={<Calculator size={20} />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Calculator Inputs">
          <div className="space-y-4">
            <div>
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="gsttax-1-amount"
              >
                Amount (₹) <span className="text-red-500">*</span>
              </label>
              <input
                id="gsttax-1-amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="calc.amount_input"
              />
            </div>
            <div>
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="gsttax-2-supply-type"
              >
                Supply Type <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-4">
                {[
                  { value: "intrastate", label: "Intrastate (CGST+SGST)" },
                  { value: "interstate", label: "Interstate (IGST)" },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2 cursor-pointer text-sm"
                  >
                    <input
                      type="radio"
                      name="supplyType"
                      value={opt.value}
                      checked={supplyType === opt.value}
                      onChange={() =>
                        setSupplyType(opt.value as "intrastate" | "interstate")
                      }
                      data-ocid={`calc.${opt.value}_radio`}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label
                htmlFor="gsttax-2-supply-type"
                className="text-xs font-semibold text-gov-text block mb-1"
              >
                GST Rate <span className="text-red-500">*</span>
              </label>
              <select
                id="gsttax-2-supply-type"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="calc.rate_select"
              >
                {GST_RATES.map((r) => (
                  <option key={r} value={r}>
                    {r}%
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                className="text-xs font-semibold text-gov-text block mb-1"
                htmlFor="gsttax-3-cess-rate"
              >
                Cess Rate (%){" "}
                <span className="text-gov-muted font-normal">(Optional)</span>
              </label>
              <input
                id="gsttax-3-cess-rate"
                type="number"
                value={cess}
                onChange={(e) => setCess(e.target.value)}
                placeholder="0"
                className="w-full border border-gov-border rounded px-3 py-2 text-sm"
                data-ocid="calc.cess_input"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="inclusive"
                checked={inclusive}
                onChange={(e) => setInclusive(e.target.checked)}
                data-ocid="calc.inclusive_checkbox"
              />
              <label
                htmlFor="inclusive"
                className="text-xs font-semibold text-gov-text cursor-pointer"
              >
                Amount is inclusive of GST (Reverse Calculation)
              </label>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Tax Breakdown">
          {parseAmount > 0 ? (
            <div className="space-y-2">
              <div className="bg-gov-light rounded p-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gov-muted">
                    Base Amount (Taxable Value)
                  </span>
                  <span className="font-bold text-gov-navy">
                    ₹{fmt(baseAmount)}
                  </span>
                </div>
              </div>
              {supplyType === "intrastate" ? (
                <>
                  <div className="flex justify-between text-sm px-1">
                    <span className="text-gov-muted">CGST @ {rate / 2}%</span>
                    <span className="font-medium">₹{fmt(cgst)}</span>
                  </div>
                  <div className="flex justify-between text-sm px-1">
                    <span className="text-gov-muted">SGST @ {rate / 2}%</span>
                    <span className="font-medium">₹{fmt(sgst)}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between text-sm px-1">
                  <span className="text-gov-muted">IGST @ {rate}%</span>
                  <span className="font-medium">₹{fmt(igst)}</span>
                </div>
              )}
              {cessAmount > 0 && (
                <div className="flex justify-between text-sm px-1">
                  <span className="text-gov-muted">Cess @ {parseCess}%</span>
                  <span className="font-medium">₹{fmt(cessAmount)}</span>
                </div>
              )}
              <div className="border-t border-gov-border pt-2">
                <div className="flex justify-between text-sm px-1">
                  <span className="text-gov-muted">Total GST Amount</span>
                  <span className="font-semibold text-gov-accent">
                    ₹{fmt(totalGST)}
                  </span>
                </div>
              </div>
              <div className="bg-gov-teal/10 rounded p-3 flex justify-between">
                <span className="font-semibold text-gov-navy">
                  Total Invoice Amount
                </span>
                <span className="text-xl font-bold text-gov-teal">
                  ₹{fmt(finalAmount)}
                </span>
              </div>
            </div>
          ) : (
            <div
              className="text-center py-8 text-gov-muted text-sm"
              data-ocid="calc.empty_state"
            >
              Enter an amount to see the tax breakdown
            </div>
          )}
        </SectionCard>
      </div>

      <SectionCard title="Quick Reference - GST Rate Table" className="mt-6">
        <table className="gov-table">
          <thead>
            <tr>
              <th>GST Rate</th>
              <th>Taxable Value</th>
              <th>CGST</th>
              <th>SGST</th>
              <th>IGST</th>
              <th>Total Tax</th>
              <th>Invoice Value</th>
            </tr>
          </thead>
          <tbody>
            {GST_RATES.map((r) => {
              const base = parseAmount || 10000;
              const tax = (base * r) / 100;
              return (
                <tr key={r} className={r === rate ? "bg-yellow-50" : ""}>
                  <td className="font-semibold">{r}%</td>
                  <td>₹{base.toLocaleString()}</td>
                  <td>
                    {supplyType === "intrastate" ? `₹${fmt(tax / 2)}` : "-"}
                  </td>
                  <td>
                    {supplyType === "intrastate" ? `₹${fmt(tax / 2)}` : "-"}
                  </td>
                  <td>{supplyType === "interstate" ? `₹${fmt(tax)}` : "-"}</td>
                  <td className="font-medium text-gov-accent">₹{fmt(tax)}</td>
                  <td className="font-bold">
                    ₹{(base + tax).toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}
