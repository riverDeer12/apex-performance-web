import {Component, computed, inject} from '@angular/core';
import {ButtonModule} from 'primeng/button';
import {StyleClassModule} from 'primeng/styleclass';
import {AppConfigurator} from './app.configurator';
import {LayoutService} from '../service/layout.service';
import {TranslationService} from '../../i18n/translation.service';
import {LanguageSwitcherComponent} from './language-switcher/language-switcher.component';

import { TranslatePipe } from '../../i18n/translate.pipe';
@Component({
    selector: 'app-floating-configurator',
    standalone: true,
    imports: [ButtonModule, StyleClassModule, AppConfigurator, LanguageSwitcherComponent, TranslatePipe],
    template: `
        <div class="fixed flex gap-4 top-8 right-8">
            <div class="relative" style="visibility: hidden">
                <p-button icon="pi pi-palette" [ariaLabel]="'a11y.colors' | translate" pStyleClass="@next" enterFromClass="hidden"
                          enterActiveClass="animate-scalein" leaveToClass="hidden" leaveActiveClass="animate-fadeout"
                          [hideOnOutsideClick]="true" type="button" rounded />
                <app-configurator />
            </div>
            <app-language-switcher variant="floating" />
            <p-button type="button" (onClick)="toggleDarkMode()" [rounded]="true" [ariaLabel]="'a11y.darkMode' | translate"
                      [icon]="isDarkTheme() ? 'pi pi-moon' : 'pi pi-sun'" severity="secondary" />
        </div>
    `
})
export class AppFloatingConfigurator {
    LayoutService = inject(LayoutService);

    translationService = inject(TranslationService);

    isDarkTheme = computed(() => this.LayoutService.layoutConfig().darkTheme);

    toggleDarkMode() {
        localStorage.setItem("theme", "dark");
        this.LayoutService.layoutConfig.update((state) => ({...state, darkTheme: !state.darkTheme}));
    }

}
