import { Component, OnInit, signal } from "@angular/core";
import { AuthenticationService } from "../../services/authentication.service";
import { ActivatedRoute, Router } from "@angular/router";
import { Button } from "primeng/button";
import { ReactiveFormsModule } from "@angular/forms";
import { AppConfigurator } from "../../../../layout/component/app.configurator";
import { MessageService } from "primeng/api";
import { TranslationService } from "../../../../i18n/translation.service";
import { TranslatePipe } from "../../../../i18n/translate.pipe";

@Component({
  selector: "app-mail-confirmation",
  imports: [Button, ReactiveFormsModule, AppConfigurator, TranslatePipe],
  providers: [MessageService],
  templateUrl: "./mail-confirmation.component.html",
  styleUrl: "./mail-confirmation.component.scss",
})
export class MailConfirmationComponent implements OnInit {
  constructor(
    private authenticationService: AuthenticationService,
    private translationService: TranslationService,
    private messageService: MessageService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  state = signal<"pending" | "confirmed" | "failed">("pending");

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      const token = params["token"];

      if (!token || !this.isValid(token)) {
        this.router.navigateByUrl("/authentication/login").then();
        return;
      }

      // The token only confirms the email, it is not saved as a login:
      // the user signs in with their own username and password afterwards.
      this.authenticationService.notifyMailConfirmation(token).subscribe({
        next: () => {
          this.state.set("confirmed");
          this.messageService.add({
            severity: "success",
            summary: this.translationService.t("common.success"),
            detail: this.translationService.t("mailConfirmation.successDetail"),
          });
        },
        error: () => this.state.set("failed"),
      });
    });
  }

  login(): void {
    this.router.navigateByUrl("/authentication/login").then();
  }

  private isValid(token: string): boolean {
    try {
      return this.authenticationService.validateToken(token);
    } catch {
      return false;
    }
  }
}
