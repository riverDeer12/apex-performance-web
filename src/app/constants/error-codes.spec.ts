import { ERROR_CODE_MESSAGES, getErrorMessage } from "./error-codes";

const apiError = (generalErrors?: string[]) => ({ error: { errors: { generalErrors } } });

describe("getErrorMessage", () => {
  it("maps an API error code to its message", () => {
    expect(getErrorMessage(apiError(["1102"]))).toBe("Incorrect username or password.");
    expect(getErrorMessage(apiError(["1500"]))).toBe(ERROR_CODE_MESSAGES["1500"]);
  });

  it("uses only the first general error", () => {
    expect(getErrorMessage(apiError(["1302", "1301"]))).toBe("This email already exists.");
  });

  it("shows plain text from the API as it is", () => {
    expect(getErrorMessage(apiError(["Termin je popunjen."]))).toBe("Termin je popunjen.");
  });

  it("falls back to a generic message without general errors", () => {
    const generic = "An unexpected error occurred.";
    expect(getErrorMessage(undefined)).toBe(generic);
    expect(getErrorMessage({ status: 0 })).toBe(generic);
    expect(getErrorMessage(apiError([]))).toBe(generic);
    expect(getErrorMessage(apiError())).toBe(generic);
  });

  it("has a non-empty message for every code, and codes are four digits", () => {
    for (const [code, message] of Object.entries(ERROR_CODE_MESSAGES)) {
      expect(code).toMatch(/^\d{4}$/);
      expect(message.trim().length).withContext(code).toBeGreaterThan(0);
    }
  });
});
