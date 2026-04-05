import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Calculator, HelpCircle, Phone, Search } from "lucide-react";
import { useState } from "react";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import { hsnCodes } from "../data/hsnCodes";

const faqs = [
  {
    q: "What is GST?",
    a: "GST (Goods and Services Tax) is a comprehensive indirect tax levied on the supply of goods and services across India. It replaced multiple indirect taxes previously levied by the central and state governments.",
  },
  {
    q: "Who needs to register for GST?",
    a: "Any business with annual turnover exceeding ₹20 lakhs (or ₹10 lakhs for special category states) must register for GST. Certain categories of businesses must register regardless of turnover.",
  },
  {
    q: "What is GSTIN?",
    a: "GSTIN (GST Identification Number) is a 15-digit unique identification number assigned to every GST-registered taxpayer. The first 2 digits represent the state code, followed by the 10-digit PAN.",
  },
  {
    q: "What is Input Tax Credit (ITC)?",
    a: "ITC allows businesses to reduce their tax liability by claiming credit for the GST paid on purchases. This prevents cascading effects of taxation.",
  },
  {
    q: "What is GSTR-3B?",
    a: "GSTR-3B is a monthly self-declaration that businesses file to report their summary of GST liabilities and ITC claims. It must be filed by the 20th of the following month.",
  },
  {
    q: "What is an e-Way Bill?",
    a: "An e-Way Bill (Electronic Way Bill) is a document required for the movement of goods worth more than ₹50,000. It must be generated before transportation.",
  },
  {
    q: "What is the composition scheme?",
    a: "The GST Composition Scheme allows small taxpayers with turnover up to ₹1.5 crore to pay GST at a fixed rate and file returns quarterly instead of monthly.",
  },
  {
    q: "What are the GST rates?",
    a: "GST rates are 0%, 0.1%, 0.25%, 1%, 1.5%, 3%, 5%, 6%, 7.5%, 12%, 18%, and 28%. Most goods and services fall under 5%, 12%, 18%, or 28%.",
  },
];

export default function Help() {
  const [hsnSearch, setHsnSearch] = useState("");
  const [taxAmount, setTaxAmount] = useState("");
  const [taxRate, setTaxRate] = useState("18");
  const [isInterState, setIsInterState] = useState(false);

  const hsnResults = hsnSearch
    ? hsnCodes.filter(
        (h) =>
          h.code.includes(hsnSearch) ||
          h.description.toLowerCase().includes(hsnSearch.toLowerCase()),
      )
    : hsnCodes.slice(0, 10);

  const taxable = Number.parseFloat(taxAmount) || 0;
  const rate = Number.parseFloat(taxRate) / 100;
  const totalTax = taxable * rate;
  const cgst = isInterState ? 0 : totalTax / 2;
  const sgst = isInterState ? 0 : totalTax / 2;
  const igst = isInterState ? totalTax : 0;
  const grandTotal = taxable + totalTax;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Help & Taxpayer Facilities"
        subtitle="FAQ, HSN lookup, tax calculator, and support resources"
        icon={<HelpCircle size={20} />}
      />

      <Tabs defaultValue="faq">
        <TabsList className="mb-6 bg-gov-light border border-gov-border">
          <TabsTrigger
            value="faq"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="help.faq.tab"
          >
            FAQ
          </TabsTrigger>
          <TabsTrigger
            value="hsn"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="help.hsn.tab"
          >
            HSN/SAC Lookup
          </TabsTrigger>
          <TabsTrigger
            value="calculator"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="help.calculator.tab"
          >
            Tax Calculator
          </TabsTrigger>
          <TabsTrigger
            value="contact"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="help.contact.tab"
          >
            Contact
          </TabsTrigger>
        </TabsList>

        <TabsContent value="faq">
          <SectionCard title="Frequently Asked Questions">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, faqIdx) => (
                <AccordionItem key={faq.q.slice(0, 20)} value={`faq-${faqIdx}`}>
                  <AccordionTrigger className="text-sm font-medium text-gov-navy hover:text-gov-accent text-left">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-gov-text leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </SectionCard>
        </TabsContent>

        <TabsContent value="hsn">
          <SectionCard
            title="HSN/SAC Code Lookup"
            subtitle="Search for HSN or SAC codes and applicable GST rates"
          >
            <div className="mb-4">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gov-muted"
                />
                <Input
                  value={hsnSearch}
                  onChange={(e) => setHsnSearch(e.target.value)}
                  placeholder="Search by code or description..."
                  className="pl-9"
                  data-ocid="help.hsn_search_input"
                />
              </div>
            </div>
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>GST Rate</th>
                </tr>
              </thead>
              <tbody>
                {hsnResults.map((h, idx) => (
                  <tr key={h.code} data-ocid={`help.hsn.item.${idx + 1}`}>
                    <td className="font-mono font-bold text-gov-accent">
                      {h.code}
                    </td>
                    <td>
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded font-medium ${h.type === "HSN" ? "bg-blue-100 text-blue-800" : "bg-purple-100 text-purple-800"}`}
                      >
                        {h.type}
                      </span>
                    </td>
                    <td>{h.description}</td>
                    <td className="font-bold text-gov-teal">{h.gstRate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </TabsContent>

        <TabsContent value="calculator">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SectionCard title="GST Tax Calculator">
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="calc-amount"
                    className="text-xs font-medium text-gov-text"
                  >
                    Taxable Amount (₹)
                  </label>
                  <Input
                    id="calc-amount"
                    type="number"
                    value={taxAmount}
                    onChange={(e) => setTaxAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="mt-1"
                    data-ocid="help.tax_amount_input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="calc-rate"
                    className="text-xs font-medium text-gov-text"
                  >
                    GST Rate (%)
                  </label>
                  <select
                    id="calc-rate"
                    value={taxRate}
                    onChange={(e) => setTaxRate(e.target.value)}
                    className="mt-1 w-full border border-gov-border rounded px-3 py-2 text-sm"
                    data-ocid="help.tax_rate_select"
                  >
                    {[0, 0.1, 0.25, 1, 1.5, 3, 5, 6, 7.5, 12, 18, 28].map(
                      (r) => (
                        <option key={r} value={r}>
                          {r}%
                        </option>
                      ),
                    )}
                  </select>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isInterState}
                    onChange={(e) => setIsInterState(e.target.checked)}
                  />
                  <span className="text-xs">Inter-State Supply (IGST)</span>
                </label>
              </div>
            </SectionCard>

            {taxable > 0 && (
              <SectionCard title="Tax Breakdown">
                <div className="space-y-3">
                  {[
                    {
                      l: "Taxable Amount",
                      v: `₹${taxable.toFixed(2)}`,
                      bold: false,
                    },
                    { l: "GST Rate", v: `${taxRate}%`, bold: false },
                    ...(isInterState
                      ? [{ l: "IGST", v: `₹${igst.toFixed(2)}`, bold: false }]
                      : [
                          {
                            l: `CGST (${Number.parseFloat(taxRate) / 2}%)`,
                            v: `₹${cgst.toFixed(2)}`,
                            bold: false,
                          },
                          {
                            l: `SGST (${Number.parseFloat(taxRate) / 2}%)`,
                            v: `₹${sgst.toFixed(2)}`,
                            bold: false,
                          },
                        ]),
                    {
                      l: "Total Tax",
                      v: `₹${totalTax.toFixed(2)}`,
                      bold: true,
                    },
                    {
                      l: "Grand Total",
                      v: `₹${grandTotal.toFixed(2)}`,
                      bold: true,
                    },
                  ].map((row) => (
                    <div
                      key={row.l}
                      className={`flex justify-between py-2 border-b border-gov-border last:border-0 ${row.bold ? "border-t border-gov-navy" : ""}`}
                    >
                      <span
                        className={`text-sm ${row.bold ? "font-bold text-gov-navy" : "text-gov-muted"}`}
                      >
                        {row.l}
                      </span>
                      <span
                        className={`text-sm ${row.bold ? "font-bold text-gov-navy" : "font-medium"}`}
                      >
                        {row.v}
                      </span>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}
          </div>
        </TabsContent>

        <TabsContent value="contact">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SectionCard title="Contact Information">
              <div className="space-y-4">
                {[
                  {
                    icon: <Phone size={16} />,
                    label: "GSTN Helpdesk",
                    value: "0120-4888999",
                  },
                  {
                    icon: <BookOpen size={16} />,
                    label: "Email",
                    value: "helpdesk@gst.gov.in",
                  },
                  {
                    icon: <HelpCircle size={16} />,
                    label: "Toll Free",
                    value: "1800-103-4786",
                  },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="flex items-center gap-3 p-3 bg-gov-light rounded"
                  >
                    <div className="text-gov-teal">{c.icon}</div>
                    <div>
                      <p className="text-xs text-gov-muted">{c.label}</p>
                      <p className="text-sm font-medium text-gov-navy">
                        {c.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
            <SectionCard title="Important Links">
              <ul className="space-y-2">
                {[
                  "Official GST Portal: www.gst.gov.in",
                  "CBIC: www.cbic.gov.in",
                  "Income Tax: www.incometaxindia.gov.in",
                  "MCA: www.mca.gov.in",
                  "ICAI: www.icai.org",
                ].map((link) => (
                  <li
                    key={link}
                    className="text-xs text-gov-accent hover:underline cursor-pointer py-1 border-b border-gov-border last:border-0"
                  >
                    ▸ {link}
                  </li>
                ))}
              </ul>
            </SectionCard>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
