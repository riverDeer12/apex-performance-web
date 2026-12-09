// Unsigned JWT for tests: the app only decodes tokens (jwt-decode), the API checks them.
export function fakeJwt(payload: Record<string, unknown>): string {
  const encode = (value: unknown) =>
    btoa(unescape(encodeURIComponent(JSON.stringify(value))))
      .replace(/=+$/, "")
      .replace(/\+/g, "-")
      .replace(/\//g, "_");

  return `${encode({ alg: "HS256", typ: "JWT" })}.${encode(payload)}.signature`;
}

// Seconds since 1970, like "exp" in a JWT.
export const inSeconds = (fromNow: number) => Math.floor(Date.now() / 1000) + fromNow;
