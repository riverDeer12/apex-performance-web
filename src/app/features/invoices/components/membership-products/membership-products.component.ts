import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TableModule } from "primeng/table";
import { Button } from "primeng/button";
import { InputText } from "primeng/inputtext";
import { InputNumber } from "primeng/inputnumber";
import { Textarea } from "primeng/textarea";
import { Checkbox } from "primeng/checkbox";
import { Tag } from "primeng/tag";
import { Dialog } from "primeng/dialog";
import { MessageService } from "primeng/api";
import { TranslatePipe } from "../../../../i18n/translate.pipe";
import { TranslationService } from "../../../../i18n/translation.service";
import { getErrorMessage } from "../../../../constants/error-codes";
import { InvoiceService } from "../../services/invoice.service";
import { MembershipProduct, SaveMembershipProductRequest } from "../../models/invoice";
import { formatPrice } from "../../../shop/utils/format-price";

interface ProductForm {
    name: string;
    description: string;
    price: number | null;
    includesTrainingPlan: boolean;
    includesNutritionPlan: boolean;
    durationWeeks: number | null;
    isActive: boolean;
}

/**
 * Membership products: prepared training and nutrition plans that Membership clients
 * buy online. Active ones are offered for sale (public list on the API) and can be
 * invoiced; invoices keep the name and price they were made with.
 */
@Component({
    selector: "app-membership-products",
    standalone: true,
    imports: [CommonModule, FormsModule, TableModule, Button, InputText, InputNumber, Textarea, Checkbox, Tag, Dialog,
        TranslatePipe],
    templateUrl: "./membership-products.component.html",
})
export class MembershipProductsComponent implements OnInit {
    products: MembershipProduct[] = [];
    loading = false;

    dialogVisible = false;
    editing: MembershipProduct | null = null;
    form: ProductForm = this.emptyForm();
    saving = false;

    formatPrice = formatPrice;

    constructor(
        private invoiceService: InvoiceService,
        private messageService: MessageService,
        private translationService: TranslationService,
    ) {}

    get formValid(): boolean {
        return this.form.name.trim().length > 0 && this.form.price !== null && this.form.price >= 0 &&
            (this.form.includesTrainingPlan || this.form.includesNutritionPlan);
    }

    ngOnInit(): void {
        this.load();
    }

    contents(product: MembershipProduct): string {
        const t = (key: string) => this.translationService.t(key);

        return [
            product.includesTrainingPlan ? t("membershipProducts.trainingPlan") : null,
            product.includesNutritionPlan ? t("membershipProducts.nutritionPlan") : null,
        ].filter((x) => x).join(" + ");
    }

    openCreate(): void {
        this.editing = null;
        this.form = this.emptyForm();
        this.dialogVisible = true;
    }

    openEdit(product: MembershipProduct): void {
        this.editing = product;
        this.form = {
            name: product.name,
            description: product.description ?? "",
            price: product.price,
            includesTrainingPlan: product.includesTrainingPlan,
            includesNutritionPlan: product.includesNutritionPlan,
            durationWeeks: product.durationWeeks,
            isActive: product.isActive,
        };
        this.dialogVisible = true;
    }

    save(): void {
        if (!this.formValid || this.saving) return;

        this.saving = true;

        const request: SaveMembershipProductRequest = {
            name: this.form.name.trim(),
            description: this.form.description.trim() || null,
            price: this.form.price!,
            includesTrainingPlan: this.form.includesTrainingPlan,
            includesNutritionPlan: this.form.includesNutritionPlan,
            durationWeeks: this.form.durationWeeks || null,
            isActive: this.form.isActive,
        };

        const save$ = this.editing
            ? this.invoiceService.updateMembershipProduct(this.editing.id, request)
            : this.invoiceService.createMembershipProduct(request);

        save$.subscribe({
            next: () => {
                this.saving = false;
                this.dialogVisible = false;
                this.toast("success", this.translationService.t("membershipProducts.saved"));
                this.load();
            },
            error: (error) => {
                this.saving = false;
                this.toast("error", getErrorMessage(error));
            },
        });
    }

    private load(): void {
        this.loading = true;

        this.invoiceService.getMembershipProducts().subscribe({
            next: (products) => {
                this.products = products;
                this.loading = false;
            },
            error: (error) => {
                this.loading = false;
                this.toast("error", getErrorMessage(error));
            },
        });
    }

    private emptyForm(): ProductForm {
        return {
            name: "",
            description: "",
            price: null,
            includesTrainingPlan: true,
            includesNutritionPlan: false,
            durationWeeks: null,
            isActive: true,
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
