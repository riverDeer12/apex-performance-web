import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Observable } from "rxjs";
import { TableModule } from "primeng/table";
import { ButtonDirective } from "primeng/button";
import { ConfirmationService, MessageService } from "primeng/api";
import { getErrorMessage } from "../../../constants/error-codes";
import { appointmentConfirmMessage, ApproveOrDecline, confirmApproveOrDecline } from "../../../shared/extensions/appointment-confirmations";
import { Appointment } from "../models/appointment";
import { AppointmentService } from "../services/appointment.service";
import { AppointmentsStatus } from "../../../shared/data-transfer-objects/appointments-status";
import { AuthenticationService } from "../../authentication/services/authentication.service";
import { Roles } from "../../../constants/roles";
import { TranslationService } from "../../../i18n/translation.service";
import { TranslatePipe } from "../../../i18n/translate.pipe";
import { UserAvatarComponent } from "../../../shared/components/user-avatar/user-avatar.component";

/**
 * Appointments created by clients
 * that are waiting for approval.
 */
@Component({
  selector: "app-pending-appointments",
  standalone: true,
  imports: [UserAvatarComponent, CommonModule, TableModule, ButtonDirective, TranslatePipe],
  templateUrl: "./pending-appointments.component.html",
})
export class PendingAppointmentsComponent implements OnInit {
  appointments!: Appointment[];

  // The appointment being approved or declined: its buttons wait for the answer.
  busyId: string | null = null;

  userRole: string;

  get userRoles(): typeof Roles {
    return Roles;
  }

  get canManage(): boolean {
    return this.userRole === Roles.Administrator || this.userRole === Roles.Coach;
  }

  constructor(
    private appointmentService: AppointmentService,
    private authenticationService: AuthenticationService,
    private messageService: MessageService,
    private translationService: TranslationService,
    private confirmationService: ConfirmationService,
  ) {
    this.userRole = this.authenticationService.getUserRole();
  }

  ngOnInit(): void {
    this.loadData();
  }

  // Approving charges each client a credit, declining can't be undone: both ask first.
  approve(appointment: Appointment): void {
    this.confirm(appointment, "approve", () =>
      this.run(appointment, this.appointmentService.approveAppointment(appointment.id),
        "appointmentsList.approvedDetail", "appointmentsList.approveFailed"));
  }

  decline(appointment: Appointment): void {
    this.confirm(appointment, "decline", () =>
      this.run(appointment, this.appointmentService.declineAppointment(appointment.id),
        "appointmentsList.declinedDetail", "appointmentsList.declineFailed"));
  }

  private confirm(appointment: Appointment, action: ApproveOrDecline, accept: () => void): void {
    confirmApproveOrDecline(this.confirmationService, this.translationService,
      this.translationService.t(`appointmentsList.${action}ConfirmHeader`),
      appointmentConfirmMessage(appointment, action, this.translationService), action, accept);
  }

  private run(appointment: Appointment, request: Observable<unknown>, doneKey: string, failedKey: string): void {
    this.busyId = appointment.id;
    request.subscribe({
      next: () => {
        this.busyId = null;
        this.messageService.add({
          severity: "success",
          summary: this.translationService.t("common.success"),
          detail: this.translationService.t(doneKey),
        });
        this.loadData();
      },
      error: (err) => {
        this.busyId = null;
        this.messageService.add({
          severity: "error",
          summary: this.translationService.t(failedKey),
          detail: getErrorMessage(err),
        });
        // Someone may have answered it meanwhile: show the current list.
        this.loadData();
      },
    });
  }

  private loadData(): void {
    this.appointmentService.getAppointments().subscribe({
      next: (data: AppointmentsStatus) => {
        this.appointments = (data?.pendingAppointments ?? []).map((x: Appointment) =>
          Object.assign(new Appointment(), x),
        );
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
