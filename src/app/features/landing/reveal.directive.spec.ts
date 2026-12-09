import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { RevealDirective } from "./reveal.directive";

@Component({
  standalone: true,
  imports: [RevealDirective],
  template: `<div appReveal><p>Content</p></div>`,
})
class HostComponent {}

describe("RevealDirective", () => {
  let observed: Element[];
  let callback: IntersectionObserverCallback;
  let disconnect: jasmine.Spy;
  let reducedMotion: boolean;
  let original: typeof IntersectionObserver;

  beforeEach(() => {
    observed = [];
    reducedMotion = false;
    disconnect = jasmine.createSpy("disconnect");

    spyOn(window, "matchMedia").and.callFake((query: string) =>
      ({ matches: reducedMotion && query.includes("reduce") }) as MediaQueryList);

    original = window.IntersectionObserver;
    (window as any).IntersectionObserver = class {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb;
      }
      observe(element: Element) {
        observed.push(element);
      }
      disconnect() {
        disconnect();
      }
    };
  });

  afterEach(() => {
    window.IntersectionObserver = original;
  });

  const render = () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    return fixture.nativeElement.querySelector("[appReveal]") as HTMLElement;
  };

  it("hides the element until it scrolls into view", () => {
    const element = render();

    expect(element.classList).toContain("reveal");
    expect(element.classList).not.toContain("in");
    expect(observed).toEqual([element]);

    callback([{ isIntersecting: false } as IntersectionObserverEntry], {} as IntersectionObserver);
    expect(element.classList).not.toContain("in");

    callback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
    expect(element.classList).toContain("in");
    expect(disconnect).toHaveBeenCalled();
  });

  it("leaves the element alone with reduced motion", () => {
    reducedMotion = true;
    const element = render();

    expect(element.classList).not.toContain("reveal");
    expect(observed).toEqual([]);
  });
});
