import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { TableModule } from "primeng/table";
import { Button } from "primeng/button";
import { InputText } from "primeng/inputtext";
import { InputNumber } from "primeng/inputnumber";
import { Select } from "primeng/select";
import { Textarea } from "primeng/textarea";
import { Tag } from "primeng/tag";
import { Dialog } from "primeng/dialog";
import { Tooltip } from "primeng/tooltip";
import { ConfirmationService, MessageService } from "primeng/api";
import { forkJoin } from "rxjs";
import { TranslatePipe } from "../../../../i18n/translate.pipe";
import { TranslationService } from "../../../../i18n/translation.service";
import { getErrorMessage } from "../../../../constants/error-codes";
import { ClientPlans } from "../../../../constants/client-plans";
import { ClientService } from "../../../clients/services/client.service";
import { Client } from "../../../clients/models/client";
import { InvoiceService } from "../../services/invoice.service";
import { CreateInvoiceRequest, Invoice, InvoiceStatus, MembershipProduct } from "../../models/invoice";
import { formatPrice } from "../../../shop/utils/format-price";

interface ItemForm {
    membershipProductId: string | null;
    description: string;
    quantity: number | null;
    unitPrice: number | null;
}

interface InvoiceForm {
    clientId: string | null;
    plan: string;
    customerAddress: string;
    note: string;
    dueDays: number | null;
    items: ItemForm[];
}

/**
 * Pro forma invoices (predračuni) of the clients: staff write them for Private and Online
 * Coaching, Membership is invoiced as prepared products. The PDF is sent to the client's
 * e-mail by hand; it isn't fiscalized, the fiscalized invoice follows after the payment.
 * A coach sees and invoices only their own clients (the API checks it too).
 */
@Component({
    selector: "app-invoices",
    standalone: true,
    imports: [CommonModule, FormsModule, TableModule, Button, InputText, InputNumber, Select, Textarea, Tag, Dialog,
        Tooltip, TranslatePipe],
    templateUrl: "./invoices.component.html",
})
export class InvoicesComponent implements OnInit {
    invoices: Invoice[] = [];
    clients: Client[] = [];
    products: MembershipProduct[] = [];
    loading = false;

    // Shown invoices: of one plan / client, all when empty.
    planFilter: string | null = null;
    clientFilter: string | null = null;

    dialogVisible = false;
    form: InvoiceForm = this.emptyForm();
    saving = false;
    // Invoice whose action (send, paid, cancel, PDF) is running.
    busyId: string | null = null;

    formatPrice = formatPrice;
    readonly membership = ClientPlans.Membership;

    // Made once: PrimeNG redraws its options whenever it gets a new array.
    readonly plans: { label: string; value: string }[];

    constructor(
        private invoiceService: InvoiceService,
        private clientService: ClientService,
        private confirmationService: ConfirmationService,
        private messageService: MessageService,
        private translationService: TranslationService,
        private route: ActivatedRoute,
    ) {
        this.plans = ClientPlans.All.map((plan) => ({
            label: translationService.t("clientPlans." + plan),
            value: plan,
        }));
    }

    ngOnInit(): void {
        // Opened from a client: only their invoices.
        this.clientFilter = this.route.snapshot.queryParamMap.get("clientId");

        forkJoin([this.clientService.getClients(), this.invoiceService.getMembershipProducts()]).subscribe({
            next: ([clients, products]) => {
                this.clients = clients.filter((x) => !x.isDeleted);
                this.products = products;
            },
            error: (error) => this.toast("error", getErrorMessage(error)),
        });

        this.load();
    }

    get activeProducts(): MembershipProduct[] {
        return this.products.filter((x) => x.isActive);
    }

    get isMembership(): boolean {
        return this.form.plan === ClientPlans.Membership;
    }

    planLabel = (plan: string) => this.translationService.t("clientPlans." + plan);

    statusSeverity(status: InvoiceStatus): "info" | "success" | "secondary" | "warn" {
        switch (status) {
            case "Sent":
                return "info";
            case "Paid":
                return "success";
            case "Canceled":
                return "secondary";
            default:
                return "warn";
        }
    }

    itemAmount(item: ItemForm): number {
        const unitPrice = this.isMembership
            ? this.products.find((x) => x.id === item.membershipProductId)?.price ?? 0
            : item.unitPrice ?? 0;

        return Math.round((item.quantity ?? 0) * unitPrice * 100) / 100;
    }

    get formTotal(): number {
        return this.form.items.reduce((sum, item) => sum + this.itemAmount(item), 0);
    }

    get formValid(): boolean {
        return !!this.form.clientId && this.form.items.length > 0 &&
            this.form.items.every((item) =>
                (item.quantity ?? 0) > 0 &&
                (this.isMembership
                    ? !!item.membershipProductId
                    : item.description.trim().length > 0 && item.unitPrice !== null && item.unitPrice >= 0));
    }

    onFilterChange(): void {
        this.load();
    }

    openCreate(): void {
        this.form = this.emptyForm();

        if (this.clientFilter) {
            this.form.clientId = this.clientFilter;
            this.onClientChange();
        }

        this.dialogVisible = true;
    }

    // The client's plan is the default; items are written differently for Membership.
    onClientChange(): void {
        const client = this.clients.find((x) => x.id === this.form.clientId);
        if (client?.plan) this.form.plan = client.plan;
        this.onPlanChange();
    }

    onPlanChange(): void {
        this.form.items = [this.emptyItem()];
    }

    addItem(): void {
        this.form.items = [...this.form.items, this.emptyItem()];
    }

    removeItem(index: number): void {
        this.form.items = this.form.items.filter((_, i) => i !== index);
    }

    save(): void {
        if (!this.formValid || this.saving) return;

        this.saving = true;

        const request: CreateInvoiceRequest = {
            clientId: this.form.clientId!,
            plan: this.form.plan,
            customerAddress: this.form.customerAddress.trim() || null,
            note: this.form.note.trim() || null,
            dueDays: this.form.dueDays,
            items: this.form.items.map((item) =>
                this.isMembership
                    ? { membershipProductId: item.membershipProductId, description: null, quantity: item.quantity!, unitPrice: null }
                    : { membershipProductId: null, description: item.description.trim(), quantity: item.quantity!, unitPrice: item.unitPrice }),
        };

        this.invoiceService.createInvoice(request).subscribe({
            next: (invoice) => {
                this.saving = false;
                this.dialogVisible = false;
                this.toast("success", this.translationService.t("invoices.created").replace("{number}", invoice.number));
                this.load();
            },
            error: (error) => {
                this.saving = false;
                this.toast("error", getErrorMessage(error));
            },
        });
    }

    downloadPdf(invoice: Invoice): void {
        this.busyId = invoice.id;

        this.invoiceService.downloadPdf(invoice.id).subscribe({
            next: (blob) => {
                this.busyId = null;
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = `predracun-${invoice.number.replace(/\//g, "-")}.pdf`;
                link.click();
                setTimeout(() => URL.revokeObjectURL(url), 10_000);
            },
            error: (error) => {
                this.busyId = null;
                this.toast("error", getErrorMessage(error));
            },
        });
    }

    confirmSend(invoice: Invoice): void {
        const t = (key: string) => this.translationService.t(key);
        const again = invoice.sentAt !== null;

        this.confirmationService.confirm({
            message: t(again ? "invoices.confirmSendAgain" : "invoices.confirmSend")
                .replace("{number}", invoice.number)
                .replace("{email}", invoice.customerEmail),
            header: t("invoices.send"),
            closable: true,
            closeOnEscape: true,
            icon: "pi pi-envelope",
            rejectButtonProps: { label: t("common.no"), severity: "secondary", outlined: true },
            acceptButtonProps: { label: t("invoices.send") },
            accept: () => this.run(invoice, this.invoiceService.sendInvoice(invoice.id), "invoices.sent"),
        });
    }

    confirmPaid(invoice: Invoice): void {
        const t = (key: string) => this.translationService.t(key);

        this.confirmationService.confirm({
            message: t("invoices.confirmPaid").replace("{number}", invoice.number),
            header: t("invoices.markPaid"),
            closable: true,
            closeOnEscape: true,
            icon: "pi pi-check-circle",
            rejectButtonProps: { label: t("common.no"), severity: "secondary", outlined: true },
            acceptButtonProps: { label: t("common.yes"), severity: "success" },
            accept: () => this.run(invoice, this.invoiceService.markPaid(invoice.id), "invoices.paidSaved"),
        });
    }

    confirmCancel(invoice: Invoice): void {
        const t = (key: string) => this.translationService.t(key);

        this.confirmationService.confirm({
            message: t("invoices.confirmCancel").replace("{number}", invoice.number),
            header: t("invoices.cancel"),
            closable: true,
            closeOnEscape: true,
            icon: "pi pi-exclamation-triangle",
            rejectButtonProps: { label: t("common.no"), severity: "secondary", outlined: true },
            acceptButtonProps: { label: t("common.yes"), severity: "danger" },
            accept: () => this.run(invoice, this.invoiceService.cancelInvoice(invoice.id), "invoices.canceled"),
        });
    }

    private run(invoice: Invoice, action: ReturnType<InvoiceService["sendInvoice"]>, successKey: string): void {
        this.busyId = invoice.id;

        action.subscribe({
            next: (changed) => {
                this.busyId = null;
                this.invoices = this.invoices.map((x) => (x.id === changed.id ? changed : x));
                this.toast("success", this.translationService.t(successKey).replace("{number}", changed.number));
            },
            error: (error) => {
                this.busyId = null;
                this.toast("error", getErrorMessage(error));
            },
        });
    }

    private load(): void {
        this.loading = true;

        this.invoiceService.getInvoices({ clientId: this.clientFilter, plan: this.planFilter }).subscribe({
            next: (invoices) => {
                this.invoices = invoices;
                this.loading = false;
            },
            error: (error) => {
                this.loading = false;
                this.toast("error", getErrorMessage(error));
            },
        });
    }

    private emptyItem(): ItemForm {
        return { membershipProductId: null, description: "", quantity: 1, unitPrice: null };
    }

    private emptyForm(): InvoiceForm {
        return {
            clientId: null,
            plan: ClientPlans.PrivateCoaching,
            customerAddress: "",
            note: "",
            dueDays: 8,
            items: [this.emptyItem()],
        };
    }

    private toast(severity: "success" | "error", detail: string): void {
        this.messageService.add({
            severity,
            summary: this.translationService.t(severity === "success" ? "common.success" : "common.error"),
            detail,
        });
    }
}
