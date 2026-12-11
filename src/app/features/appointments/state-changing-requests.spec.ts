import { TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { Observable } from "rxjs";
import { environment } from "../../../environments/environment";
import { AppointmentService } from "./services/appointment.service";
import { AppointmentRequestService } from "./appointment-requests/services/appointment-request.service";
import { RecurringAppointmentService } from "./recurring-appointments/services/recurring-appointment.service";
import { TimeSlotService } from "../time-slots/services/time-slot.service";
import { AuthenticationService } from "../authentication/services/authentication.service";

// Actions that change data go by POST: a GET may be repeated or prefetched by the browser.
describe("requests that change data", () => {
  let http: HttpTestingController;
  const api = environment.apiUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  const cases: [string, () => Observable<unknown>, string][] = [
    ["approve an appointment", () => TestBed.inject(AppointmentService).approveAppointment("a1"), "/appointments/approve/a1"],
    ["decline an appointment", () => TestBed.inject(AppointmentService).declineAppointment("a1"), "/appointments/decline/a1"],
    ["cancel an appointment", () => TestBed.inject(AppointmentService).cancelAppointment("a1"), "/appointments/cancel/a1"],
    ["approve a request", () => TestBed.inject(AppointmentRequestService).approveAppointmentRequest("r1"), "/appointment-requests/approve/r1"],
    ["decline a request", () => TestBed.inject(AppointmentRequestService).declineAppointmentRequest("r1"), "/appointment-requests/decline/r1"],
    ["join an appointment", () => TestBed.inject(AppointmentRequestService).sendJoinRequest("a1"), "/appointment-requests/join/a1"],
    ["generate next week", () => TestBed.inject(RecurringAppointmentService).generateNextWeekRecurringAppointments(), "/recurring-appointments/generate-next-week"],
    ["switch a recurring appointment", () => TestBed.inject(RecurringAppointmentService).changeClientRecurringAppointmentActivity("ra1"), "/recurring-appointments/ra1/activity"],
    ["switch a coach's time slot", () => TestBed.inject(TimeSlotService).changeCoachTimeSlotActivity("t1", "c1"), "/time-slots/t1/coach/c1/activity"],
    ["confirm the email", () => TestBed.inject(AuthenticationService).notifyMailConfirmation("link-token"), "/authentication/mail-confirmation"],
  ];

  for (const [name, call, path] of cases) {
    it(`sends "${name}" by POST`, () => {
      call().subscribe();

      const request = http.expectOne(api + path);
      expect(request.request.method).toBe("POST");
      request.flush({});
    });
  }
});
