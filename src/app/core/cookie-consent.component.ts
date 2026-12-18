import { Component, computed } from "@angular/core";
import { Button } from "primeng/button";
import { TranslatePipe } from "../i18n/translate.pipe";
import { TranslationService } from "../i18n/translation.service";
import { CookieConsentService } from "./cookie-consent.service";
import { Language } from "../i18n/translations";

const PrivacyPolicies: Record<Language, string> = {
    hr: "assets/documents/privacy_policy_hr.html",
    en: "assets/documents/privacy_policy.html",
    it: "assets/documents/privacy_policy_it.html",
    de: "assets/documents/privacy_policy_de.html",
};

/**
 * Cookie banner: analytics (Google Analytics) only after "Accept". Shown until
 * the visitor chooses, on every page of the web app.
 */
@Component({
    selector: "app-cookie-consent",
    imports: [Button, TranslatePipe],
    template: `
        @if (consent.choice() === null) {
            <section class="fixed inset-x-0 bottom-0 z-[1100] p-3 sm:p-4" role="region"
                     [attr.aria-label]="'cookies.title' | translate">
                <div class="mx-auto max-w-3xl rounded-xl border border-surface bg-surface-0 dark:bg-surface-900
                            shadow-lg p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                    <p class="m-0 text-sm flex-1">
                        {{ "cookies.text" | translate }}
                        <a [href]="privacyPolicy()" target="_blank" rel="noopener" class="underline">
                            {{ "cookies.more" | translate }}</a>
                    </p>
                    <div class="flex gap-2 shrink-0">
                        <p-button [label]="'cookies.reject' | translate" severity="secondary" [outlined]="true"
                                  (click)="consent.reject()" />
                        <p-button [label]="'cookies.accept' | translate" (click)="consent.accept()" />
                    </div>
                </div>
            </section>
        }
    `,
})
export class CookieConsentComponent {
    readonly privacyPolicy = computed(() => PrivacyPolicies[this.translationService.language()]);

    constructor(public consent: CookieConsentService, private translationService: TranslationService) {}
}
