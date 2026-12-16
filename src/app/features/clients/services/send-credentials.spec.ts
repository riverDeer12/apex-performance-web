import { TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { ClientService } from "./client.service";
import { CoachService } from "../../coaches/services/coach.service";
import { environment } from "../../../../environments/environment";

describe("Sending login details again", () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it("posts for a client", () => {
    TestBed.inject(ClientService).sendCredentials("c1").subscribe();

    const request = http.expectOne(`${environment.apiUrl}/clients/c1/send-credentials`);
    expect(request.request.method).toBe("POST");
    request.flush(null, { status: 204, statusText: "No Content" });
  });

  it("posts for a coach", () => {
    TestBed.inject(CoachService).sendCredentials("k1").subscribe();

    const request = http.expectOne(`${environment.apiUrl}/coaches/k1/send-credentials`);
    expect(request.request.method).toBe("POST");
    request.flush(null, { status: 204, statusText: "No Content" });
  });
});
