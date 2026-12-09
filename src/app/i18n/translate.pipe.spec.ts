import { TestBed } from "@angular/core/testing";
import { TranslatePipe } from "./translate.pipe";
import { TranslationService } from "./translation.service";
import { translations } from "./translations";

describe("TranslatePipe", () => {
  beforeEach(() => localStorage.removeItem("lang"));

  it("follows the current language", () => {
    const pipe = TestBed.runInInjectionContext(() => new TranslatePipe());
    const service = TestBed.inject(TranslationService);

    expect(pipe.transform("menu.home")).toBe(translations.hr["menu.home"]);

    service.setLanguage("it");
    expect(pipe.transform("menu.home")).toBe(translations.it["menu.home"]);
  });
});
