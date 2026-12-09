import { TestBed } from "@angular/core/testing";
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from "@angular/router";
import { AdminGuard } from "./admin.guard";
import { AuthenticationService } from "../features/authentication/services/authentication.service";

describe("AdminGuard", () => {
  let authentication: jasmine.SpyObj<AuthenticationService>;
  let router: jasmine.SpyObj<Router>;
  let guard: AdminGuard;

  beforeEach(() => {
    authentication = jasmine.createSpyObj<AuthenticationService>("AuthenticationService", ["isUserLogged"]);
    router = jasmine.createSpyObj<Router>("Router", ["navigateByUrl"]);
    router.navigateByUrl.and.resolveTo(true);

    TestBed.configureTestingModule({
      providers: [
        { provide: AuthenticationService, useValue: authentication },
        { provide: Router, useValue: router },
      ],
    });

    guard = TestBed.inject(AdminGuard);
  });

  const activate = () => guard.canActivate({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot);

  it("lets a logged in user in", () => {
    authentication.isUserLogged.and.returnValue(true);

    expect(activate()).toBeTrue();
    expect(router.navigateByUrl).not.toHaveBeenCalled();
  });

  it("sends everyone else to the login", () => {
    authentication.isUserLogged.and.returnValue(false);

    expect(activate()).toBeFalse();
    expect(router.navigateByUrl).toHaveBeenCalledWith("/authentication/login");
  });
});
