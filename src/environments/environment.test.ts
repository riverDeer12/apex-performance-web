// Same origin as the page: the login is an HttpOnly cookie the browser sends only there.
// ng serve forwards /api to test.apex-performance.fit (proxy.conf.json).
export const environment = {
  production: false,
  apiUrl: "/api"
};
