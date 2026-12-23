import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, TestRequest, provideHttpClientTesting } from "@angular/common/http/testing";
import { provideRouter } from "@angular/router";
import { LandingComponent } from "./landing.component";
import { environment } from "../../../environments/environment";
import { LayoutService } from "../../layout/service/layout.service";

describe("LandingComponent", () => {
  let fixture: ComponentFixture<LandingComponent>;
  let component: LandingComponent;
  let http: HttpTestingController;
  let packages: TestRequest;

  const fill = () => {
    component.name.set(" Ana Horvat ");
    component.email.set("ana@example.com");
    component.phone.set("");
    component.message.set("Želim početi trenirati.");
    component.consent.set(true);
  };

  const element = () => fixture.nativeElement as HTMLElement;

  const isFormOnScreen = () => {
    const form = document.getElementById("upit")?.getBoundingClientRect();
    return !!form && form.top < window.innerHeight && form.bottom > 0;
  };

  beforeEach(() => {
    localStorage.removeItem("session");
    localStorage.setItem("lang", "hr");

    TestBed.configureTestingModule({
      imports: [LandingComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });

    fixture = TestBed.createComponent(LandingComponent);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    packages = http.expectOne(`${environment.apiUrl}/price-lists/trainings/packages`);
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem("lang");
    localStorage.removeItem("theme");
    document.documentElement.classList.remove("app-dark");
  });

  it("shows both programs, the online prices and private coaching by arrangement", () => {
    const text = element().textContent ?? "";

    expect(text).toContain("Online coaching");
    expect(text).toContain("Private coaching");
    expect(component.packages().map((x) => `${x.trainings}:${x.price}`)).toEqual(["8:280", "10:320", "12:360"]);
    expect(element().querySelectorAll(".price-list li").length).toBe(3);
    expect(element().querySelector(".price-agreement")?.textContent).toContain("Cijena po dogovoru");
  });

  it("shows the anchor price of each package from the API", () => {
    packages.flush({
      anchorPriceDate: "2.5.2025.",
      packages: [{ trainings: 8, price: 280, anchorPrice: 270 }, { trainings: 10, price: 320, anchorPrice: null }],
    });
    fixture.detectChanges();

    const rows = element().querySelectorAll(".price-list li");
    expect(rows.length).toBe(2);
    expect(rows[0].querySelector(".anchor")?.textContent).toContain("Bazna cijena (2.5.2025.): 270 €");
    expect(rows[1].querySelector(".anchor")).toBeNull();
  });

  it("keeps the built-in prices when the packages can't be loaded", () => {
    packages.flush("", { status: 500, statusText: "Server Error" });
    fixture.detectChanges();

    expect(component.packages().map((x) => x.price)).toEqual([280, 320, 360]);
  });

  it("links the price lists in the footer", () => {
    expect(element().querySelector('a[href="/cjenici"]')).not.toBeNull();
  });

  it("opens a WhatsApp chat with the coach, the message in the visitor's language", () => {
    component.setLanguage("hr");
    fixture.detectChanges();
    const links = Array.from(element().querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/385993544895?text="]'));

    expect(links.length).toBe(2);
    expect(decodeURIComponent(links[0].href.split("text=")[1])).toBe("Pozdrav, zanima me trening u Apex Performanceu.");

    component.setLanguage("en");
    fixture.detectChanges();
    expect(decodeURIComponent(links[0].href.split("text=")[1])).toContain("Hi, I'm interested");
  });

  it("shows the inquiry button at the bottom only past the hero, not over the form or the cookie banner", () => {
    localStorage.setItem("cookie-consent", "rejected");
    component.cookieConsent.choice.set("rejected");
    expect(component.showStickyCta()).toBeFalse();

    spyOnProperty(window, "scrollY").and.returnValue(800);
    component.onScroll();
    expect(component.showStickyCta()).toBe(!isFormOnScreen());

    component.cookieConsent.reopen();
    expect(component.showStickyCta()).toBeFalse();
    localStorage.removeItem("cookie-consent");
  });

  it("offers the cookie settings in the footer", () => {
    component.cookieConsent.choice.set("accepted");
    const button = [...element().querySelectorAll(".footer button")].find((x) => x.textContent?.includes("Postavke kolačića"));
    (button as HTMLButtonElement).click();
    expect(component.cookieConsent.choice()).toBeNull();
  });

  it("shows the FAQ", () => {
    expect(element().querySelectorAll(".faq details").length).toBe(component.faq.length);
  });

  it("shows sample testimonials, marked as samples, only outside production", () => {
    expect(component.showTestimonials).toBe(!environment.production);

    if (component.showTestimonials) {
      const samples = element().querySelectorAll(".testimonial .sample");
      expect(samples.length).toBe(component.testimonials.length);
    }
  });

  it("offers the login to visitors", () => {
    expect(element().querySelector('a[href="/authentication/login"]')).not.toBeNull();
  });

  it("can be sent only with a name, a valid email, a message and the consent", () => {
    expect(component.valid()).toBeFalse();

    fill();
    expect(component.valid()).toBeTrue();

    component.email.set("ana@");
    expect(component.valid()).toBeFalse();

    fill();
    component.message.set("Bok");
    expect(component.valid()).toBeFalse();

    fill();
    component.consent.set(false);
    expect(component.valid()).toBeFalse();
  });

  it("does not send an incomplete inquiry", () => {
    component.send();

    http.expectNone(`${environment.apiUrl}/inquiries`);
    expect(component.state()).toBe("idle");
  });

  it("says what is missing once the visitor tried to send, and focuses the first field", () => {
    fixture.detectChanges();
    expect(element().querySelectorAll(".field-error").length).toBe(0);

    component.name.set("Ana");
    component.send();
    fixture.detectChanges();

    const errors = Array.from(element().querySelectorAll(".field-error")).map((e) => e.id);
    expect(errors).toEqual(["inquiry-email-error", "inquiry-message-error", "inquiry-consent-error"]);
    expect(document.activeElement?.id).toBe("inquiry-email");
    expect(element().querySelector("#inquiry-email")?.getAttribute("aria-invalid")).toBe("true");
    expect(element().querySelector("#inquiry-name")?.getAttribute("aria-invalid")).toBe("false");

    fill();
    fixture.detectChanges();
    expect(element().querySelectorAll(".field-error").length).toBe(0);
    http.expectNone(`${environment.apiUrl}/inquiries`);
  });

  it("notes that private coaching is in Rijeka only while it is chosen", () => {
    component.program.set("PrivateCoaching");
    fixture.detectChanges();
    expect(element().querySelector("form .hint")).not.toBeNull();

    component.program.set("OnlineCoaching");
    fixture.detectChanges();
    expect(element().querySelector("form .hint")).toBeNull();
  });

  it("sends the inquiry trimmed, with the chosen program", () => {
    fill();
    component.ask("OnlineCoaching");

    component.send();
    expect(component.state()).toBe("sending");

    const request = http.expectOne(`${environment.apiUrl}/inquiries`);
    expect(request.request.method).toBe("POST");
    expect(request.request.body).toEqual({
      program: "OnlineCoaching",
      name: "Ana Horvat",
      email: "ana@example.com",
      phone: null,
      message: "Želim početi trenirati.",
      website: "",
    });

    request.flush(null, { status: 204, statusText: "No Content" });
    expect(component.state()).toBe("sent");
  });

  it("does not send twice while sending", () => {
    fill();
    component.send();
    component.send();

    http.expectOne(`${environment.apiUrl}/inquiries`).flush(null);
  });

  it("says when too many inquiries were sent", () => {
    fill();
    component.send();

    http.expectOne(`${environment.apiUrl}/inquiries`)
      .flush({}, { status: 429, statusText: "Too Many Requests" });

    expect(component.state()).toBe("limit");
  });

  it("says when the inquiry was not sent", () => {
    fill();
    component.send();

    http.expectOne(`${environment.apiUrl}/inquiries`)
      .flush({}, { status: 503, statusText: "Service Unavailable" });

    expect(component.state()).toBe("error");
  });

  it("starts a new inquiry after one was sent", () => {
    fill();
    component.send();
    http.expectOne(`${environment.apiUrl}/inquiries`).flush(null);

    component.newInquiry();

    expect(component.state()).toBe("idle");
    expect(component.message()).toBe("");
    expect(component.name()).toBe(" Ana Horvat ");
  });

  it("switches the language", () => {
    component.setLanguage("de");
    fixture.detectChanges();

    expect(component.translationService.language()).toBe("de");
    expect((element().querySelector(".language select") as HTMLSelectElement).value).toBe("de");
  });

  it("switches the theme of the whole app and remembers it", () => {
    const layout = TestBed.inject(LayoutService);
    const dark = component.isDark();

    component.toggleTheme();

    expect(component.isDark()).toBe(!dark);
    expect(layout.isDarkTheme()).toBe(!dark);
    expect(localStorage.getItem("theme")).toBe(dark ? "light" : "dark");
  });
});
