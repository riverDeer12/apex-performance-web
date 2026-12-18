import { TestBed } from "@angular/core/testing";
import { CookieConsentService } from "./cookie-consent.service";

describe("CookieConsentService", () => {
  let loaded: number;

  beforeEach(() => {
    localStorage.removeItem("cookie-consent");
    loaded = 0;
    window.apexLoadAnalytics = () => loaded++;
  });

  afterEach(() => {
    localStorage.removeItem("cookie-consent");
    delete window.apexLoadAnalytics;
  });

  it("asks until the visitor chooses", () => {
    expect(TestBed.inject(CookieConsentService).choice()).toBeNull();
  });

  it("loads analytics only after accepting and remembers the choice", () => {
    const service = TestBed.inject(CookieConsentService);

    service.accept();

    expect(loaded).toBe(1);
    expect(service.choice()).toBe("accepted");
    expect(localStorage.getItem("cookie-consent")).toBe("accepted");
  });

  it("never loads analytics after rejecting", () => {
    const service = TestBed.inject(CookieConsentService);

    service.reject();

    expect(loaded).toBe(0);
    expect(localStorage.getItem("cookie-consent")).toBe("rejected");
  });

  it("reads an earlier choice and shows the banner again from the settings link", () => {
    localStorage.setItem("cookie-consent", "rejected");
    const service = TestBed.inject(CookieConsentService);

    expect(service.choice()).toBe("rejected");
    service.reopen();
    expect(service.choice()).toBeNull();
  });
});
