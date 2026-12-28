import { Component, computed, inject } from "@angular/core";
import { Roles } from "../../constants/roles";
import { MenuItem } from "primeng/api";
import { RouterModule } from "@angular/router";
import { CommonModule, NgOptimizedImage } from "@angular/common";
import { StyleClassModule } from "primeng/styleclass";
import { AppConfigurator } from "./app.configurator";
import { LayoutService } from "../service/layout.service";
import { AuthenticationService } from "../../features/authentication/services/authentication.service";
import { ProfileService } from "../../features/profile/services/profile.service";
import { UserPictureService } from "../../shared/components/user-avatar/user-picture.service";
import { ButtonLabel } from "primeng/button";
import { TranslationService } from "../../i18n/translation.service";
import { TranslatePipe } from "../../i18n/translate.pipe";
import { LanguageSwitcherComponent } from "./language-switcher/language-switcher.component";
import { NotificationsBellComponent } from "../../features/notifications/components/notifications-bell/notifications-bell.component";

@Component({
  selector: "app-topbar",
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    StyleClassModule,
    AppConfigurator,
    NgOptimizedImage,
    TranslatePipe,
    LanguageSwitcherComponent,
    NotificationsBellComponent,
  ],
  template: ` <div class="layout-topbar" [class.topbar-client-mode]="roleTag()?.mode === 'client'">
    <div class="layout-topbar-logo-container">
      <button
        class="layout-menu-button layout-topbar-action"
        (click)="layoutService.onMenuToggle()"
        [attr.aria-label]="'a11y.menu' | translate"
      >
        <i class="pi pi-bars"></i>
      </button>
      <a class="layout-topbar-logo" routerLink="/">
        <img
          [ngSrc]="
            !layoutService.isDarkTheme()
              ? 'assets/images/logo_light.svg'
              : 'assets/images/logo_dark.svg'
          "
          width="602"
          height="262"
          alt="Apex Performance"
        />
      </a>
    </div>

    <div class="layout-topbar-actions">
      <div class="layout-config-menu">
        <!-- Color picker is off: display none, so the invisible button no longer takes up topbar room. -->
        <div class="relative hidden">
          <button
            class="layout-topbar-action layout-topbar-action-highlight"
            pStyleClass="@next"
            enterFromClass="hidden"
            enterActiveClass="animate-scalein"
            leaveToClass="hidden"
            leaveActiveClass="animate-fadeout"
            [hideOnOutsideClick]="true"
            [attr.aria-label]="'a11y.colors' | translate"
          >
            <i class="pi pi-palette"></i>
          </button>
          <app-configurator />
        </div>
        <app-language-switcher variant="topbar" />
        <button
          type="button"
          class="layout-topbar-action"
          (click)="toggleDarkMode()"
          [attr.aria-label]="'a11y.darkMode' | translate"
        >
          <i
            class="mx-2"
            [ngClass]="{
              'pi ': true,
              'pi-moon': layoutService.isDarkTheme(),
              'pi-sun': !layoutService.isDarkTheme(),
            }"
          ></i>
        </button>
        <!-- Outside the collapsible menu, so phones see the badge too. -->
        <app-notifications-bell />
      </div>

      <button
        class="layout-topbar-menu-button layout-topbar-action"
        pStyleClass="@next"
        enterFromClass="hidden"
        enterActiveClass="animate-scalein"
        leaveToClass="hidden"
        leaveActiveClass="animate-fadeout"
        [hideOnOutsideClick]="true"
        [attr.aria-label]="'a11y.moreActions' | translate"
      >
        <i class="pi pi-ellipsis-v"></i>
      </button>

      <div class="layout-topbar-menu hidden lg:block">
        <div class="layout-topbar-menu-content">
          <a
            routerLink="/admin/profile"
            class="layout-topbar-action topbar-profile-link"
            [attr.aria-label]="('topbar.profile' | translate) + ': ' + displayName() + (roleTag() ? ', ' + (roleTag()!.key | translate) : '')"
          >
            <img
              *ngIf="profileService.pictureUrl() as pictureUrl; else noPicture"
              class="topbar-avatar"
              [src]="pictureUrl"
              alt=""
            />
            <ng-template #noPicture>
              <i class="pi pi-user mx-2"></i>
            </ng-template>
            <strong class="topbar-name">{{ displayName() }}</strong>
            <small *ngIf="roleTag() as tag" class="topbar-role" [ngClass]="'topbar-role-' + tag.mode">{{ tag.key | translate }}</small>
          </a>
          <button (click)="logOut()" type="button" class="layout-topbar-action">
            <i class="pi pi-sign-out mx-2"></i> {{ "topbar.logOut" | translate }}
          </button>
        </div>
      </div>
    </div>
  </div>`,
})
export class AppTopbar {
  items!: MenuItem[];

  username!: string;

  // Name and surname, or the username for accounts without them.
  displayName = computed(() => {
    const profile = this.profileService.profile();
    const name = [profile?.firstName, profile?.lastName].filter((x) => !!x).join(" ");
    return name || profile?.username || this.username;
  });

  // Who is working: shown next to the name so nobody mistakes the account or the
  // mode, above all a coach in their own client profile and the superadmin.
  roleTag = computed((): { key: string; mode: "client" | "superadmin" | "staff" } | null => {
    const profile = this.profileService.profile();
    const roles = this.authenticationService.getLoggedUserRoles();
    if (profile?.isCoachInClientProfile) return { key: "topbar.roleCoachAsClient", mode: "client" };
    if (roles.includes(Roles.SuperAdmin)) return { key: "topbar.roleSuperAdmin", mode: "superadmin" };
    if (roles.includes(Roles.Administrator)) return { key: "topbar.roleAdministrator", mode: "staff" };
    if (roles.includes(Roles.Coach)) return { key: "topbar.roleCoach", mode: "staff" };
    return null;
  });

  constructor(
    public layoutService: LayoutService,
    public translationService: TranslationService,
    private authenticationService: AuthenticationService,
    public profileService: ProfileService,
  ) {
    this.username = this.authenticationService.getLoggedUserUsername();
    this.profileService.load();
  }

  

  toggleDarkMode() {

    localStorage.setItem("theme", "dark");

    this.layoutService.layoutConfig.update((state) => ({
      ...state,
      darkTheme: !state.darkTheme,
    }));
  }

  private readonly userPictures = inject(UserPictureService);

  logOut(): void {
    this.profileService.clear();
    this.userPictures.clear();
    this.authenticationService.logOut("/authentication/login");
  }
}
