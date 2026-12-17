import { TestBed } from "@angular/core/testing";
import { of, throwError } from "rxjs";
import { ClientLockService } from "./client-lock.service";
import { ClientService } from "./client.service";
import { AuthenticationService } from "../../authentication/services/authentication.service";
import { Roles } from "../../../constants/roles";
import { Client } from "../models/client";

describe("ClientLockService", () => {
  let clientService: jasmine.SpyObj<ClientService>;
  let authentication: jasmine.SpyObj<AuthenticationService>;
  let service: ClientLockService;

  beforeEach(() => {
    clientService = jasmine.createSpyObj<ClientService>("ClientService", ["getCurrentClient"]);
    authentication = jasmine.createSpyObj<AuthenticationService>("AuthenticationService", ["getUserRole"]);

    TestBed.configureTestingModule({
      providers: [
        { provide: ClientService, useValue: clientService },
        { provide: AuthenticationService, useValue: authentication },
      ],
    });

    service = TestBed.inject(ClientLockService);
  });

  const client = (isLocked?: boolean) => ({ isLocked }) as Client;

  it("locks a client whose package is used up", () => {
    authentication.getUserRole.and.returnValue(Roles.Client);
    clientService.getCurrentClient.and.returnValue(of(client(true)));

    service.load();

    expect(service.locked()).toBeTrue();
  });

  it("leaves a client with credits or an older API open", () => {
    authentication.getUserRole.and.returnValue(Roles.Client);

    clientService.getCurrentClient.and.returnValue(of(client(false)));
    service.load();
    expect(service.locked()).toBeFalse();

    clientService.getCurrentClient.and.returnValue(of(client(undefined)));
    service.load();
    expect(service.locked()).toBeFalse();
  });

  it("never asks for staff and unlocks on the next login", () => {
    authentication.getUserRole.and.returnValue(Roles.Client);
    clientService.getCurrentClient.and.returnValue(of(client(true)));
    service.load();

    authentication.getUserRole.and.returnValue(Roles.Coach);
    clientService.getCurrentClient.calls.reset();
    service.load();

    expect(service.locked()).toBeFalse();
    expect(clientService.getCurrentClient).not.toHaveBeenCalled();
  });

  it("stays open when current-client fails", () => {
    authentication.getUserRole.and.returnValue(Roles.Client);
    clientService.getCurrentClient.and.returnValue(throwError(() => new Error("offline")));

    service.load();

    expect(service.locked()).toBeFalse();
  });
});
