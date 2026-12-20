import { Component, inject } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { provideNoopAnimations } from "@angular/platform-browser/animations";
import { ConfirmationService } from "primeng/api";
import { ConfirmDialogModule } from "primeng/confirmdialog";
import { providePrimeNG } from "primeng/config";
import { ConfirmDialogA11yDirective } from "./confirm-dialog-a11y.directive";

@Component({
  standalone: true,
  imports: [ConfirmDialogModule, ConfirmDialogA11yDirective],
  providers: [ConfirmationService],
  template: `<p-confirmdialog appConfirmDialogA11y position="top-center" />`,
})
class HostComponent {
  readonly confirmation = inject(ConfirmationService);
}

describe("ConfirmDialogA11yDirective", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideNoopAnimations(), providePrimeNG()] });
  });

  it("leaves no unnamed dialog in the page while the confirm dialog is closed", () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('[role="alertdialog"], [role="dialog"]').length).toBe(0);
  });

  it("announces the open confirm dialog once, named by its header", async () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    fixture.componentInstance.confirmation.confirm({ header: "Potvrda brisanja", message: "Obrisati?", accept: () => {} });
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const dialogs = Array.from(document.querySelectorAll('[role="alertdialog"]'));
    expect(dialogs.length).toBe(1);
    const labelledBy = dialogs[0].getAttribute("aria-labelledby")!;
    expect(document.getElementById(labelledBy)?.textContent).toBe("Potvrda brisanja");
    expect(dialogs[0].getAttribute("aria-modal")).toBe("true");

    fixture.componentInstance.confirmation.close();
    fixture.destroy();
  });
});
