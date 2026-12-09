import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthenticationService } from "../features/authentication/services/authentication.service";

/**
 * Lets in only the roles in the route's `data.roles`, the same roles the API allows
 * for the page's data (FastEndpoints `Roles(...)`); others get the 403 page instead
 * of a page whose requests would all fail. Routes without `roles` are open to every
 * logged user (AdminGuard on /admin checks the login). Route permissions are not
 * used: the API checks roles, and permissions differ per role in the database.
 */
export const roleGuard: CanActivateFn = (route) => {
  const roles = route.data["roles"] as string[] | undefined;

  if (!roles?.length) return true;

  const userRoles = inject(AuthenticationService).getLoggedUserRoles();

  return roles.some((role) => userRoles.includes(role))
    ? true
    : inject(Router).parseUrl("/forbidden");
};
