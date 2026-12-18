import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { AppFloatingConfigurator } from '../../../layout/component/app.floatingconfigurator';
import { TranslatePipe } from '../../../i18n/translate.pipe';

// The user lacks the rights for the page.
@Component({
    selector: 'app-forbidden',
    standalone: true,
    imports: [RouterModule, AppFloatingConfigurator, ButtonModule, TranslatePipe],
    template: `
        <app-floating-configurator/>
        <main class="flex items-center justify-center min-h-screen overflow-hidden bg-surface-50 dark:bg-surface-950 px-6">
            <div class="w-full max-w-[36rem] bg-surface-0 dark:bg-surface-900 py-16 px-8 sm:px-16 flex flex-col items-center text-center rounded-3xl">
                <img class="error-logo logo-for-light" src="assets/images/logo_light.svg" alt="Apex Performance" width="240" height="104" />
                <img class="error-logo logo-for-dark" src="assets/images/logo_dark.svg" alt="Apex Performance" width="240" height="104" />
                <span class="text-primary font-bold text-3xl mt-8" aria-hidden="true">403</span>
                <h1 class="text-surface-900 dark:text-surface-0 font-bold text-3xl lg:text-4xl mt-2 mb-3">{{ "error.forbiddenTitle" | translate }}</h1>
                <p class="text-surface-600 dark:text-surface-200 mb-8">{{ "error.forbiddenText" | translate }}</p>
                <p-button [label]="'error.home' | translate" routerLink="/"/>
            </div>
        </main>`,
    styles: [`
        .error-logo { width: 15rem; height: auto; }
    `]
})
export class Forbidden {}
