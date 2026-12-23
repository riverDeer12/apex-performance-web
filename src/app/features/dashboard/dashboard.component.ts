import { TodayOverviewComponent } from "./components/today-overview/today-overview.component";
import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { DialogService } from "primeng/dynamicdialog";
import { AuthenticationService } from "../authentication/services/authentication.service";
import { Appointment } from "../appointments/models/appointment";
import { AppointmentService } from "../appointments/services/appointment.service";
import { OccupiedAppointment } from "../appointments/models/occupied-appointment";
import { AppointmentsStatus } from "../../shared/data-transfer-objects/appointments-status";
import { Roles } from "../../constants/roles";
import { AppointmentsRequestsListComponent } from "../appointments/appointment-requests/components/appointments-requests-list/appointments-requests-list.component";
import { AppointmentRequestService } from "../appointments/appointment-requests/services/appointment-request.service";
import { AppointmentRequest } from "../appointments/appointment-requests/models/appointment-request";
import { HelperService } from "../../shared/services/helper.service";
import { Button } from "primeng/button";
import { ConfirmationService, MessageService } from "primeng/api";
import { getErrorMessage } from "../../constants/error-codes";
import { RecurringAppointmentService } from "../appointments/recurring-appointments/services/recurring-appointment.service";
import { ClientService } from "../clients/services/client.service";
import { Client } from "../clients/models/client";
import { ProgressBarModule } from "primeng/progressbar";
import { Card } from "primeng/card";
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { EntityType } from '../../enums/entity-type';
import { ActionType } from '../../enums/action-type';
import { TranslationService } from '../../i18n/translation.service';
import { TranslatePipe } from '../../i18n/translate.pipe';
import { AppointmentsCalendarComponent } from './components/appointments-calendar/appointments-calendar.component';
import { ClientGoalCardComponent } from '../client-goals/components/client-goal-card/client-goal-card.component';
import { MonthlyReviewsListComponent } from '../monthly-reviews/components/monthly-reviews-list/monthly-reviews-list.component';

@Component({
  selector: "app-dashboard",
  standalone: true,
  imports: [
    CommonModule,
    AppointmentsRequestsListComponent,
    Button,
    ProgressBarModule,
    Card,
    TranslatePipe,
    AppointmentsCalendarComponent,
    ClientGoalCardComponent,
    MonthlyReviewsListComponent,
    TodayOverviewComponent,
  ],
  providers: [DialogService],
  templateUrl: "./dashboard.component.html",
  styleUrl: "./dashboard.component.scss",
})
export class DashboardComponent {
  approvedAppointments!: Appointment[];

  occupiedAppointments: OccupiedAppointment[] = [];

  appointmentRequests!: AppointmentRequest[];

  userRole!: string;

  loggedUserCredits!: number;

  // Client registered on the web, no coach assigned yet.
  waitingForCoach = false;

  get userRoles(): typeof Roles {
    return Roles;
  }

  constructor(
    private authenticationService: AuthenticationService,
    private translationService: TranslationService,
    private appointmentRequestService: AppointmentRequestService,
    private appointmentService: AppointmentService,
    private clientService: ClientService,
    private dialogService: DialogService,
    private recurringAppointmentService: RecurringAppointmentService,
    private messageService: MessageService,
    private helperService: HelperService,
    private confirmationService: ConfirmationService,
  ) {
    this.loadData();
    this.getDataStatus();
  }

  // The schedule is being generated, the button waits for the answer.
  generating = false;

  generateRecurringAppointments(): void {
    // Generating approves next week's appointments and takes a credit from every
    // client, so it is confirmed first.
    this.confirmationService.confirm({
      header: this.translationService.t("dashboard.generateConfirmHeader"),
      message: this.translationService.t("dashboard.generateConfirmMessage"),
      icon: "pi pi-calendar-plus",
      closable: true,
      closeOnEscape: true,
      defaultFocus: "reject",
      rejectButtonProps: {
        label: this.translationService.t("dashboard.generateConfirmReject"),
        severity: "secondary",
        outlined: true,
      },
      acceptButtonProps: {
        label: this.translationService.t("dashboard.generateConfirmAccept"),
      },
      accept: () => this.generateConfirmed(),
    });
  }

  private generateConfirmed(): void {
    this.generating = true;

    this.recurringAppointmentService
      .generateNextWeekRecurringAppointments()
      .subscribe({
        next: (response) => {
          this.generating = false;
          const made = response.status !== 204;
          this.messageService.add({
            severity: made ? "success" : "info",
            summary: this.translationService.t(made ? "common.success" : "dashboard.nothingGeneratedSummary"),
            detail: this.translationService.t(made ? "dashboard.appointmentsGenerated" : "dashboard.nothingGenerated"),
            life: made ? 3000 : 8000,
          });

          this.loadData();
        },
        error: (err) => {
          this.generating = false;
          this.messageService.add({
            severity: "error",
            summary: this.translationService.t("dashboard.generateFailed"),
            detail: getErrorMessage(err),
          });
        },
      });
  }

  openCreateDialog() {
    const dialogRef = this.dialogService.open(DialogFormComponent, {
      header: this.translationService.t("dashboard.addNewAppointment"),
      data: {
        contentType: EntityType.Appointment,
        formType: ActionType.Create,
        dialogId: "createAppointmentForm",
      },
    });

    dialogRef.onClose.subscribe((response: any) => {
      this.loadData();
    });
  }

  private getDataStatus() {
    this.helperService.getDataStatus().subscribe((data) => {
      this.loadData();
    });
  }

  private loadData(): void {
    this.userRole = this.authenticationService.getUserRole();
    this.loadAppointmentRequests();
    this.loadAppointments();

    if (this.userRole == Roles.Client) {
      this.getAppointmentsLeft();
      this.loadOccupiedAppointments();
    }
  }

  private getAppointmentsLeft(): void {
    this.clientService.getCurrentClient().subscribe({
      next: (data: Client) => {
        this.loggedUserCredits = data.credits;
        this.waitingForCoach = data.hasCoach === false;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  private loadAppointmentRequests() {
    this.appointmentRequestService.getPendingAppointmentRequests().subscribe({
      next: (data: AppointmentRequest[]) => {
        if (data) {
          this.appointmentRequests = data.map((x: AppointmentRequest) =>
            Object.assign(new AppointmentRequest(), x),
          );
        } else {
          this.appointmentRequests = [];
        }
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  private loadOccupiedAppointments(): void {
    this.appointmentService.getOccupiedAppointments().subscribe({
      next: (data: OccupiedAppointment[]) => {
        this.occupiedAppointments = data ?? [];
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  private loadAppointments(): void {
    this.appointmentService.getAppointments().subscribe({
      next: (data: AppointmentsStatus) => {
        if (data) {
          this.approvedAppointments = data.approvedAppointments.map(
            (x: Appointment) => Object.assign(new Appointment(), x),
          );
        }
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
