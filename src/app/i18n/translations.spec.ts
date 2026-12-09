import { LANGUAGES } from "./translation.service";
import { translations } from "./translations";

describe("translations", () => {
  const english = Object.keys(translations.en);

  it("has a dictionary for every language of the language switch", () => {
    for (const language of LANGUAGES) {
      expect(translations[language.code]).withContext(language.code).toBeDefined();
    }
  });

  for (const language of ["hr", "it", "de"] as const) {
    it(`has every English key in "${language}"`, () => {
      const missing = english.filter((key) => !(key in translations[language]));
      expect(missing).withContext(`missing in ${language}`).toEqual([]);
    });

    it(`has no "${language}" key that English lacks`, () => {
      const extra = Object.keys(translations[language]).filter((key) => !(key in translations.en));
      expect(extra).withContext(`only in ${language}`).toEqual([]);
    });
  }

  it("has no empty texts", () => {
    for (const language of LANGUAGES) {
      const empty = Object.entries(translations[language.code])
        .filter(([, text]) => !text.trim())
        .map(([key]) => key);
      expect(empty).withContext(language.code).toEqual([]);
    }
  });
});
