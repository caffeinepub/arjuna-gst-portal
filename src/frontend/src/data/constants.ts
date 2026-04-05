export const stateCodes = [
  { code: "01", name: "Jammu and Kashmir" },
  { code: "02", name: "Himachal Pradesh" },
  { code: "03", name: "Punjab" },
  { code: "04", name: "Chandigarh" },
  { code: "05", name: "Uttarakhand" },
  { code: "06", name: "Haryana" },
  { code: "07", name: "Delhi" },
  { code: "08", name: "Rajasthan" },
  { code: "09", name: "Uttar Pradesh" },
  { code: "10", name: "Bihar" },
  { code: "11", name: "Sikkim" },
  { code: "12", name: "Arunachal Pradesh" },
  { code: "13", name: "Nagaland" },
  { code: "14", name: "Manipur" },
  { code: "15", name: "Mizoram" },
  { code: "16", name: "Tripura" },
  { code: "17", name: "Meghalaya" },
  { code: "18", name: "Assam" },
  { code: "19", name: "West Bengal" },
  { code: "20", name: "Jharkhand" },
  { code: "21", name: "Odisha" },
  { code: "22", name: "Chhattisgarh" },
  { code: "23", name: "Madhya Pradesh" },
  { code: "24", name: "Gujarat" },
  { code: "25", name: "Daman and Diu" },
  { code: "26", name: "Dadra and Nagar Haveli" },
  { code: "27", name: "Maharashtra" },
  { code: "28", name: "Andhra Pradesh" },
  { code: "29", name: "Karnataka" },
  { code: "30", name: "Goa" },
  { code: "31", name: "Lakshadweep" },
  { code: "32", name: "Kerala" },
  { code: "33", name: "Tamil Nadu" },
  { code: "34", name: "Puducherry" },
  { code: "35", name: "Andaman and Nicobar Islands" },
  { code: "36", name: "Telangana" },
  { code: "37", name: "Andhra Pradesh (New)" },
  { code: "38", name: "Ladakh" },
];

export const businessTypes = [
  "Proprietorship",
  "Partnership",
  "LLP",
  "Private Limited Company",
  "Public Limited Company",
  "HUF",
  "Trust",
  "Society",
  "Cooperative",
  "Others",
];

export const gstRates = [0, 0.1, 0.25, 1, 1.5, 3, 5, 6, 7.5, 12, 18, 28];

export const returnTypes = [
  {
    value: "GSTR1",
    label: "GSTR-1 (Outward Supplies)",
    dueDate: "11th of next month",
  },
  {
    value: "GSTR3B",
    label: "GSTR-3B (Monthly Summary)",
    dueDate: "20th of next month",
  },
  { value: "GSTR9", label: "GSTR-9 (Annual Return)", dueDate: "31st December" },
  {
    value: "GSTR2A",
    label: "GSTR-2A (Auto-drafted Inward Supplies)",
    dueDate: "Auto-generated",
  },
  {
    value: "GSTR2B",
    label: "GSTR-2B (Static Monthly ITC Statement)",
    dueDate: "14th of next month",
  },
];

export const allReturnTypes = [
  ...returnTypes,
  {
    value: "GSTR4",
    label: "GSTR-4 (Composition Quarterly)",
    dueDate: "18th of month following quarter",
  },
  {
    value: "GSTR7",
    label: "GSTR-7 (TDS Return)",
    dueDate: "10th of next month",
  },
  {
    value: "GSTR8",
    label: "GSTR-8 (TCS Return)",
    dueDate: "10th of next month",
  },
  {
    value: "GSTR10",
    label: "GSTR-10 (Final Return)",
    dueDate: "Within 3 months of cancellation",
  },
  {
    value: "GSTR11",
    label: "GSTR-11 (UIN Holder)",
    dueDate: "28th of next month",
  },
  {
    value: "GSTR9C",
    label: "GSTR-9C (Reconciliation Statement)",
    dueDate: "31st December",
  },
];

export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const financialYears = [
  "2024-25",
  "2023-24",
  "2022-23",
  "2021-22",
  "2020-21",
];

export const refundGrounds = [
  "Excess balance in Cash Ledger",
  "Excess payment of Tax",
  "Export of Goods/Services (with payment of tax)",
  "Export of Goods/Services (without payment of tax/ITC accumulation)",
  "On account of supplies to SEZ unit/developer (with payment of tax)",
  "On account of supplies to SEZ unit/developer (without payment of tax)",
  "Deemed Exports",
  "Refund on account of assessment/provisional assessment/appeal/any other order",
  "Tax paid on intra-State supply which is subsequently held to be inter-State supply",
];

export const compositionRates = [
  { type: "Manufacturer", rate: 1, description: "1% of turnover in State" },
  {
    type: "Trader",
    rate: 0.5,
    description: "0.5% of turnover in State (CGST+SGST)",
  },
  {
    type: "Restaurant not serving alcohol",
    rate: 5,
    description: "5% of turnover",
  },
  { type: "Service Provider (others)", rate: 6, description: "6% of turnover" },
];
