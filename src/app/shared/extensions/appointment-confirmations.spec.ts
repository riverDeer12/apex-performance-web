import { TestBed } from "@angular/core/testing";
import { ConfirmationService, Confirmation } from "primeng/api";
import { TranslationService } from "../../i18n/translation.service";
import { Appointment } from "../../features/appointments/models/appointment";
import { AppointmentRequest } from "../../features/appointments/appointment-requests/models/appointment-request";
import { appointmentConfirmMessage, confirmApproveOrDecline, requestConfirmMessage } from "./appointment-confirmations";

describe("appointment confirmations", () => {
  let translation: TranslationService;

  beforeEach(() => {
    localStorage.removeItem("lang");
    TestBed.configureTestingModule({});
    translation = TestBed.inject(TranslationService);
    translation.setLanguage("hr");
  });

  const appointment = (): Appointment => Object.assign(new Appointment(), {
    id: "a1",
    startTime: new Date(2026, 11, 30, 17, 0),
    clients: [{ firstName: "Ana", lastName: "Horvat" }, { firstName: "Marko", lastName: "Kovač" }],
  });

  const request = (type: string): AppointmentRequest => Object.assign(new AppointmentRequest(), {
    id: "r1",
    type: { name: type },
    sender: { firstName: "Ana", lastName: "Horvat" },
    appointment: appointment(),
  });

  it("names the clients, the time and the credit for approving an appointment", () => {
    const message = appointmentConfirmMessage(appointment(), "approve", translation);
    expect(message).toContain("Ana Horvat, Marko Kovač");
    expect(message).toContain("17:00");
    expect(message).toContain("kredit");
  });

  it("says declining can't be undone", () => {
    expect(appointmentConfirmMessage(appointment(), "decline", translation)).toContain("ne može poništiti");
  });

  it("warns that approving a cancelation cancels the whole appointment", () => {
    const message = requestConfirmMessage(request("CancelationRequest"), "approve", translation);
    expect(message).toContain("Ana Horvat");
    expect(message).toContain("cijeli termin");
  });

  it("says a join charges the client a credit", () => {
    expect(requestConfirmMessage(request("JoinRequest"), "approve", translation)).toContain("skida mu se jedan kredit");
  });

  it("works without the appointment of a request", () => {
    const withoutAppointment = Object.assign(request("JoinRequest"), { appointment: undefined });
    const message = requestConfirmMessage(withoutAppointment, "decline", translation);
    expect(message.startsWith("Ana Horvat. ")).toBeTrue();
  });

  it("focuses Go back and runs the action only when accepted", () => {
    const confirmation = new ConfirmationService();
    let asked: Confirmation | undefined;
    confirmation.requireConfirmation$.subscribe((x) => (asked = x ?? undefined));
    let ran = false;

    confirmApproveOrDecline(confirmation, translation, "Odbiti termin?", "poruka", "decline", () => (ran = true));

    expect(asked?.defaultFocus).toBe("reject");
    expect(asked?.acceptButtonProps?.severity).toBe("danger");
    expect(ran).toBeFalse();
    asked?.accept?.();
    expect(ran).toBeTrue();
  });
});
