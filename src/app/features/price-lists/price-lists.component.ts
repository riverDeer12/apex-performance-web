import { Component, signal } from "@angular/core";
import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { RouterLink } from "@angular/router";
import { TranslatePipe } from "../../i18n/translate.pipe";
import { environment } from "../../../environments/environment";

export interface TrainingPriceListFile {
    fileName: string;
    publishedAt: string;
    // "Dnevna objava", "Promjena cijene" or "Ručna objava".
    reason: string;
    url: string;
}

/**
 * Public page with the price lists of the training packages from the last 30 days
 * (CSV for Excel), linked from the landing page's footer.
 */
@Component({
    selector: "app-price-lists",
    imports: [DatePipe, RouterLink, TranslatePipe],
    template: `
        <main class="min-h-screen bg-surface-50 dark:bg-surface-950 px-4 py-12">
            <div class="mx-auto max-w-3xl">
                <a routerLink="/" class="inline-flex items-center gap-2 mb-8 min-h-8">
                    <img class="logo-for-light" src="assets/images/logo.svg" alt="Apex Performance" width="46" height="20">
                    <img class="logo-for-dark" src="assets/images/logo_dark.svg" alt="Apex Performance" width="46" height="20">
                </a>
                <h1 class="text-3xl font-semibold mb-3">{{ "priceLists.title" | translate }}</h1>
                <p class="text-muted-color mb-8">{{ "priceLists.text" | translate }}</p>

                <div class="card">
                    @switch (state()) {
                        @case ("loading") {
                            <p class="text-muted-color" role="status">{{ "priceLists.loading" | translate }}</p>
                        }
                        @case ("error") {
                            <p role="alert">{{ "priceLists.error" | translate }}</p>
                        }
                        @default {
                            @if (files().length === 0) {
                                <p class="text-muted-color">{{ "priceLists.empty" | translate }}</p>
                            } @else {
                                <ul class="list-none m-0 p-0">
                                    @for (file of files(); track file.fileName; let first = $first; let last = $last) {
                                        <li class="flex flex-wrap items-center justify-between gap-2 py-3"
                                            [class.border-b]="!last" [class.border-surface]="!last">
                                            <div>
                                                <span class="font-semibold tabular-nums">{{ file.publishedAt | date: "d. M. yyyy. HH:mm" }}</span>
                                                @if (first) {
                                                    <span class="ml-2 px-2 py-0.5 rounded-full text-xs font-semibold bg-primary text-primary-contrast">
                                                        {{ "priceLists.latest" | translate }}</span>
                                                }
                                                <span class="block text-sm text-muted-color">{{ file.reason }}</span>
                                            </div>
                                            <a class="inline-flex items-center gap-2 min-h-11 font-semibold text-primary"
                                               [href]="file.url" [attr.download]="file.fileName">
                                                {{ "priceLists.download" | translate }} <i class="pi pi-download" aria-hidden="true"></i></a>
                                        </li>
                                    }
                                </ul>
                            }
                        }
                    }
                </div>
            </div>
        </main>
    `,
})
export class PriceListsComponent {
    readonly files = signal<TrainingPriceListFile[]>([]);
    readonly state = signal<"loading" | "ready" | "error">("loading");

    constructor(http: HttpClient) {
        http.get<TrainingPriceListFile[]>(environment.apiUrl + "/price-lists/trainings").subscribe({
            next: (files) => {
                this.files.set(files);
                this.state.set("ready");
            },
            error: () => this.state.set("error"),
        });
    }
}
