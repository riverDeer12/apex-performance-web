import { TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { UserService } from "./user.service";
import { environment } from "../../../../environments/environment";

describe("UserService.resetPassword", () => {
  let service: UserService;
  let http: HttpTestingController;
  const url = `${environment.apiUrl}/users/reset-password`;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(UserService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it("sends the password link token with this request only", () => {
    service.resetPassword({ newPassword: "x" } as never, "link-token").subscribe();

    const request = http.expectOne(url);
    expect(request.request.headers.get("Authorization")).toBe("Bearer link-token");
    request.flush({});
  });

  it("uses the logged in session (cookie) without a link token", () => {
    service.resetPassword({ newPassword: "x" } as never).subscribe();

    const request = http.expectOne(url);
    expect(request.request.headers.has("Authorization")).toBeFalse();
    request.flush({});
  });
});
