// Same origin as the page: the login is an HttpOnly cookie the browser sends only there.
// Deployed on test.apex-performance.fit; ng serve forwards /api there (proxy.conf.json).
export const environment = {
  production: false,
  apiUrl: "/api",
};
