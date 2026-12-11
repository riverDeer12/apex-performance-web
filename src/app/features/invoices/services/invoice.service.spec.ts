import { TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { InvoiceService } from "./invoice.service";
import { environment } from "../../../../environments/environment";

describe("InvoiceService", () => {
  let service: InvoiceService;
  let http: HttpTestingController;
  const url = `${environment.apiUrl}/invoices`;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(InvoiceService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it("lists invoices of one client and plan, all without a filter", () => {
    service.getInvoices({ clientId: "c1", plan: "OnlineCoaching" }).subscribe();
    service.getInvoices().subscribe();

    http.expectOne(`${url}?clientId=c1&plan=OnlineCoaching`).flush([]);
    http.expectOne(url).flush([]);
  });

  it("sends, marks paid and cancels by POST, as they change data", () => {
    service.sendInvoice("i1").subscribe();
    service.markPaid("i1").subscribe();
    service.cancelInvoice("i1").subscribe();

    for (const action of ["send", "paid", "cancel"]) {
      const request = http.expectOne(`${url}/i1/${action}`);
      expect(request.request.method).withContext(action).toBe("POST");
      request.flush({});
    }
  });

  it("downloads the PDF as a file", () => {
    service.downloadPdf("i1").subscribe();

    const request = http.expectOne(`${url}/i1/pdf`);
    expect(request.request.responseType).toBe("blob");
    request.flush(new Blob(["%PDF"]));
  });
});
