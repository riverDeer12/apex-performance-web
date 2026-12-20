import { AfterViewInit, Directive, ElementRef, inject } from "@angular/core";

// PrimeNG's confirm dialog puts role="alertdialog" on two elements: the real dialog box (named by its
// header through aria-labelledby) and the <p-dialog> wrapper around it, which has no name and stays in
// the page even while the dialog is closed. Screen readers and audits then report an unnamed dialog, so
// the wrapper's role is removed and only the named box is announced.
@Directive({ selector: "p-confirmdialog[appConfirmDialogA11y]", standalone: true })
export class ConfirmDialogA11yDirective implements AfterViewInit {
    private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

    ngAfterViewInit(): void {
        this.element.nativeElement.querySelector(":scope > p-dialog")?.removeAttribute("role");
    }
}
