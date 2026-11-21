import type { ReactNode } from "react";
import { createResourceApi } from "@/api/client";
import { formatCurrency, formatDate } from "@/lib/expiry";

export type Row = { id: string; agentId: string; agentName?: string } & Record<string, unknown>;

export interface FieldDef {
  name: string;
  label: string;
  type: "text" | "date" | "number" | "select";
  max?: number;
  maxLength?: number;
  options?: string[];
}

export interface ModuleDef {
  key: "insurance" | "tax" | "puc";
  title: string;
  singular: string;
  description: string;
  api: ReturnType<typeof createResourceApi<Row>>;
  columns: { key: string; header: string; render?: (row: Row) => ReactNode }[];
  fields: FieldDef[];
}

export function getCommissionPercentage(row: Row): number | undefined {
  if (typeof row["commissionPercentage"] === "number") return row["commissionPercentage"];
  const legacyCommission = row["commission"];
  const premium = row["premium"];
  if (typeof legacyCommission === "number" && typeof premium === "number" && premium > 0) {
    return (legacyCommission / premium) * 100;
  }
  return undefined;
}

const customerFields: FieldDef[] = [
  { name: "customerName", label: "Name", type: "text" },
  { name: "mobile", label: "Mobile", type: "text" },
  { name: "vehicleNumber", label: "RC no.", type: "text" },
];
const vehicleFields: FieldDef[] = [
  ...customerFields,
  { name: "chassisNumber", label: "Chassis no.", type: "text" },
  { name: "engineNumber", label: "Engine no.", type: "text" },
];
const dateColumns = [
  {
    key: "startDate",
    header: "Start",
    render: (row: Row) => formatDate(row["startDate"] as string),
  },
  {
    key: "expiryDate",
    header: "End",
    render: (row: Row) => formatDate(row["expiryDate"] as string),
  },
  { key: "daysLeft", header: "Days left" },
];
const statusColumn = { key: "status", header: "Status" };
const addressColumns = [
  { key: "address", header: "Address" },
  { key: "remarks", header: "Remarks" },
];

export const MODULES: Record<ModuleDef["key"], ModuleDef> = {
  insurance: {
    key: "insurance",
    title: "Insurance",
    singular: "Policy",
    description: "Track policies, renewal dates, and payments.",
    api: createResourceApi<Row>("insurance"),
    columns: [
      { key: "customerName", header: "Name" },
      { key: "mobile", header: "Mobile" },
      { key: "vehicleNumber", header: "RC no." },
      { key: "vehicleName", header: "Vehicle name" },
      { key: "policyNumber", header: "Policy no." },
      { key: "insuranceCompany", header: "Company" },
      { key: "policyType", header: "Type" },
      {
        key: "premium",
        header: "Premium",
        render: (row) => formatCurrency(row["premium"] as number),
      },
      ...dateColumns,
      {
        key: "paymentDate",
        header: "Paid on",
        render: (row) => formatDate(row["paymentDate"] as string),
      },
      statusColumn,
      ...addressColumns,
      {
        key: "portalPaid",
        header: "Portal paid",
        render: (row) => formatCurrency(row["portalPaid"] as number),
      },
      {
        key: "customerPaid",
        header: "Customer paid",
        render: (row) => formatCurrency(row["customerPaid"] as number),
      },
      {
        key: "commissionPercentage",
        header: "Commission (%)",
        render: (row) => {
          const percentage = getCommissionPercentage(row);
          return percentage === undefined
            ? "—"
            : `${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(percentage)}%`;
        },
      },
    ],
    fields: [
      ...customerFields,
      { name: "vehicleName", label: "Vehicle name", type: "text", maxLength: 1000 },
      { name: "policyNumber", label: "Policy no.", type: "text" },
      { name: "insuranceCompany", label: "Company", type: "text" },
      {
        name: "policyType",
        label: "Type",
        type: "select",
        options: ["Comprehensive", "Third Party", "Own Damage"],
      },
      { name: "premium", label: "Premium (₹)", type: "number" },
      { name: "startDate", label: "Policy start", type: "date" },
      { name: "expiryDate", label: "Policy expiry", type: "date" },
      { name: "address", label: "Address", type: "text" },
      { name: "remarks", label: "Remarks", type: "text" },
      { name: "portalPaid", label: "Portal paid (₹)", type: "number" },
      { name: "customerPaid", label: "Customer paid (₹)", type: "number" },
      {
        name: "commissionPercentage",
        label: "Commission rate on premium (%)",
        type: "number",
        max: 100,
      },
      { name: "paymentDate", label: "Payment date", type: "date" },
    ],
  },
  tax: {
    key: "tax",
    title: "Tax",
    singular: "Tax record",
    description: "Track vehicle tax dates and payment details.",
    api: createResourceApi<Row>("tax"),
    columns: [
      { key: "customerName", header: "Name" },
      { key: "mobile", header: "Mobile" },
      { key: "vehicleNumber", header: "RC no." },
      { key: "chassisNumber", header: "Chassis no." },
      { key: "engineNumber", header: "Engine no." },
      ...dateColumns,
      {
        key: "paymentDate",
        header: "Paid on",
        render: (row) => formatDate(row["paymentDate"] as string),
      },
      statusColumn,
      ...addressColumns,
      {
        key: "amount",
        header: "Tax amount",
        render: (row) => formatCurrency(row["amount"] as number),
      },
      {
        key: "portalPaid",
        header: "Portal paid",
        render: (row) => formatCurrency(row["portalPaid"] as number),
      },
      {
        key: "customerPaid",
        header: "Customer paid",
        render: (row) => formatCurrency(row["customerPaid"] as number),
      },
    ],
    fields: [
      ...vehicleFields,
      { name: "startDate", label: "Start", type: "date" },
      { name: "expiryDate", label: "End", type: "date" },
      { name: "address", label: "Address", type: "text" },
      { name: "remarks", label: "Remarks", type: "text" },
      { name: "amount", label: "Tax amount (₹)", type: "number" },
      { name: "portalPaid", label: "Portal paid (₹)", type: "number" },
      { name: "customerPaid", label: "Customer paid (₹)", type: "number" },
      {
        name: "paymentStatus",
        label: "Portal payment status",
        type: "select",
        options: ["PAID", "PENDING"],
      },
      { name: "paymentDate", label: "Payment date", type: "date" },
    ],
  },
  puc: {
    key: "puc",
    title: "PUC",
    singular: "PUC record",
    description: "Track pollution certificate details and expiry dates.",
    api: createResourceApi<Row>("puc"),
    columns: [
      { key: "customerName", header: "Name" },
      { key: "mobile", header: "Mobile" },
      { key: "vehicleNumber", header: "RC no." },
      { key: "chassisNumber", header: "Chassis no." },
      { key: "engineNumber", header: "Engine no." },
      ...dateColumns,
      {
        key: "paymentDate",
        header: "Paid on",
        render: (row) => formatDate(row["paymentDate"] as string),
      },
      statusColumn,
      ...addressColumns,
      {
        key: "amount",
        header: "PUC amount",
        render: (row) => formatCurrency(row["amount"] as number),
      },
      {
        key: "portalPaid",
        header: "Portal paid",
        render: (row) => formatCurrency(row["portalPaid"] as number),
      },
      {
        key: "customerPaid",
        header: "Customer paid",
        render: (row) => formatCurrency(row["customerPaid"] as number),
      },
    ],
    fields: [
      ...vehicleFields,
      { name: "startDate", label: "Start", type: "date" },
      { name: "expiryDate", label: "End", type: "date" },
      { name: "amount", label: "PUC amount (₹)", type: "number" },
      { name: "portalPaid", label: "Portal paid (₹)", type: "number" },
      { name: "customerPaid", label: "Customer paid (₹)", type: "number" },
      { name: "paymentDate", label: "Payment date", type: "date" },
      { name: "address", label: "Address", type: "text" },
      { name: "remarks", label: "Remarks", type: "text" },
    ],
  },
};
