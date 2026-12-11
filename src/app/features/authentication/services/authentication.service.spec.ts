import { TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { Router } from "@angular/router";
import { AuthenticationService } from "./authentication.service";
import { Roles } from "../../../constants/roles";
import { environment } from "../../../../environments/environment";
import { fakeJwt, inSeconds } from "../../../../testing/jwt";

describe("AuthenticationService", () => {
  let service: AuthenticationService;
  let http: HttpTestingController;
  let router: jasmine.SpyObj<Router>;

  const logIn = (payload: Record<string, unknown>) =>
    localStorage.setItem("session", fakeJwt({ exp: inSeconds(3600), name: "ana", permissions: [], ...payload }));

  beforeEach(() => {
    localStorage.removeItem("session");
    router = jasmine.createSpyObj<Router>("Router", ["navigateByUrl"]);
    router.navigateByUrl.and.resolveTo(true);

    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), { provide: Router, useValue: router }],
    });

    service = TestBed.inject(AuthenticationService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem("session");
  });

  it("is logged out without a token", () => {
    expect(service.isUserLogged()).toBeFalse();
  });

  it("is logged in until the token expires", () => {
    logIn({ role: Roles.Client });
    expect(service.isUserLogged()).toBeTrue();

    logIn({ role: Roles.Client, exp: inSeconds(-60) });
    expect(service.isUserLogged()).toBeFalse();
  });

  it("reads one role or several from the token", () => {
    logIn({ role: Roles.Coach });
    expect(service.getLoggedUserRoles()).toEqual([Roles.Coach]);

    logIn({ role: [Roles.Coach, Roles.Administrator] });
    expect(service.getLoggedUserRoles()).toEqual([Roles.Coach, Roles.Administrator]);
  });

  it("shows administrators and super admins the administrator view", () => {
    logIn({ role: [Roles.Coach, Roles.Administrator] });
    expect(service.getUserRole()).toBe(Roles.Administrator);

    logIn({ role: Roles.SuperAdmin });
    expect(service.getUserRole()).toBe(Roles.Administrator);
  });

  it("tells coaches and clients apart", () => {
    logIn({ role: Roles.Coach });
    expect(service.getUserRole()).toBe(Roles.Coach);

    logIn({ role: Roles.Client });
    expect(service.getUserRole()).toBe(Roles.Client);
  });

  it("lets a super admin into every role", () => {
    logIn({ role: Roles.SuperAdmin });
    expect(service.validateUserRole(Roles.Coach)).toBeTrue();

    logIn({ role: Roles.Client });
    expect(service.validateUserRole(Roles.Client)).toBeTrue();
    expect(service.validateUserRole(Roles.Coach)).toBeFalse();
  });

  it("checks permissions and the user name from the token", () => {
    logIn({ role: Roles.Coach, name: "gabriel", permissions: ["Clients.View"] });

    expect(service.checkPermission("Clients.View")).toBeTrue();
    expect(service.checkPermission("Clients.Delete")).toBeFalse();
    expect(service.getLoggedUserUsername()).toBe("gabriel");
  });

  it("validates the token of a link by its expiry", () => {
    expect(service.validateToken(fakeJwt({ exp: inSeconds(600) }))).toBeTrue();
    expect(service.validateToken(fakeJwt({ exp: inSeconds(-1) }))).toBeFalse();
  });

  it("registers on the API", () => {
    service.register({ firstName: "Ana" } as never).subscribe();

    const request = http.expectOne(`${environment.apiUrl}/users/register`);
    expect(request.request.method).toBe("POST");
    expect(request.request.body).toEqual({ firstName: "Ana" });
    request.flush({});
  });

  it("keeps only the claims of the login token, never the signed token", () => {
    const token = fakeJwt({ exp: inSeconds(3600), name: "ana", role: Roles.Coach, permissions: [] });

    service.saveSession(token);

    const saved = localStorage.getItem("session")!;
    expect(saved).not.toContain("signature");
    expect(saved).toBe(token.split(".").slice(0, 2).join(".") + ".");
    expect(service.isUserLogged()).toBeTrue();
    expect(service.getLoggedUserUsername()).toBe("ana");
  });

  it("removes the full token saved by older versions", () => {
    localStorage.setItem("token", "old-login-token");
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), { provide: Router, useValue: router }],
    });
    http = TestBed.inject(HttpTestingController);

    TestBed.inject(AuthenticationService);

    expect(localStorage.getItem("token")).toBeNull();
  });

  it("is logged out when the saved session can't be read", () => {
    localStorage.setItem("session", "not-a-jwt");
    expect(service.isUserLogged()).toBeFalse();
  });

  it("logs out on the server, removes the session and leaves", () => {
    logIn({ role: Roles.Client });

    service.logOut("/authentication/login");

    http.expectOne(`${environment.apiUrl}/authentication/logout`).flush({});
    expect(localStorage.getItem("session")).toBeNull();
    expect(router.navigateByUrl).toHaveBeenCalledWith("/authentication/login");
  });

  it("logs out without calling the server when the session is over", () => {
    service.logOut("/");

    http.expectNone(`${environment.apiUrl}/authentication/logout`);
    expect(router.navigateByUrl).toHaveBeenCalledWith("/");
  });
});
