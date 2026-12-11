import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../../../environments/environment";
import { DefaultPostRequest } from "../../../shared/models/default-post-request";
import { AuthResponse } from "../models/auth-response";
import { RegisterResponse } from "../models/register-response";
import { Router } from "@angular/router";
import { jwtDecode } from "jwt-decode";
import { Roles } from "../../../constants/roles";

// Claims of the logged in user, see saveSession.
export const SESSION_KEY = "session";
// Full login token kept by versions before the session cookie, removed on start.
const LEGACY_TOKEN_KEY = "token";

@Injectable({
  providedIn: "root",
})
export class AuthenticationService {
  constructor(
    private http: HttpClient,
    private router: Router,
  ) {
    localStorage.removeItem(LEGACY_TOKEN_KEY);
  }

  login = (request: DefaultPostRequest) =>
    this.http.post<AuthResponse>(
      environment.apiUrl + "/authentication/login",
      request,
    );

  register = (request: DefaultPostRequest) =>
    this.http.post<RegisterResponse>(
      environment.apiUrl + "/users/register",
      request,
    );

  forgotPassword = (request: DefaultPostRequest) =>
    this.http.post<AuthResponse>(
      environment.apiUrl + "/authentication/forgot-password",
      request,
    );

  /**
   * Confirms the email with the token from the confirmation link. The token is
   * only sent with this request and never saved, so a link with someone else's
   * token can't sign the visitor in to that account.
   */
  notifyMailConfirmation = (token: string) =>
    this.http.post(environment.apiUrl + "/authentication/mail-confirmation", {}, {
      headers: { Authorization: `Bearer ${token}` },
    });

  changeUsername = (request: DefaultPostRequest) =>
    this.http.post<AuthResponse>(
      environment.apiUrl + "/authentication/change-username",
      request,
    );

  isUserLogged(): boolean {
    const token = this.getAuthTokenFromLocalStorage();
    const now = Date.now().valueOf() / 1000;
    return token.exp >= now;
  }

  /**
   * User is valid if it is super admin,
   * or has valid role for resource.
   * @param validRole - value of valid role.
   */
  validateUserRole(validRole?: string): boolean {
    const roles = this.getLoggedUserRoles();

    const userIsSuperAdmin = roles.includes(Roles.SuperAdmin);

    if (userIsSuperAdmin) return true;

    return roles.includes(<string>validRole);
  }

  getUserRole(): string {
    const userRoles = this.getLoggedUserRoles();

    switch (true) {
      case userRoles.includes(Roles.Administrator):
      case userRoles.includes(Roles.SuperAdmin):
        return Roles.Administrator;
      case userRoles.includes(Roles.Client):
        return Roles.Client;
      case userRoles.includes(Roles.Coach):
        return Roles.Coach;
      default:
        return Roles.Client;
    }
  }

  /**
   * Log out user from application.
   *
   * @param redirectUrl preferred redirect url.
   */
  logOut(redirectUrl: string): void {
    // Ends the session on the server and removes the session cookie,
    // the request carries the cookie on its own.
    if (this.isUserLogged()) {
      this.http.post(environment.apiUrl + "/authentication/logout", {}).subscribe({ error: () => {} });
    }

    this.clearSession();
    this.router.navigateByUrl(redirectUrl).then();
  }

  getLoggedUserPermissions(): string[] {
    const token = this.getAuthTokenFromLocalStorage();
    return token.permissions;
  }

  getLoggedUserRoles() {
    const token = this.getAuthTokenFromLocalStorage();

    if (Array.isArray(token.role)) {
      return token.role;
    } else {
      return [token.role];
    }
  }

  getLoggedUserUsername(): string {
    const token = this.getAuthTokenFromLocalStorage();
    return token.name;
  }

  /**
   * Remembers who logged in. The login token itself is in an HttpOnly cookie
   * set by the API, out of reach of scripts; only its claims are kept here
   * (header and payload without the signature), so this can't be used to log in.
   */
  saveSession(token: string): void {
    const [header, payload] = token.split(".");
    localStorage.setItem(SESSION_KEY, `${header}.${payload}.`);
    localStorage.removeItem(LEGACY_TOKEN_KEY);
  }

  clearSession(): void {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(LEGACY_TOKEN_KEY);
  }

  private getAuthTokenFromLocalStorage(): AuthResponse {
    const tokenStorageValue = localStorage.getItem(SESSION_KEY);

    if (!tokenStorageValue) {
      return new AuthResponse();
    }

    try {
      return jwtDecode(tokenStorageValue) as AuthResponse;
    } catch {
      return new AuthResponse();
    }
  }

  /**
   * Check if user has permission
   * to see some content.
   * @param permission - permission name.
   * @see {@link /src/app/constants/permissions.ts} for a list of permission constants.
   */
  checkPermission(permission: string) {
    const userPermissions = this.getLoggedUserPermissions();
    return userPermissions.includes(permission);
  }

  /**
   * Validate token value from url.
   * @param tokenValue - jwt url token value.
   */
  validateToken(tokenValue: string) {
    const token = jwtDecode(tokenValue) as AuthResponse;

    const now = Date.now().valueOf() / 1000;

    return token.exp >= now;
  }
}
