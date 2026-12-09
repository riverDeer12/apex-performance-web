import { TestBed } from "@angular/core/testing";
import { TranslationService } from "./translation.service";
import { translations } from "./translations";

describe("TranslationService", () => {
  beforeEach(() => localStorage.removeItem("lang"));
  afterEach(() => localStorage.removeItem("lang"));

  const create = () => TestBed.inject(TranslationService);

  it("starts in Croatian", () => {
    const service = create();
    expect(service.language()).toBe("hr");
    expect(service.locale()).toBe("hr-HR");
  });

  it("starts in the saved language", () => {
    localStorage.setItem("lang", "de");
    expect(create().language()).toBe("de");
  });

  it("ignores an unknown saved language", () => {
    localStorage.setItem("lang", "fr");
    expect(create().language()).toBe("hr");
  });

  it("translates in the chosen language and saves it", () => {
    const service = create();

    service.setLanguage("en");
    TestBed.flushEffects();

    expect(service.t("landing.form.send")).toBe(translations.en["landing.form.send"]);
    expect(service.isEnglish()).toBeTrue();
    expect(service.locale()).toBe("en-GB");
    expect(localStorage.getItem("lang")).toBe("en");
  });

  it("shows the key when no language has it", () => {
    expect(create().t("no.such.key")).toBe("no.such.key");
  });

  it("falls back to English for a key missing in the language", () => {
    const service = create();
    const key = "test.onlyEnglish";
    (translations.en as Record<string, string>)[key] = "Only in English";

    try {
      expect(service.t(key)).toBe("Only in English");
    } finally {
      delete (translations.en as Record<string, string>)[key];
    }
  });
});
