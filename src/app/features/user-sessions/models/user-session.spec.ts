import { describeUserAgent } from "./user-session";

describe("describeUserAgent", () => {
  it("names the browser and the operating system", () => {
    expect(describeUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"))
      .toBe("Chrome · Windows");
    expect(describeUserAgent("Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15"))
      .toBe("Safari · macOS");
    expect(describeUserAgent("Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0")).toBe("Firefox · Linux");
  });

  it("recognises Edge and Opera although they also say Chrome", () => {
    expect(describeUserAgent("Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 Chrome/131.0 Safari/537.36 Edg/131.0")).toBe("Edge · Windows");
    expect(describeUserAgent("Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 Chrome/131.0 Safari/537.36 OPR/115.0")).toBe("Opera · Windows");
  });

  it("recognises phones and their browsers", () => {
    expect(describeUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 CriOS/131.0 Mobile/15E148 Safari/604.1"))
      .toBe("Chrome · iOS");
    expect(describeUserAgent("Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36"))
      .toBe("Chrome · Android");
  });

  it("labels the mobile apps with the given text", () => {
    expect(describeUserAgent("okhttp/4.12.0", "Mobilna aplikacija")).toBe("Mobilna aplikacija");
    expect(describeUserAgent("ApexPerformance/12 CFNetwork/1568.100.1 Darwin/24.0.0")).toBe("Mobile app");
    expect(describeUserAgent("Dart/3.5 (dart:io)")).toBe("Mobile app");
  });

  it("shows unknown agents as they are and a dash without one", () => {
    expect(describeUserAgent("curl/8.5.0")).toBe("curl/8.5.0");
    expect(describeUserAgent("")).toBe("-");
    expect(describeUserAgent(null)).toBe("-");
  });
});
