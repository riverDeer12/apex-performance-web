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
import { MessageService } from "primeng/api";
import { getErrorMessage } from "../../constants/error-codes";
import { NextWeekPreview, PlannedAppointment } from "../appointments/recurring-appointments/models/next-week-preview";
import { Dialog } from "primeng/dialog";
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
    Dialog,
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
  ) {
    this.loadData();
    this.getDataStatus();
  }

  // The schedule is being generated, the button waits for the answer.
  generating = false;

  // What generating would make, shown before the coach confirms it.
  preview: NextWeekPreview | null = null;
  previewVisible = false;

  generateRecurringAppointments(): void {
    // Generating approves next week's appointments and takes a credit from every client,
    // so the coach first sees exactly which appointments are made and who is skipped.
    this.generating = true;
    this.recurringAppointmentService.previewNextWeek().subscribe({
      next: (preview) => {
        this.generating = false;
        this.preview = preview;
        this.previewVisible = true;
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

  // "utorak 30. 12. · 17:00–18:15" in the current language.
  plannedTime(appointment: PlannedAppointment): string {
    const locale = this.translationService.locale();
    const start = new Date(appointment.startTime);
    const end = new Date(appointment.endTime);
    const time = (x: Date) => x.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
    return `${start.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "numeric" })} · ${time(start)}–${time(end)}`;
  }

  confirmGenerate(): void {
    this.previewVisible = false;
    this.generateConfirmed();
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
            detail: made
              ? this.translationService.t("dashboard.appointmentsGeneratedCount").replace("{count}", String(this.preview?.appointmentsToMake ?? ""))
              : this.translationService.t("dashboard.nothingGenerated"),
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
