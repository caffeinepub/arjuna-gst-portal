import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen } from "lucide-react";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import { useLedgerStore } from "../stores/ledgerStore";

export default function Ledger() {
  const {
    cashLedger,
    creditLedger,
    liabilityLedger,
    getCashBalance,
    getCreditBalance,
    getLiabilityBalance,
  } = useLedgerStore();

  const LedgerTable = ({
    entries,
  }: {
    entries: {
      id: string;
      date: string;
      description: string;
      credit: number;
      debit: number;
      balance: number;
    }[];
  }) => (
    <table className="gov-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Description</th>
          <th className="text-right">Credit (₹)</th>
          <th className="text-right">Debit (₹)</th>
          <th className="text-right">Balance (₹)</th>
        </tr>
      </thead>
      <tbody>
        {entries.length === 0 ? (
          <tr>
            <td
              colSpan={5}
              className="text-center py-6 text-gov-muted"
              data-ocid="ledger.empty_state"
            >
              No entries found
            </td>
          </tr>
        ) : (
          entries.map((entry, idx) => (
            <tr key={entry.id} data-ocid={`ledger.item.${idx + 1}`}>
              <td>{entry.date}</td>
              <td>{entry.description}</td>
              <td className="text-right text-green-700 font-medium">
                {entry.credit > 0 ? `₹${entry.credit.toLocaleString()}` : "-"}
              </td>
              <td className="text-right text-red-700 font-medium">
                {entry.debit > 0 ? `₹${entry.debit.toLocaleString()}` : "-"}
              </td>
              <td className="text-right font-bold">
                ₹{entry.balance.toLocaleString()}
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Electronic Ledgers"
        subtitle="View your Electronic Cash, Credit, and Liability Ledgers"
        icon={<BookOpen size={20} />}
      />

      {/* Balance Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          {
            label: "Electronic Cash Ledger",
            balance: getCashBalance(),
            color: "border-blue-300 bg-blue-50",
            text: "text-blue-700",
          },
          {
            label: "Electronic Credit Ledger",
            balance: getCreditBalance(),
            color: "border-green-300 bg-green-50",
            text: "text-green-700",
          },
          {
            label: "Electronic Liability Ledger",
            balance: getLiabilityBalance(),
            color: "border-orange-300 bg-orange-50",
            text: "text-orange-700",
          },
        ].map((l) => (
          <div
            key={l.label}
            className={`border rounded-sm p-4 ${l.color} shadow-xs`}
          >
            <p className="text-xs text-gov-muted mb-1">{l.label}</p>
            <p className={`text-2xl font-bold ${l.text}`}>
              ₹{l.balance.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <Tabs defaultValue="cash">
        <TabsList className="mb-4 bg-gov-light border border-gov-border">
          <TabsTrigger
            value="cash"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="ledger.cash.tab"
          >
            Electronic Cash Ledger
          </TabsTrigger>
          <TabsTrigger
            value="credit"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="ledger.credit.tab"
          >
            Credit Ledger
          </TabsTrigger>
          <TabsTrigger
            value="liability"
            className="text-xs data-[state=active]:bg-gov-teal data-[state=active]:text-white"
            data-ocid="ledger.liability.tab"
          >
            Liability Ledger
          </TabsTrigger>
        </TabsList>
        <TabsContent value="cash">
          <SectionCard title="Electronic Cash Ledger - Transactions">
            <LedgerTable entries={cashLedger} />
          </SectionCard>
        </TabsContent>
        <TabsContent value="credit">
          <SectionCard title="Electronic Credit Ledger (ITC) - Transactions">
            <LedgerTable entries={creditLedger} />
          </SectionCard>
        </TabsContent>
        <TabsContent value="liability">
          <SectionCard title="Electronic Liability Ledger - Transactions">
            <LedgerTable entries={liabilityLedger} />
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
