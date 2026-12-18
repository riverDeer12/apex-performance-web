import { TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { provideRouter } from "@angular/router";
import { PriceListsComponent } from "./price-lists.component";
import { environment } from "../../../environments/environment";

describe("PriceListsComponent", () => {
  beforeEach(() => {
    localStorage.setItem("lang", "hr");
    TestBed.configureTestingModule({
      imports: [PriceListsComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
  });

  afterEach(() => localStorage.removeItem("lang"));

  it("lists the files newest first with a download link and marks the first as current", () => {
    const fixture = TestBed.createComponent(PriceListsComponent);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne(`${environment.apiUrl}/price-lists/trainings`).flush([
      { fileName: "A_19122026_0730.CSV", publishedAt: "2026-12-19T06:30:00Z", reason: "Dnevna objava", url: "https://x/a" },
      { fileName: "B_18122026_2200.CSV", publishedAt: "2026-12-18T21:00:00Z", reason: "Promjena cijene", url: "https://x/b" },
    ]);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const links = element.querySelectorAll("a[download]");
    expect(links.length).toBe(2);
    expect(links[0].getAttribute("href")).toBe("https://x/a");
    expect(element.querySelectorAll("li")[0].textContent).toContain("Važeći");
    expect(element.querySelectorAll("li")[1].textContent).not.toContain("Važeći");
  });

  it("says when there is no price list yet", () => {
    const fixture = TestBed.createComponent(PriceListsComponent);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne(`${environment.apiUrl}/price-lists/trainings`).flush([]);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain("Još nema objavljenih cjenika.");
  });
});
