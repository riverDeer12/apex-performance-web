import { TestBed } from "@angular/core/testing";
import { LayoutService } from "./layout.service";

describe("LayoutService theme", () => {
  let savedTheme: string | null;
  const root = document.documentElement;

  beforeEach(() => {
    savedTheme = localStorage.getItem("theme");
    root.classList.remove("app-dark");
  });

  afterEach(() => {
    if (savedTheme === null) localStorage.removeItem("theme");
    else localStorage.setItem("theme", savedTheme);
    root.classList.remove("app-dark");
  });

  it("applies the saved dark theme as soon as the service starts", () => {
    localStorage.setItem("theme", "dark");
    const service = TestBed.inject(LayoutService);

    expect(service.isDarkTheme()).toBeTrue();
    expect(root.classList.contains("app-dark")).toBeTrue();
  });

  it("starts light without a saved dark theme", () => {
    localStorage.removeItem("theme");
    const service = TestBed.inject(LayoutService);

    expect(service.isDarkTheme()).toBeFalse();
    expect(root.classList.contains("app-dark")).toBeFalse();
  });

  it("remembers the light theme when dark mode is turned off", () => {
    localStorage.setItem("theme", "dark");
    const service = TestBed.inject(LayoutService);

    service.toggleDarkMode({ darkTheme: false });

    expect(root.classList.contains("app-dark")).toBeFalse();
    expect(localStorage.getItem("theme")).toBe("light");
  });
});
