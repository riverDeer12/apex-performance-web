import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../../../environments/environment";
import { DefaultPostRequest } from "../../../shared/models/default-post-request";
import { DefaultUpdateRequest } from "../../../shared/models/default-update-request";
import { User } from "../models/user";
import { AuthResponse } from "../../authentication/models/auth-response";

@Injectable({
  providedIn: "root",
})
export class UserService {
  constructor(private http: HttpClient) {}

  /**
   * Token for opening background jobs (Hangfire)
   * dashboard, super admin only.
   */
  getJobsDashboardToken = () =>
    this.http.get<{ token: string }>(environment.apiUrl + "/background-jobs/dashboard-token");

  getAllUsers = () => this.http.get<User[]>(environment.apiUrl + "/users");
  getUser = (userId: string) =>
    this.http.get<User>(environment.apiUrl + "/users/" + userId);
  createUser = (request: DefaultPostRequest) =>
    this.http.post<User>(environment.apiUrl + "/users/", request);
  updateUser = (userId: string, request: DefaultUpdateRequest) =>
    this.http.put<User>(environment.apiUrl + "/users/" + userId, request);
  deleteUser = (userId: string) =>
    this.http.delete<User>(environment.apiUrl + "/users/" + userId);
  // linkToken: token from the password link, sent with this request only.
  resetPassword = (request: DefaultPostRequest, linkToken?: string) =>
    this.http.post<AuthResponse>(
      environment.apiUrl + "/users/reset-password",
      request,
      linkToken ? { headers: { Authorization: `Bearer ${linkToken}` } } : {},
    );
}
