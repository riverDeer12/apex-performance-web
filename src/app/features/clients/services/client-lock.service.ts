import { Injectable, signal } from "@angular/core";
import { AuthenticationService } from "../../authentication/services/authentication.service";
import { Roles } from "../../../constants/roles";
import { Client } from "../models/client";
import { ClientService } from "./client.service";

/**
 * Client with individual trainings whose package is used up (no credits and
 * no approved training still to come, `isLocked` from current-client): the
 * admin layout shows only the profile, everything else says it is available
 * again once the credits are topped up.
 */
@Injectable({
  providedIn: "root",
})
export class ClientLockService {
  readonly locked = signal(false);

  constructor(
    private clientService: ClientService,
    private authenticationService: AuthenticationService,
  ) {}

  /** Called by the admin layout, so every login asks again. */
  load(): void {
    this.locked.set(false);

    if (this.authenticationService.getUserRole() !== Roles.Client) return;

    this.clientService.getCurrentClient().subscribe({
      next: (client: Client) => this.locked.set(client.isLocked === true),
      // Without the answer the app stays open, it is asked again on the next load.
      error: () => {},
    });
  }
}
