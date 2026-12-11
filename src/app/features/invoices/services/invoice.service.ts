import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { environment } from "../../../../environments/environment";
import {
    CreateInvoiceRequest,
    Invoice,
    MembershipProduct,
    SaveMembershipProductRequest,
} from "../models/invoice";

@Injectable({
    providedIn: "root",
})
export class InvoiceService {
    private readonly invoicesUrl = environment.apiUrl + "/invoices";
    private readonly productsUrl = environment.apiUrl + "/membership-products";

    constructor(private http: HttpClient) {}

    getInvoices = (filter: { clientId?: string | null; plan?: string | null } = {}) => {
        let params = new HttpParams();
        if (filter.clientId) params = params.set("clientId", filter.clientId);
        if (filter.plan) params = params.set("plan", filter.plan);

        return this.http.get<Invoice[]>(this.invoicesUrl, { params });
    };

    createInvoice = (request: CreateInvoiceRequest) => this.http.post<Invoice>(this.invoicesUrl, request);

    // The same PDF the client gets by e-mail.
    downloadPdf = (id: string) => this.http.get(`${this.invoicesUrl}/${id}/pdf`, { responseType: "blob" });

    sendInvoice = (id: string) => this.http.post<Invoice>(`${this.invoicesUrl}/${id}/send`, {});

    markPaid = (id: string) => this.http.post<Invoice>(`${this.invoicesUrl}/${id}/paid`, {});

    cancelInvoice = (id: string) => this.http.post<Invoice>(`${this.invoicesUrl}/${id}/cancel`, {});

    getMembershipProducts = () => this.http.get<MembershipProduct[]>(this.productsUrl);

    createMembershipProduct = (request: SaveMembershipProductRequest) =>
        this.http.post<MembershipProduct>(this.productsUrl, request);

    updateMembershipProduct = (id: string, request: SaveMembershipProductRequest) =>
        this.http.put<MembershipProduct>(`${this.productsUrl}/${id}`, request);
}
