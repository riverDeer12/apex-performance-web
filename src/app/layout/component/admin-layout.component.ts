import { Component, Renderer2, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { AppTopbar } from './app.topbar';
import { AppSidebar } from './app.sidebar';
import { AppFooter } from './app.footer';
import { AppPageHeader } from './app.page-header';
import { LayoutService } from '../service/layout.service';
import { RulesAcceptanceDialogComponent } from '../../features/rules/components/rules-acceptance-dialog/rules-acceptance-dialog.component';
import { ClientLockService } from '../../features/clients/services/client-lock.service';
import { TranslatePipe } from '../../i18n/translate.pipe';

@Component({
    selector: 'app-layout',
    standalone: true,
    imports: [CommonModule, AppTopbar, AppSidebar, RouterModule, AppFooter, AppPageHeader, RulesAcceptanceDialogComponent, TranslatePipe],
    template: `<div class="layout-wrapper" [ngClass]="containerClass">
        <app-topbar></app-topbar>
        <app-sidebar></app-sidebar>
        <div class="layout-main-container">
            <div class="layout-main">
                <!-- Package used up: only the profile stays open (ClientLockService). -->
                <ng-container *ngIf="clientLockService.locked() && !onProfile; else page">
                    <div class="card flex flex-col items-center text-center gap-4 py-10">
                        <i class="pi pi-lock text-primary" style="font-size: 2.5rem"></i>
                        <h2 class="m-0">{{ 'clientLock.title' | translate }}</h2>
                        <p class="m-0 max-w-xl">{{ 'clientLock.text' | translate }}</p>
                        <a routerLink="/admin/profile" class="p-button p-component no-underline">
                            <i class="pi pi-user mr-2"></i>{{ 'clientLock.profile' | translate }}
                        </a>
                    </div>
                </ng-container>
                <ng-template #page>
                    <app-page-header></app-page-header>
                    <router-outlet></router-outlet>
                </ng-template>
            </div>
            <app-footer></app-footer>
        </div>
        <div class="layout-mask animate-fadein"></div>
        <app-rules-acceptance-dialog></app-rules-acceptance-dialog>
    </div> `
})
export class AdminLayout {
    overlayMenuOpenSubscription: Subscription;

    menuOutsideClickListener: any;

    @ViewChild(AppSidebar) appSidebar!: AppSidebar;

    @ViewChild(AppTopbar) appTopBar!: AppTopbar;

    // The profile is the only page a locked client can open.
    onProfile = false;

    constructor(
        public layoutService: LayoutService,
        public renderer: Renderer2,
        public router: Router,
        public clientLockService: ClientLockService
    ) {
        this.clientLockService.load();
        this.onProfile = this.isProfileUrl(this.router.url);

        this.overlayMenuOpenSubscription = this.layoutService.overlayOpen$.subscribe(() => {
            if (!this.menuOutsideClickListener) {
                this.menuOutsideClickListener = this.renderer.listen('document', 'click', (event) => {
                    if (this.isOutsideClicked(event)) {
                        this.hideMenu();
                    }
                });
            }

            if (this.layoutService.layoutState().staticMenuMobileActive) {
                this.blockBodyScroll();
            }
        });

        this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
            this.onProfile = this.isProfileUrl((event as NavigationEnd).urlAfterRedirects);
            this.hideMenu();
        });
    }

    private isProfileUrl(url: string): boolean {
        return url.split(/[?#]/)[0] === '/admin/profile';
    }

    isOutsideClicked(event: MouseEvent) {
        const sidebarEl = document.querySelector('.layout-sidebar');
        const topbarEl = document.querySelector('.layout-menu-button');
        const eventTarget = event.target as Node;

        return !(sidebarEl?.isSameNode(eventTarget) || sidebarEl?.contains(eventTarget) || topbarEl?.isSameNode(eventTarget) || topbarEl?.contains(eventTarget));
    }

    hideMenu() {
        this.layoutService.layoutState.update((prev) => ({ ...prev, overlayMenuActive: false, staticMenuMobileActive: false, menuHoverActive: false }));
        if (this.menuOutsideClickListener) {
            this.menuOutsideClickListener();
            this.menuOutsideClickListener = null;
        }
        this.unblockBodyScroll();
    }

    blockBodyScroll(): void {
        if (document.body.classList) {
            document.body.classList.add('blocked-scroll');
        } else {
            document.body.className += ' blocked-scroll';
        }
    }

    unblockBodyScroll(): void {
        if (document.body.classList) {
            document.body.classList.remove('blocked-scroll');
        } else {
            document.body.className = document.body.className.replace(new RegExp('(^|\\b)' + 'blocked-scroll'.split(' ').join('|') + '(\\b|$)', 'gi'), ' ');
        }
    }

    get containerClass() {
        return {
            'layout-overlay': this.layoutService.layoutConfig().menuMode === 'overlay',
            'layout-static': this.layoutService.layoutConfig().menuMode === 'static',
            'layout-static-inactive': this.layoutService.layoutState().staticMenuDesktopInactive && this.layoutService.layoutConfig().menuMode === 'static',
            'layout-overlay-active': this.layoutService.layoutState().overlayMenuActive,
            'layout-mobile-active': this.layoutService.layoutState().staticMenuMobileActive
        };
    }

    ngOnDestroy() {
        if (this.overlayMenuOpenSubscription) {
            this.overlayMenuOpenSubscription.unsubscribe();
        }

        if (this.menuOutsideClickListener) {
            this.menuOutsideClickListener();
        }
    }
}
