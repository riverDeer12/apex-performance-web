import { Directive, ElementRef, OnDestroy, OnInit } from "@angular/core";

/**
 * Fades the element in when it scrolls into view (landing page). Without
 * IntersectionObserver, or with reduced motion, the element just stays visible.
 */
@Directive({
    selector: "[appReveal]",
    standalone: true,
})
export class RevealDirective implements OnInit, OnDestroy {
    private observer?: IntersectionObserver;

    constructor(private element: ElementRef<HTMLElement>) {}

    ngOnInit(): void {
        const element = this.element.nativeElement;
        const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

        if (reducedMotion || typeof IntersectionObserver === "undefined") return;

        element.classList.add("reveal");

        this.observer = new IntersectionObserver((entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;

            element.classList.add("in");
            this.observer?.disconnect();
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        this.observer.observe(element);
    }

    ngOnDestroy(): void {
        this.observer?.disconnect();
    }
}
