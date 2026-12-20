import {Component, OnInit} from '@angular/core';
import {RouterModule} from '@angular/router';
import {Toast} from "primeng/toast";
import {ConfirmationService, MessageService} from "primeng/api";
import {ConfirmDialogModule} from "primeng/confirmdialog";
import {VersionCheckService} from "./app/core/version-check.service";
import {CookieConsentComponent} from "./app/core/cookie-consent.component";
import {ConfirmDialogA11yDirective} from "./app/core/confirm-dialog-a11y.directive";

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterModule, Toast, ConfirmDialogModule, ConfirmDialogA11yDirective, CookieConsentComponent],
    providers: [
        MessageService,
        ConfirmationService
    ],
    template: `
        <p-confirmdialog appConfirmDialogA11y position="top-center" />
        <p-toast position="top-center" />
        <router-outlet></router-outlet>
        <app-cookie-consent />`
})
export class AppComponent implements OnInit {
    constructor(private versionCheckService: VersionCheckService) {
    }

    ngOnInit(): void {
        this.versionCheckService.start();
    }
}
