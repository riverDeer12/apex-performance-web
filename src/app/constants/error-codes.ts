import { TranslationService } from "../i18n/translation.service";
import { translations } from "../i18n/translations";

/**
 * Error codes the API returns (see ErrorCodes.cs). Their texts are the
 * `errors.<code>` keys in the translation files, in every language.
 */
export const API_ERROR_CODES: readonly string[] = [
    "1000", "1001", "1002", "1003",
    "1100", "1101", "1102", "1103", "1104",
    "1200", "1201", "1202",
    "1300", "1301", "1302", "1303", "1304", "1305", "1306",
    "1400", "1401",
    "1500",
];

// Same as AuthenticationSettings.MinPasswordLength in the API (error code 1003).
export const MIN_PASSWORD_LENGTH = 8;

export const UNEXPECTED_ERROR_KEY = "errors.unexpected";

export const errorMessageKey = (code: string): string => `errors.${code}`;

type Translator = Pick<TranslationService, "t">;

// Before the app creates TranslationService (e.g. in a unit test), texts are English.
const english: Translator = { t: (key) => translations.en[key] ?? key };

const defaultTranslator = (): Translator => TranslationService.current ?? english;

/** Text of a known API error code in the user's language, undefined for anything else. */
export function errorCodeMessage(code: string, translation: Translator = defaultTranslator()): string | undefined {
    return API_ERROR_CODES.includes(code) ? translation.t(errorMessageKey(code)) : undefined;
}

/**
 * Resolves an API error response into a message in the user's language.
 * The API returns numeric error codes as the generalErrors text, so the code
 * is translated through TranslationService - falling back to the raw value
 * for the rare endpoint that already sends plain text, and to a generic
 * message when nothing is present.
 */
export function getErrorMessage(error: any, translation: Translator = defaultTranslator()): string {
    const raw = error?.error?.errors?.generalErrors?.[0];
    if (!raw) {
        return translation.t(UNEXPECTED_ERROR_KEY);
    }
    return errorCodeMessage(raw, translation) ?? raw;
}
