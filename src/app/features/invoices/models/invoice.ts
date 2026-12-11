/** Status of a pro forma invoice, the same names as the API's InvoiceStatuses. */
export type InvoiceStatus = "Created" | "Sent" | "Paid" | "Canceled";

export interface InvoiceItem {
    id: string;
    description: string;
    quantity: number;
    unitPrice: number;
    amount: number;
    membershipProductId: string | null;
}

/**
 * Pro forma invoice (predračun) for Private/Online Coaching or Membership products.
 * It isn't fiscalized: the fiscalized invoice is issued in the fiscal program after the payment.
 */
export interface Invoice {
    id: string;
    number: string;
    plan: string;
    status: InvoiceStatus;
    clientId: string | null;
    customerName: string;
    customerEmail: string;
    customerAddress: string | null;
    issuedAt: string;
    dueDate: string;
    note: string | null;
    total: number;
    sentAt: string | null;
    sentTo: string | null;
    paidAt: string | null;
    canceledAt: string | null;
    items: InvoiceItem[];
}

export interface CreateInvoiceItemRequest {
    // For Membership: the product, the API uses its name and price.
    membershipProductId: string | null;
    description: string | null;
    quantity: number;
    unitPrice: number | null;
}

export interface CreateInvoiceRequest {
    clientId: string;
    plan: string | null;
    customerAddress: string | null;
    note: string | null;
    dueDays: number | null;
    items: CreateInvoiceItemRequest[];
}

/** Prepared training and/or nutrition plan sold online to Membership clients. */
export interface MembershipProduct {
    id: string;
    name: string;
    description: string | null;
    price: number;
    includesTrainingPlan: boolean;
    includesNutritionPlan: boolean;
    durationWeeks: number | null;
    isActive: boolean;
}

export type SaveMembershipProductRequest = Omit<MembershipProduct, "id">;
