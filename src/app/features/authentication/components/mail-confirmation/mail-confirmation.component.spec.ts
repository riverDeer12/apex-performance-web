import { TestBed } from "@angular/core/testing";
import { ActivatedRoute, Router } from "@angular/router";
import { of, throwError } from "rxjs";
import { MailConfirmationComponent } from "./mail-confirmation.component";
import { AuthenticationService } from "../../services/authentication.service";

describe("MailConfirmationComponent", () => {
  let auth: jasmine.SpyObj<AuthenticationService>;
  let router: jasmine.SpyObj<Router>;

  const create = (token?: string) => {
    TestBed.configureTestingModule({
      imports: [MailConfirmationComponent],
      providers: [
        { provide: AuthenticationService, useValue: auth },
        { provide: Router, useValue: router },
        { provide: ActivatedRoute, useValue: { queryParams: of(token ? { token } : {}) } },
      ],
    });
    TestBed.overrideComponent(MailConfirmationComponent, { set: { template: "" } });
    const component = TestBed.createComponent(MailConfirmationComponent).componentInstance;
    component.ngOnInit();
    return component;
  };

  beforeEach(() => {
    localStorage.removeItem("session");
    auth = jasmine.createSpyObj<AuthenticationService>("AuthenticationService", ["validateToken", "notifyMailConfirmation"]);
    router = jasmine.createSpyObj<Router>("Router", ["navigateByUrl"]);
    router.navigateByUrl.and.resolveTo(true);
  });

  afterEach(() => localStorage.removeItem("session"));

  it("confirms the email with the link token without signing the visitor in", () => {
    auth.validateToken.and.returnValue(true);
    auth.notifyMailConfirmation.and.returnValue(of({}));

    const component = create("link-token");

    expect(auth.notifyMailConfirmation).toHaveBeenCalledWith("link-token");
    expect(localStorage.getItem("session")).toBeNull();
    expect(component.state()).toBe("confirmed");
  });

  it("keeps the visitor's own login", () => {
    localStorage.setItem("session", "own-token");
    auth.validateToken.and.returnValue(true);
    auth.notifyMailConfirmation.and.returnValue(of({}));

    create("link-token");

    expect(localStorage.getItem("session")).toBe("own-token");
  });

  it("says so when the confirmation fails", () => {
    auth.validateToken.and.returnValue(true);
    auth.notifyMailConfirmation.and.returnValue(throwError(() => ({ status: 401 })));

    expect(create("link-token").state()).toBe("failed");
  });

  it("opens the login page for a missing, expired or malformed token", () => {
    create();
    auth.validateToken.and.returnValue(false);
    TestBed.resetTestingModule();
    create("expired");
    auth.validateToken.and.throwError("malformed");
    TestBed.resetTestingModule();
    create("garbage");

    expect(auth.notifyMailConfirmation).not.toHaveBeenCalled();
    expect(router.navigateByUrl).toHaveBeenCalledTimes(3);
    expect(router.navigateByUrl).toHaveBeenCalledWith("/authentication/login");
  });

  it("sends the visitor to the login page afterwards", () => {
    auth.validateToken.and.returnValue(true);
    auth.notifyMailConfirmation.and.returnValue(of({}));

    create("link-token").login();

    expect(router.navigateByUrl).toHaveBeenCalledWith("/authentication/login");
  });
});
