import { Component, HostListener, computed, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { RouterLink } from "@angular/router";
import { environment } from "../../../environments/environment";
import { TranslatePipe } from "../../i18n/translate.pipe";
import { TranslationService } from "../../i18n/translation.service";
import { Language } from "../../i18n/translations";
import { RevealDirective } from "./reveal.directive";
import { CookieConsentService } from "../../core/cookie-consent.service";
import { LayoutService } from "../../layout/service/layout.service";
import { AuthenticationService } from "../authentication/services/authentication.service";

export type InquiryProgram = "OnlineCoaching" | "PrivateCoaching";

// The coach's WhatsApp (international format, digits only) for click-to-chat links.
export const WhatsAppNumber = "385993544895";

// Privacy policy in the visitor's language; English for the others.
// A sent inquiry as a Google Analytics conversion, only when the visitor accepted
// analytics cookies (index.html loads Analytics only then).
function trackLead(program: InquiryProgram): void {
    const page = window as unknown as { apexAnalyticsLoaded?: boolean; gtag?: (...args: unknown[]) => void };
    if (page.apexAnalyticsLoaded) page.gtag?.("event", "generate_lead", { program });
}

const PrivacyPolicies: Record<Language, string> = {
    hr: "assets/documents/privacy_policy_hr.html",
    en: "assets/documents/privacy_policy.html",
    it: "assets/documents/privacy_policy_it.html",
    de: "assets/documents/privacy_policy_de.html",
};

// Online coaching packages, the same prices as the packages of individual trainings
// (cooperation rules 1.2).
// Shown until the API answers (GET api/price-lists/trainings/packages), which also gives
// the anchor prices ("bazna cijena") and their date.
const OnlinePackages: TrainingPackage[] = [
    { trainings: 8, price: 280, anchorPrice: null },
    { trainings: 10, price: 320, anchorPrice: null },
    { trainings: 12, price: 360, anchorPrice: null },
];

interface TrainingPackage {
    trainings: number;
    price: number;
    anchorPrice: number | null;
}

// Placeholder testimonials until real ones from clients arrive: marked as samples and
// never shown on production (environment.production).
const Testimonials = [
    { text: "landing.testimonials.t1", name: "Marko", program: "Online coaching" },
    { text: "landing.testimonials.t2", name: "Ivana", program: "Private coaching" },
    { text: "landing.testimonials.t3", name: "Luka", program: "Online coaching" },
];

/**
 * Landing page of apex-performance.fit: online and private coaching, an inquiry form
 * for both (sent by email to the studio) and the apps. Logged in users get a button
 * to the app instead of the login.
 */
@Component({
    selector: "app-landing",
    imports: [RouterLink, TranslatePipe, RevealDirective],
    templateUrl: "./landing.component.html",
    styleUrl: "./landing.component.scss",
})
export class LandingComponent {
    readonly packages = signal<TrainingPackage[]>(OnlinePackages);
    readonly anchorPriceDate = signal<string | null>(null);
    readonly testimonials = Testimonials;
    readonly showTestimonials = !environment.production;
    readonly faq = [1, 2, 3, 4, 5, 6];

    readonly program = signal<InquiryProgram>("PrivateCoaching");
    readonly name = signal("");
    readonly email = signal("");
    readonly phone = signal("");
    readonly message = signal("");
    readonly consent = signal(false);
    // Hidden from people; spam scripts fill it in.
    readonly website = signal("");
    readonly state = signal<"idle" | "sending" | "sent" | "error" | "limit">("idle");

    readonly isLogged: boolean;
    readonly year = new Date().getFullYear();

    readonly privacyPolicy = computed(() => PrivacyPolicies[this.translationService.language()]);

    // Opens a WhatsApp chat with the coach, the first message prefilled in the visitor's language.
    readonly whatsApp = computed(() => {
        this.translationService.language();
        return `https://wa.me/${WhatsAppNumber}?text=${encodeURIComponent(this.translationService.t("landing.whatsapp.message"))}`;
    });

    // What is missing, shown under the fields once the visitor tried to send.
    readonly errors = computed(() => ({
        name: !this.name().trim(),
        email: !/^\S+@\S+\.\S+$/.test(this.email().trim()),
        message: this.message().trim().length < 5,
        consent: !this.consent(),
    }));
    readonly valid = computed(() => !Object.values(this.errors()).some(Boolean));
    readonly submitted = signal(false);

    readonly isDark = computed(() => !!this.layoutService.isDarkTheme());

    // Mobile only (CSS): a button to the inquiry form once the hero is scrolled past,
    // hidden while the form is on screen and while the cookie banner is shown.
    private readonly pastHero = signal(false);
    private readonly formInView = signal(false);
    readonly showStickyCta = computed(() =>
        this.pastHero() && !this.formInView() && this.cookieConsent.choice() !== null && this.state() !== "sent");

    constructor(private http: HttpClient, public translationService: TranslationService,
                authenticationService: AuthenticationService, private layoutService: LayoutService,
                public cookieConsent: CookieConsentService) {
        this.isLogged = authenticationService.isUserLogged();

        http.get<{ anchorPriceDate: string; packages: TrainingPackage[] }>(
            environment.apiUrl + "/price-lists/trainings/packages").subscribe({
            next: (response) => {
                if (response.packages.length === 0) return;
                this.packages.set(response.packages);
                this.anchorPriceDate.set(response.anchorPriceDate);
            },
            // The prices built in stay shown.
            error: () => {},
        });
    }

    @HostListener("window:scroll")
    onScroll(): void {
        this.pastHero.set(window.scrollY > 600);
        const form = document.getElementById("upit")?.getBoundingClientRect();
        this.formInView.set(!!form && form.top < window.innerHeight && form.bottom > 0);
    }

    // From a program's button: picks it in the form and scrolls there.
    ask(program: InquiryProgram): void {
        this.program.set(program);
        if (this.state() === "sent") this.state.set("idle");
        document.getElementById("upit")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // Same setting as the theme switch in the app.
    toggleTheme(): void {
        const dark = !this.isDark();

        try {
            localStorage.setItem("theme", dark ? "dark" : "light");
        } catch {
            // Private mode: the theme just isn't remembered.
        }

        this.layoutService.layoutConfig.update((config) => ({ ...config, darkTheme: dark }));
    }

    setLanguage(language: Language): void {
        this.translationService.setLanguage(language);
    }

    send(): void {
        if (this.state() === "sending") return;

        this.submitted.set(true);

        if (!this.valid()) {
            // To the first field that needs fixing, its message is read out with it.
            const errors = this.errors();
            const first = (["name", "email", "message", "consent"] as const).find((field) => errors[field]);
            document.getElementById(`inquiry-${first}`)?.focus();
            return;
        }

        this.state.set("sending");
        this.http.post(`${environment.apiUrl}/inquiries`, {
            program: this.program(),
            name: this.name().trim(),
            email: this.email().trim(),
            phone: this.phone().trim() || null,
            message: this.message().trim(),
            website: this.website(),
        }).subscribe({
            next: () => {
                this.state.set("sent");
                trackLead(this.program());
            },
            error: (error) => this.state.set(error?.status === 429 ? "limit" : "error"),
        });
    }

    newInquiry(): void {
        this.message.set("");
        this.submitted.set(false);
        this.state.set("idle");
    }
}
