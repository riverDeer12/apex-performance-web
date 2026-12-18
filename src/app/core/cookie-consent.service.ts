import { Injectable, signal } from "@angular/core";

export type CookieConsent = "accepted" | "rejected";

const StorageKey = "cookie-consent";

declare global {
    interface Window {
        // index.html: loads Google Analytics once.
        apexLoadAnalytics?: () => void;
    }
}

/**
 * Google Analytics runs only after the visitor accepts analytics cookies. The choice is
 * remembered in localStorage; until there is one, the cookie banner is shown.
 */
@Injectable({ providedIn: "root" })
export class CookieConsentService {
    readonly choice = signal<CookieConsent | null>(this.read());

    accept(): void {
        this.save("accepted");
        window.apexLoadAnalytics?.();
    }

    reject(): void {
        this.save("rejected");
        this.removeAnalyticsCookies();
    }

    // From "Postavke kolačića": the banner is shown again.
    reopen(): void {
        this.choice.set(null);
    }

    private save(choice: CookieConsent): void {
        this.choice.set(choice);
        try {
            localStorage.setItem(StorageKey, choice);
        } catch {
            // Private mode: the banner shows again next time.
        }
    }

    private read(): CookieConsent | null {
        try {
            const value = localStorage.getItem(StorageKey);
            return value === "accepted" || value === "rejected" ? value : null;
        } catch {
            return null;
        }
    }

    // Google Analytics cookies (_ga, _ga_<id>) set before the choice was changed.
    private removeAnalyticsCookies(): void {
        const domains = ["", location.hostname, "." + location.hostname.replace(/^www\./, "")];
        for (const cookie of document.cookie.split(";")) {
            const name = cookie.split("=")[0].trim();
            if (!name.startsWith("_ga")) continue;
            for (const domain of domains) {
                document.cookie = `${name}=; Max-Age=0; path=/${domain ? "; domain=" + domain : ""}`;
            }
        }
    }
}
