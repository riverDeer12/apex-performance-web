import { Component, Input } from "@angular/core";
import { AppointmentRequest } from "../../models/appointment-request";
import { Button } from "primeng/button";
import { CommonModule, DatePipe } from "@angular/common";
import { TableModule } from "primeng/table";
import { AppointmentRequestService } from "../../services/appointment-request.service";
import { ConfirmationService, MessageService } from "primeng/api";
import { Observable } from "rxjs";
import { getErrorMessage } from "../../../../../constants/error-codes";
import { ApproveOrDecline, confirmApproveOrDecline, requestConfirmMessage } from "../../../../../shared/extensions/appointment-confirmations";
import { HelperService } from "../../../../../shared/services/helper.service";
import { AuthenticationService } from "../../../../authentication/services/authentication.service";
import { Roles } from "../../../../../constants/roles";
import { TranslationService } from "../../../../../i18n/translation.service";
import { TranslatePipe } from "../../../../../i18n/translate.pipe";
import { UserAvatarComponent } from "../../../../../shared/components/user-avatar/user-avatar.component";

@Component({
  selector: "app-appointments-requests-list",
  imports: [UserAvatarComponent, CommonModule, Button, DatePipe, TableModule, TranslatePipe],
  templateUrl: "./appointments-requests-list.component.html",
  styleUrl: "./appointments-requests-list.component.scss",
})
export class AppointmentsRequestsListComponent {
  @Input() appointmentRequests!: AppointmentRequest[];

  userRole!: string;

  // The request being approved or declined: its buttons wait for the answer.
  busyId: string | null = null;

  get userRoles(): typeof Roles {
    return Roles;
  }

  get showActionButtons(): boolean {
    return this.userRole !== Roles.Client;
  }

  constructor(
    private appointmentRequestService: AppointmentRequestService,
    private messageService: MessageService,
    private authenticationService: AuthenticationService,
    private helperService: HelperService,
    private translationService: TranslationService,
    private confirmationService: ConfirmationService,
  ) {
    this.userRole = this.authenticationService.getUserRole();
  }

  // Approving a cancelation cancels the whole appointment, a join charges a credit: both ask first.
  approve(appointmentRequest: AppointmentRequest): void {
    this.confirm(appointmentRequest, "approve", () =>
      this.run(appointmentRequest, this.appointmentRequestService.approveAppointmentRequest(appointmentRequest.id),
        "appointmentRequests.approvedDetail", "appointmentRequests.approveFailed"));
  }

  decline(appointmentRequest: AppointmentRequest): void {
    this.confirm(appointmentRequest, "decline", () =>
      this.run(appointmentRequest, this.appointmentRequestService.declineAppointmentRequest(appointmentRequest.id),
        "appointmentRequests.declinedDetail", "appointmentRequests.declineFailed"));
  }

  private confirm(appointmentRequest: AppointmentRequest, action: ApproveOrDecline, accept: () => void): void {
    confirmApproveOrDecline(this.confirmationService, this.translationService,
      this.translationService.t(`appointmentRequests.${action}ConfirmHeader`),
      requestConfirmMessage(appointmentRequest, action, this.translationService), action, accept);
  }

  private run(appointmentRequest: AppointmentRequest, request: Observable<unknown>, doneKey: string, failedKey: string): void {
    this.busyId = appointmentRequest.id;
    request.subscribe({
      next: () => {
        this.busyId = null;
        this.messageService.add({
          severity: "success",
          summary: this.translationService.t("common.success"),
          detail: this.translationService.t(doneKey),
        });
        this.helperService.triggerDataRefresh(true);
      },
      error: (err) => {
        this.busyId = null;
        this.messageService.add({
          severity: "error",
          summary: this.translationService.t(failedKey),
          detail: getErrorMessage(err),
        });
        // Someone may have answered it meanwhile: show the current list.
        this.helperService.triggerDataRefresh(true);
      },
    });
  }
}
