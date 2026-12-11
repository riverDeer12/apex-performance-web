import { TestBed, fakeAsync, flush } from "@angular/core/testing";
import { HttpClient, HttpContext, provideHttpClient, withInterceptors } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { Router } from "@angular/router";
import { DefaultInterceptor, SKIP_LOADER } from "./default.interceptor";
import { AuthenticationService } from "../features/authentication/services/authentication.service";
import { LoaderService } from "../shared/services/loader.service";

describe("DefaultInterceptor", () => {
  let http: HttpClient;
  let backend: HttpTestingController;
  let router: jasmine.SpyObj<Router>;
  let loader: jasmine.SpyObj<LoaderService>;
  let close: jasmine.Spy;
  let logged = true;

  const url = "https://example.com/api/clients";

  beforeEach(() => {
    logged = true;
    localStorage.setItem("token", "fake-token");
    sessionStorage.removeItem("sessionEnded");

    router = jasmine.createSpyObj<Router>("Router", ["navigateByUrl"]);
    router.navigateByUrl.and.resolveTo(true);
    close = jasmine.createSpy("close");
    loader = jasmine.createSpyObj<LoaderService>("LoaderService", ["open"]);
    loader.open.and.returnValue({ close } as any);

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([DefaultInterceptor])),
        provideHttpClientTesting(),
        { provide: Router, useValue: router },
        { provide: LoaderService, useValue: loader },
        { provide: AuthenticationService, useValue: { isUserLogged: () => logged } },
      ],
    });

    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    backend.verify();
    localStorage.removeItem("token");
    sessionStorage.removeItem("sessionEnded");
  });

  const fail = (status: number, requestUrl = url) => {
    http.get(requestUrl).subscribe({ error: () => {} });
    backend.expectOne(requestUrl).flush(null, { status, statusText: "Error" });
  };

  it("adds the saved token when the user is logged in", () => {
    http.get(url).subscribe();
    const request = backend.expectOne(url);
    expect(request.request.headers.get("Authorization")).toBe("Bearer fake-token");
    request.flush({});
  });

  it("sends no Authorization header when logged out", () => {
    logged = false;
    http.get(url).subscribe();
    const request = backend.expectOne(url);
    expect(request.request.headers.has("Authorization")).toBeFalse();
    request.flush({});
  });

  it("shows the loading overlay and closes it after the request", fakeAsync(() => {
    http.get(url).subscribe();
    expect(loader.open).toHaveBeenCalledTimes(1);
    backend.expectOne(url).flush({});
    flush();
    expect(close).toHaveBeenCalledTimes(1);
  }));

  it("does not show the overlay for background requests", fakeAsync(() => {
    http.get(url, { context: new HttpContext().set(SKIP_LOADER, true) }).subscribe();
    backend.expectOne(url).flush({});
    flush();
    expect(loader.open).not.toHaveBeenCalled();
  }));

  it("on 401 removes the token, remembers the ended session and opens the login page", fakeAsync(() => {
    fail(401);
    flush();
    expect(localStorage.getItem("token")).toBeNull();
    expect(sessionStorage.getItem("sessionEnded")).toBe("1");
    expect(router.navigateByUrl).toHaveBeenCalledWith("authentication/login");
  }));

  it("on 401 of a logged out user or of the logout itself does not say the session ended", fakeAsync(() => {
    fail(401, "https://example.com/api/authentication/logout");
    logged = false;
    fail(401);
    flush();
    expect(sessionStorage.getItem("sessionEnded")).toBeNull();
    expect(router.navigateByUrl).toHaveBeenCalledWith("authentication/login");
  }));

  it("opens the forbidden page on 403 and the error page on 500", fakeAsync(() => {
    fail(403);
    fail(500);
    flush();
    expect(router.navigateByUrl.calls.allArgs()).toEqual([["forbidden"], ["error"]]);
    expect(localStorage.getItem("token")).toBe("fake-token");
  }));

  it("keeps a request's own token and does not end the session on its errors", fakeAsync(() => {
    http.post(url, {}, { headers: { Authorization: "Bearer link-token" } }).subscribe({ error: () => {} });
    const request = backend.expectOne(url);
    expect(request.request.headers.get("Authorization")).toBe("Bearer link-token");
    request.flush(null, { status: 401, statusText: "Unauthorized" });
    flush();
    expect(localStorage.getItem("token")).toBe("fake-token");
    expect(sessionStorage.getItem("sessionEnded")).toBeNull();
    expect(router.navigateByUrl).not.toHaveBeenCalled();
  }));

  it("leaves other errors to the caller", fakeAsync(() => {
    let status = 0;
    http.get(url).subscribe({ error: (error) => (status = error.status) });
    backend.expectOne(url).flush(null, { status: 400, statusText: "Bad Request" });
    flush();
    expect(status).toBe(400);
    expect(router.navigateByUrl).not.toHaveBeenCalled();
  }));
});
