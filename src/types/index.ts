/**
 * Shared domain types. These mirror the expected Node.js + Express + Mongoose
 * backend documents (Mongo `_id` is mapped to `id` by the API layer).
 */

export type Role = "SUPER_ADMIN" | "AGENT";

export type ExpiryStatus = "ACTIVE" | "DUE_SOON" | "URGENT" | "EXPIRED" | "INCOMPLETE";

export type AgentStatus = "ACTIVE" | "SUSPENDED";

export interface ModuleAccess {
  insurance: boolean;
  tax: boolean;
  puc: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string | undefined;
  data: T;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface Paginated<T> {
  items: T[];
  pagination: Pagination;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  role: Role;
  businessName?: string;
  address?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  status: AgentStatus;
  moduleAccess: ModuleAccess;
  trialEndDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Agent extends User {
  agentCode?: string;
  subscriptionStatus?: "FREE" | "PENDING" | "PAID" | "REJECTED";
  subscriptionPlanName?: string;
}

export interface AgentSubscriptionRow extends Agent {
  latestPayment: {
    id: string;
    planName: string;
    amount: number;
    totalAmount: number;
    gstEnabled: boolean;
    gstAmount: number;
    utr: string;
    paymentApp: string;
    paymentDate: string;
    status: "PENDING" | "APPROVED" | "REJECTED" | "VOIDED";
    invoiceNumber: string;
    rejectReason: string;
    createdAt: string;
  } | null;
}

export interface LoginLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
}

export interface DocumentRecord {
  id: string;
  agentId: string;
  customerId?: string;
  customerName?: string;
  mobile?: string;
  vehicleNumber?: string;
  chassisNumber?: string;
  engineNumber?: string;
  startDate?: string;
  expiryDate?: string;
  reminderDoneAt?: string;
  address?: string;
  remarks?: string;
  createdAt: string;
  updatedAt: string;
  paymentDate?: string;
}

export interface Insurance extends DocumentRecord {
  vehicleName?: string;
  policyNumber?: string;
  insuranceCompany?: string;
  policyType?: "Comprehensive" | "Third Party" | "Own Damage";
  premium?: number;
  portalPaid?: number;
  customerPaid?: number;
  commission?: number;
  commissionPercentage?: number;
}

export interface Tax extends DocumentRecord {
  taxType?: "Road Tax" | "Green Tax" | "Professional Tax";
  taxPeriod?: "Quarterly" | "Half-yearly" | "Yearly" | "Lifetime";
  amount?: number;
  portalPaid?: number;
  customerPaid?: number;
  paymentStatus?: "PAID" | "PENDING";
}

export interface Puc extends DocumentRecord {
  amount?: number;
  portalPaid?: number;
  customerPaid?: number;
}

export interface PaymentRecord {
  id: string;
  agentId: string;
  agentName?: string;
  type: "Insurance" | "Tax" | "PUC";
  customerName?: string;
  mobile?: string;
  vehicleNumber?: string;
  vehicleName?: string;
  paymentDate: string;
  documentAmount: number;
  customerPaid: number;
  portalPaid: number;
  commission: number;
  profit: number;
}

export interface PaymentAgent {
  id: string;
  name: string;
}

export interface PaymentRecordsResponse {
  records: PaymentRecord[];
  agents: PaymentAgent[];
}

export type ReminderType = "insurance" | "tax" | "puc";

export interface ExpiryReminder {
  id: string;
  type: ReminderType;
  customerName?: string;
  mobile?: string;
  vehicleNumber?: string;
  vehicleName?: string;
  expiryDate: string;
  daysLeft: number;
}

export interface RemindersResponse {
  warningDays: number;
  items: ExpiryReminder[];
}

export interface ActivityLog {
  id: string;
  actorId: string | { fullName?: string; email?: string } | null;
  actorRole: Role | "UNKNOWN";
  action: string;
  entity: string;
  entityId: string;
  metadata?: Record<string, unknown> & {
    location?: LoginLocation;
    browser?: string;
    operatingSystem?: string;
    deviceType?: string;
    suspiciousLogin?: boolean;
    attemptedEmail?: string;
    reason?: string;
  };
  ipAddress?: string;
  createdAt: string;
}

export interface ActiveAuthSession {
  id: string;
  user: { id: string; fullName: string; email: string; role: Role } | null;
  browser: string;
  operatingSystem: string;
  deviceType: string;
  ipAddress?: string;
  location?: LoginLocation;
  createdAt: string;
  lastActivityAt: string;
  expiresAt: string;
}

export interface PlatformSettings {
  supportWhatsapp: string;
  supportEmail: string;
  businessName: string;
  businessAddress: string;
  businessGstin: string;
  invoiceGstEnabled: boolean;
  invoiceGstRate: number;
  invoiceAuthorizedSignatory: string;
  invoiceSignatureImage: string;
  qrCodeUrl: string;
  upiId: string;
  bankAccountName: string;
  bankName: string;
  bankAccountNumber: string;
  bankIfsc: string;
  bankBranch: string;
  monthlyPrice: number;
  yearlyPrice: number;
  lifetimePrice: number;
  insuranceOnlyPrice: number;
  roadTaxOnlyPrice: number;
  pucOnlyPrice: number;
  taxPucPrice: number;
  insuranceTaxPrice: number;
  insurancePucPrice: number;
  allModulesPrice: number;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  original_price: number;
  current_price: number;
  offer_tag: string;
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceParty {
  fullName: string;
  businessName: string;
  email: string;
  mobile: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  gstin: string;
  signatureImage?: string;
}

export interface SubscriptionPayment {
  id: string;
  agentId:
    string | { id: string; fullName: string; email: string; mobile: string; businessName?: string };
  planId: string;
  planName: string;
  planDescription: string;
  amount: number;
  gstEnabled?: boolean;
  gstRate?: number;
  gstAmount?: number;
  totalAmount?: number;
  authorizedSignatory?: string;
  utr: string;
  paymentApp: string;
  paymentDate: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "VOIDED";
  rejectReason: string;
  invoiceNumber: string;
  voidedAt?: string;
  voidedBy?: string;
  approvedAt?: string;
  periodStart?: string;
  periodEnd?: string;
  customer: InvoiceParty;
  seller: InvoiceParty;
  screenshot?: string;
  createdAt: string;
  updatedAt: string;
}

export type SubscriptionInvoiceUpdate = Partial<
  Pick<
    SubscriptionPayment,
    "invoiceNumber" | "planName" | "planDescription" | "paymentDate" | "authorizedSignatory"
  >
> & {
  customer?: Partial<Omit<InvoiceParty, "signatureImage">>;
  seller?: Partial<Omit<InvoiceParty, "signatureImage">>;
};

export interface FinancialPeriodSummary {
  paidToPortal: number;
  commissionEarned: number;
  collectedFromCustomers: number;
  profit: number;
  records: number;
}

export interface AgentFinancialSummary {
  monthly: FinancialPeriodSummary;
  yearly: FinancialPeriodSummary;
  lifetime: FinancialPeriodSummary;
}

export interface DashboardStats {
  totalAgents: number;
  activeAgents: number;
  suspendedAgents: number;
  totalVehicles: number;
  activeInsurance: number;
  insuranceDue: number;
  insuranceSoon: number;
  insuranceUrgent: number;
  expiringInsurance: number;
  expiredInsurance: number;
  activeTax: number;
  taxDue: number;
  taxSoon: number;
  taxUrgent: number;
  expiringTax: number;
  expiredTax: number;
  activePuc: number;
  pucDue: number;
  pucSoon: number;
  pucUrgent: number;
  expiredPuc: number;
}

export interface AgentDashboardStats {
  totalVehicles: number;
  activeInsurance: number;
  insuranceExpiringSoon: number;
  insuranceDue: number;
  insuranceSoon: number;
  insuranceUrgent: number;
  expiredInsurance: number;
  activeTax: number;
  taxDue: number;
  taxSoon: number;
  taxUrgent: number;
  taxExpiringSoon: number;
  expiredTax: number;
  activePuc: number;
  pucDue: number;
  pucSoon: number;
  pucUrgent: number;
  pucExpiringSoon: number;
  expiredPuc: number;
}
