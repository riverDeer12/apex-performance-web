import { TestBed } from "@angular/core/testing";
import { provideNoopAnimations } from "@angular/platform-browser/animations";
import { of } from "rxjs";
import { MessageService } from "primeng/api";
import { providePrimeNG } from "primeng/config";
import { MembershipProductsComponent } from "./membership-products.component";
import { InvoiceService } from "../../services/invoice.service";

describe("MembershipProductsComponent", () => {
    const open = async () => {
        const invoices = jasmine.createSpyObj<InvoiceService>("InvoiceService", ["getMembershipProducts"]);
        invoices.getMembershipProducts.and.returnValue(of([]));
        TestBed.configureTestingModule({
            imports: [MembershipProductsComponent],
            providers: [
                provideNoopAnimations(),
                providePrimeNG(),
                MessageService,
                { provide: InvoiceService, useValue: invoices },
            ],
        });
        const fixture = TestBed.createComponent(MembershipProductsComponent);
        fixture.detectChanges();
        fixture.componentInstance.openCreate();
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();
        return fixture;
    };

    const label = (id: string) => document.querySelector<HTMLLabelElement>(`label[for="${id}"]`)!;

    afterEach(() => document.querySelectorAll(".p-dialog-mask").forEach((x) => x.remove()));

    for (const [id, field] of [
        ["productTraining", "includesTrainingPlan"],
        ["productNutrition", "includesNutritionPlan"],
        ["productActive", "isActive"],
    ] as const) {
        it(`clicking the text next to the ${field} box toggles it`, async () => {
            const fixture = await open();
            const before = fixture.componentInstance.form[field];

            expect(document.getElementById(id)).withContext("checkbox input with the label's id").not.toBeNull();
            label(id).click();
            fixture.detectChanges();
            await fixture.whenStable();

            expect(fixture.componentInstance.form[field]).toBe(!before);
        });
    }
});
