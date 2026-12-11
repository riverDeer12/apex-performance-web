import { Injectable } from "@angular/core";
import { environment } from "../../../../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { RecurringAppointment } from "../models/recurring-appointment";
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

  generateNextWeekRecurringAppointments = () =>
      this.http.post<boolean>(
          environment.apiUrl + "/recurring-appointments/generate-next-week",
          {},
      );
}
