import { Injectable } from "@angular/core";
import { environment } from "../../../../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { RecurringAppointment } from "../models/recurring-appointment";
import { NextWeekPreview } from "../models/next-week-preview";
import { DefaultPostRequest } from "../../../../shared/models/default-post-request";

@Injectable({
  providedIn: "root",
})
export class RecurringAppointmentService {

  constructor(private http: HttpClient) {}

  getRecurringAppointments = () =>
    this.http.get<RecurringAppointment[]>(
      environment.apiUrl + "/recurring-appointments",
    );

  changeClientRecurringAppointmentActivity = (recurringAppointmentId: string) =>
      this.http.post<RecurringAppointment>(
          environment.apiUrl + "/recurring-appointments/" + recurringAppointmentId + "/activity",
          {},
      );

  createRecurringAppointment = (request: DefaultPostRequest) =>
    this.http.post<RecurringAppointment>(
      environment.apiUrl + "/recurring-appointments/",
      request,
    );

  updateRecurringAppointment = (
    recurringAppointmentId: string,
    request: DefaultPostRequest,
  ) =>
    this.http.put<RecurringAppointment>(
      environment.apiUrl + "/recurring-appointments/" + recurringAppointmentId,
      request,
    );

  // What generating would make, changes nothing.
  previewNextWeek = () =>
      this.http.get<NextWeekPreview>(environment.apiUrl + "/recurring-appointments/next-week/preview");

  // 201 when appointments were made, 204 when there was nothing to make
  // (none of the recurring appointments could be made), so the status is kept.
  generateNextWeekRecurringAppointments = () =>
      this.http.post(
          environment.apiUrl + "/recurring-appointments/generate-next-week",
          {},
          { observe: "response" },
      );
}
