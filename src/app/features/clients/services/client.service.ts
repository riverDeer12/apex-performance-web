import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../../../environments/environment";
import { DefaultPostRequest } from "../../../shared/models/default-post-request";
import { DefaultUpdateRequest } from "../../../shared/models/default-update-request";
import { Client } from "../models/client";

@Injectable({
  providedIn: "root",
})
export class ClientService {
  constructor(private http: HttpClient) {}

  getClients = () => this.http.get<Client[]>(environment.apiUrl + "/clients");

  getClientsByCoachId = (coachId: string) =>
    this.http.get<Client[]>(environment.apiUrl + "/clients/coach/" + coachId);

  getCoachesClients = (request: DefaultPostRequest) =>
    this.http.post<Client[]>(environment.apiUrl + "/clients/coaches", request);

  getCurrentClient = () =>
    this.http.get<Client>(environment.apiUrl + "/clients/current-client");

  createClient = (request: DefaultPostRequest) =>
    this.http.post<Client>(environment.apiUrl + "/clients/", request);

  updateClient = (clientId: string, request: DefaultUpdateRequest) =>
    this.http.put<Client>(environment.apiUrl + "/clients/" + clientId, request);

  // A new email with a link for setting the password (the link in the first one expired or the email was lost).
  sendCredentials = (clientId: string) =>
    this.http.post<void>(environment.apiUrl + "/clients/" + clientId + "/send-credentials", {});

  deleteClient = (clientId: string) =>
    this.http.delete<Client>(environment.apiUrl + "/clients/" + clientId);
}
