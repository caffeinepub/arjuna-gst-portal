import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface GSTReturn {
    id: bigint;
    status: ReturnStatus;
    period: string;
    cess: number;
    cgst: number;
    userId: Principal;
    igst: number;
    sgst: number;
    totalTaxableValue: number;
    gstin: string;
    filingDate?: bigint;
    returnType: ReturnType_;
}
export interface Business {
    id: bigint;
    pan: string;
    status: BusinessStatus;
    turnover: number;
    stateCode: bigint;
    ownerId: Principal;
    name: string;
    businessType: BusinessType;
    gstin: string;
    address: string;
    registrationDate: bigint;
}
export interface Invoice {
    id: bigint;
    status: string;
    ownerId: Principal;
    date: bigint;
    supplierGSTIN: string;
    totalTax: number;
    grandTotal: number;
    invoiceNumber: string;
    invoiceType: string;
    receiverGSTIN: string;
}
export interface UserProfile {
    displayName: string;
    email: string;
    address: string;
    passwordHash: string;
    gstRole: GSTRole;
    phone: string;
}
export interface CAClient {
    clientId: Principal;
    caId: Principal;
    gstin: string;
}
export enum BusinessStatus {
    Active = "Active",
    Suspended = "Suspended",
    Cancelled = "Cancelled"
}
export enum BusinessType {
    HUF = "HUF",
    LLP = "LLP",
    Partnership = "Partnership",
    PvtLtd = "PvtLtd",
    Others = "Others",
    Trust = "Trust",
    Proprietorship = "Proprietorship",
    PublicLtd = "PublicLtd"
}
export enum GSTRole {
    admin = "admin",
    taxpayer = "taxpayer",
    chartered_accountant = "chartered_accountant"
}
export enum ReturnStatus {
    Draft = "Draft",
    Filed = "Filed",
    Submitted = "Submitted",
    Processing = "Processing"
}
export enum ReturnType_ {
    GSTR1 = "GSTR1",
    GSTR9 = "GSTR9",
    GSTR2A = "GSTR2A",
    GSTR2B = "GSTR2B",
    GSTR3B = "GSTR3B"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addClient(clientId: Principal, gstin: string): Promise<void>;
    assignAdminRole(user: Principal): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBusiness(name: string, pan: string, address: string, stateCode: bigint, businessType: BusinessType, turnover: number): Promise<bigint>;
    createInvoice(invoiceNumber: string, supplierGSTIN: string, receiverGSTIN: string, totalTax: number, grandTotal: number, invoiceType: string): Promise<bigint>;
    createReturn(gstin: string, period: string, returnType: ReturnType_, totalTaxableValue: number, cgst: number, sgst: number, igst: number, cess: number): Promise<bigint>;
    getAllBusinesses(): Promise<Array<Business>>;
    getAllInvoices(): Promise<Array<Invoice>>;
    getAllReturns(): Promise<Array<GSTReturn>>;
    getAllUserProfiles(): Promise<Array<UserProfile>>;
    getBusiness(businessId: bigint): Promise<Business | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getInvoice(invoiceId: bigint): Promise<Invoice | null>;
    getMyBusinesses(): Promise<Array<Business>>;
    getMyClients(): Promise<Array<CAClient>>;
    getMyInvoices(): Promise<Array<Invoice>>;
    getReturn(returnId: bigint): Promise<GSTReturn | null>;
    getReturnsByGSTIN(gstin: string): Promise<Array<GSTReturn>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    registerUser(profile: UserProfile): Promise<void>;
    removeClient(gstin: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateProfile(name: string, phone: string, address: string): Promise<void>;
}
