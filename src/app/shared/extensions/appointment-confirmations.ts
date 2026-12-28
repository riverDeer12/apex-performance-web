import { ConfirmationService } from "primeng/api";
import { TranslationService } from "../../i18n/translation.service";
import { Appointment } from "../../features/appointments/models/appointment";
import { AppointmentRequest } from "../../features/appointments/appointment-requests/models/appointment-request";

/** "Tuesday, 30. 12. at 17:00" in the current language, for confirmations about an appointment. */
export function describeAppointmentTime(startTime: Date | string | undefined | null, translation: TranslationService): string {
  if (!startTime) return "";
  const start = new Date(startTime);
  const locale = translation.locale();
  const day = start.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "numeric" });
  const time = start.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
  return `${day} ${translation.t("appointmentsList.at")} ${time}`;
}

export type ApproveOrDecline = "approve" | "decline";

// Without a time (or names) the " · " before it would be left hanging.
const tidy = (message: string) => message.replace(/ · (?=\.)/, "").replace(/^ · /, "").replace(/^\. /, "");

/** Message of the confirmation for approving or declining a requested appointment, with the effect on credits. */
export function appointmentConfirmMessage(appointment: Appointment, action: ApproveOrDecline, translation: TranslationService): string {
  const clients = (appointment.clients ?? []).map((x) => `${x.firstName} ${x.lastName}`.trim()).join(", ");
  return tidy(translation.t(`appointmentsList.${action}ConfirmMessage`)
    .replace("{when}", describeAppointmentTime(appointment.startTime, translation))
    .replace("{clients}", clients));
}

/** Approving a cancelation cancels the whole appointment, a join charges the client a credit. */
export function requestConfirmMessage(request: AppointmentRequest, action: ApproveOrDecline, translation: TranslationService): string {
  const key = action === "decline"
    ? "appointmentRequests.declineConfirmMessage"
    : request.type?.name === "CancelationRequest"
      ? "appointmentRequests.approveCancelationMessage"
      : request.type?.name === "JoinRequest"
        ? "appointmentRequests.approveJoinMessage"
        : "appointmentRequests.approveOtherMessage";
  const sender = request.sender ? `${request.sender.firstName} ${request.sender.lastName}`.trim() : "";
  return tidy(translation.t(key)
    .replace("{sender}", sender)
    .replace("{when}", describeAppointmentTime(request.appointment?.startTime, translation)));
}

/**
 * Asks before approving or declining (an appointment or a request): focus on "Go back",
 * Enter doesn't confirm. Accept runs only when confirmed.
 */
export function confirmApproveOrDecline(
  confirmation: ConfirmationService,
  translation: TranslationService,
  header: string,
  message: string,
  action: ApproveOrDecline,
  accept: () => void,
): void {
  confirmation.confirm({
    header,
    message,
    icon: action === "approve" ? "pi pi-question-circle" : "pi pi-exclamation-triangle",
    closable: true,
    closeOnEscape: true,
    defaultFocus: "reject",
    rejectButtonProps: { label: translation.t("appointmentsList.confirmBack"), severity: "secondary", outlined: true },
    acceptButtonProps: {
      label: translation.t(`appointmentsList.${action}ConfirmAccept`),
      severity: action === "approve" ? "success" : "danger",
    },
    accept,
  });
}
