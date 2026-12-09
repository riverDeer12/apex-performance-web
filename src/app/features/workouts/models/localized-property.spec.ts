import { LocalizedProperty, getTranslation } from "./localized-property";

const property = (translations: Record<string, string>): LocalizedProperty => ({ translations });

describe("getTranslation", () => {
  const all = property({ HR: "Čučanj", EN: "Squat", IT: "Squat IT" });

  it("returns the text in the app language, whatever the case of the code", () => {
    expect(getTranslation(all, "hr")).toBe("Čučanj");
    expect(getTranslation(all, "it")).toBe("Squat IT");
    expect(getTranslation(property({ en: "Squat" }), "en")).toBe("Squat");
  });

  it("falls back from Croatian to English", () => {
    expect(getTranslation(property({ EN: "Squat", IT: "Squat IT" }), "hr")).toBe("Squat");
  });

  it("falls back from other languages to English, then Croatian", () => {
    expect(getTranslation(all, "de")).toBe("Squat");
    expect(getTranslation(property({ HR: "Čučanj", IT: "Squat IT" }), "de")).toBe("Čučanj");
  });

  it("uses any available text and skips empty translations", () => {
    expect(getTranslation(property({ IT: "Squat IT" }), "de")).toBe("Squat IT");
    expect(getTranslation(property({ HR: "", EN: "Squat" }), "hr")).toBe("Squat");
  });

  it("returns an empty text without translations", () => {
    expect(getTranslation(null, "hr")).toBe("");
    expect(getTranslation(undefined, "en")).toBe("");
    expect(getTranslation(property({}), "en")).toBe("");
    expect(getTranslation({} as LocalizedProperty, "en")).toBe("");
  });

  it("reads translations persisted as a JSON string", () => {
    expect(getTranslation('{"HR":"Leđa","EN":"Back"}', "en")).toBe("Back");
  });

  it("treats a plain string or broken JSON as Croatian text", () => {
    expect(getTranslation("Prsa", "en")).toBe("Prsa");
    expect(getTranslation("{not json", "hr")).toBe("{not json");
  });
});
