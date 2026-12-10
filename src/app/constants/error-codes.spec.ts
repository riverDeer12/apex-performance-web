import { TestBed } from "@angular/core/testing";
import { TranslationService } from "../i18n/translation.service";
import { Language, translations } from "../i18n/translations";
import { API_ERROR_CODES, errorCodeMessage, errorMessageKey, getErrorMessage, UNEXPECTED_ERROR_KEY } from "./error-codes";

const apiError = (generalErrors?: string[]) => ({ error: { errors: { generalErrors } } });

const LANGUAGES: Language[] = ["hr", "en", "it", "de"];

describe("getErrorMessage", () => {
  let service: TranslationService;

  beforeEach(() => {
    localStorage.removeItem("lang");
    service = TestBed.inject(TranslationService);
  });
  afterEach(() => localStorage.removeItem("lang"));

  it("translates an API error code into the chosen language", () => {
    service.setLanguage("en");
    expect(getErrorMessage(apiError(["1102"]), service)).toBe("Incorrect username or password.");

    service.setLanguage("hr");
    expect(getErrorMessage(apiError(["1102"]), service)).toBe("Pogrešno korisničko ime ili lozinka.");

    service.setLanguage("it");
    expect(getErrorMessage(apiError(["1302"]), service)).toBe("Questa email esiste già.");

    service.setLanguage("de");
    expect(getErrorMessage(apiError(["1003"]), service)).toBe("Das Passwort muss mindestens 8 Zeichen lang sein.");
  });

  it("uses the app's TranslationService when none is passed", () => {
    expect(TranslationService.current).toBe(service);

    service.setLanguage("hr");
    expect(getErrorMessage(apiError(["1500"]))).toBe(translations.hr["errors.1500"]);

    service.setLanguage("en");
    expect(getErrorMessage(apiError(["1500"]))).toBe(translations.en["errors.1500"]);
  });

  it("uses only the first general error", () => {
    service.setLanguage("en");
    expect(getErrorMessage(apiError(["1302", "1301"]), service)).toBe("This email already exists.");
  });

  it("shows plain text from the API as it is", () => {
    expect(getErrorMessage(apiError(["Termin je popunjen."]), service)).toBe("Termin je popunjen.");
  });

  it("falls back to a generic message without general errors", () => {
    service.setLanguage("hr");
    const generic = translations.hr[UNEXPECTED_ERROR_KEY];
    expect(generic).toBe("Došlo je do neočekivane greške.");
    expect(getErrorMessage(undefined, service)).toBe(generic);
    expect(getErrorMessage({ status: 0 }, service)).toBe(generic);
    expect(getErrorMessage(apiError([]), service)).toBe(generic);
    expect(getErrorMessage(apiError(), service)).toBe(generic);
  });

  it("codes are unique and four digits", () => {
    for (const code of API_ERROR_CODES) {
      expect(code).toMatch(/^\d{4}$/);
    }
    expect(new Set(API_ERROR_CODES).size).toBe(API_ERROR_CODES.length);
  });

  for (const language of LANGUAGES) {
    it(`has a text for every error code in "${language}"`, () => {
      const keys = [...API_ERROR_CODES.map(errorMessageKey), UNEXPECTED_ERROR_KEY];
      const missing = keys.filter((key) => !translations[language][key]?.trim());
      expect(missing).withContext(`missing in ${language}`).toEqual([]);
    });

    it(`has no error text in "${language}" for a code the app does not know`, () => {
      const unknown = Object.keys(translations[language])
        .filter((key) => key.startsWith("errors.") && key !== UNEXPECTED_ERROR_KEY)
        .filter((key) => !API_ERROR_CODES.includes(key.slice("errors.".length)));
      expect(unknown).withContext(language).toEqual([]);
    });
  }

  it("Croatian texts use the formal \"Vi\" like the rest of the web", () => {
    expect(translations.hr["errors.1500"]).toContain("Pričekajte");
    expect(translations.hr["errors.1103"]).toContain("Vaš");
  });
});

describe("errorCodeMessage", () => {
  it("translates known codes and leaves the rest to the caller", () => {
    const service = TestBed.inject(TranslationService);
    service.setLanguage("it");
    expect(errorCodeMessage("1003", service)).toBe("La password deve contenere almeno 8 caratteri.");
    expect(errorCodeMessage("1001 Riga 4: nome mancante", service)).toBeUndefined();
    expect(errorCodeMessage("9999", service)).toBeUndefined();
  });
});
