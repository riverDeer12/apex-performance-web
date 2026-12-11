import { TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, provideRouter } from "@angular/router";
import { roleGuard } from "./role.guard";
import { Roles } from "../constants/roles";
import { fakeJwt, inSeconds } from "../../testing/jwt";
import { appRoutes } from "../../app.routes";

describe("roleGuard", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient()] });
  });

  afterEach(() => localStorage.removeItem("session"));

  const logIn = (role: string | string[]) =>
    localStorage.setItem("session", fakeJwt({ exp: inSeconds(3600), role, permissions: [] }));

  const check = (roles?: string[]) =>
    TestBed.runInInjectionContext(() =>
      roleGuard({ data: roles ? { roles } : {} } as unknown as ActivatedRouteSnapshot, {} as RouterStateSnapshot));

  const forbidden = () => TestBed.inject(Router).parseUrl("/forbidden");

  it("lets every logged user into a route without roles", () => {
    logIn(Roles.Client);
    expect(check()).toBeTrue();
    expect(check([])).toBeTrue();
  });

  it("lets in a user with one of the route's roles", () => {
    logIn(Roles.Coach);
    expect(check([Roles.SuperAdmin, Roles.Administrator, Roles.Coach])).toBeTrue();

    logIn([Roles.Coach, Roles.Administrator]);
    expect(check([Roles.SuperAdmin, Roles.Administrator])).toBeTrue();
  });

  it("sends other users to the 403 page", () => {
    logIn(Roles.Client);
    const result = check([Roles.SuperAdmin, Roles.Administrator, Roles.Coach]);

    expect(result instanceof UrlTree).toBeTrue();
    expect((result as UrlTree).toString()).toBe(forbidden().toString());
  });

  it("does not let an administrator into super admin pages", () => {
    logIn(Roles.Administrator);
    expect(check([Roles.SuperAdmin]) instanceof UrlTree).toBeTrue();
  });

  it("guards every route that has roles", async () => {
    // A route with data.roles but without the guard would be open to everyone.
    const admin = appRoutes.find((route) => route.path === "admin")!;
    const unguarded: string[] = [];

    for (const child of admin.children ?? []) {
      const routes = child.loadChildren ? await (child.loadChildren as () => Promise<any>)() : [child];
      for (const route of routes as { path: string; data?: { roles?: string[] }; canActivate?: unknown[] }[]) {
        if (route.data?.roles?.length && !route.canActivate?.includes(roleGuard))
          unguarded.push(`${child.path}/${route.path}`);
      }
    }

    expect(unguarded).toEqual([]);
  });
});
