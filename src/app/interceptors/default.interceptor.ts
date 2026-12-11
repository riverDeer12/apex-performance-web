import {HttpContextToken, HttpInterceptorFn} from '@angular/common/http';
import {Router} from '@angular/router';
import {LoaderService, LoadingOverlayRef} from '../shared/services/loader.service';
import {AuthenticationService} from "../features/authentication/services/authentication.service";
import {inject} from "@angular/core";
import { catchError, finalize, throwError } from "rxjs";

const MIN_OVERLAY_MS = 500;

/**
 * Requests made in the background (chat updates, unread counts)
 * set this so the loading overlay doesn't cover the page.
 */
export const SKIP_LOADER = new HttpContextToken<boolean>(() => false);

export const DefaultInterceptor: HttpInterceptorFn = (request, next) => {
    const authService = inject(AuthenticationService);
    const router = inject(Router);
    const loadingService = inject(LoaderService);

    // Open overlay and start timer
    const loadingRef = request.context.get(SKIP_LOADER) ? null : loadingService.open();
    const start = performance.now();

    // A request that brings its own token (mail confirmation link) is not
    // the logged in session: its header is kept and its errors don't end the session.
    const ownToken = request.headers.has('Authorization');

    // Add auth header if logged in
    const req = !ownToken && authService.isUserLogged()
        ? request.clone({
            setHeaders: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
        })
        : request;

    return next(req).pipe(
        // Navigate on errors as before
        catchError((error) => {
            if (ownToken) {
                return throwError(() => error);
            }

            if (error.status === 401) {
                // Session ended on the server (login on another device,
                // revoked by administrator), login page tells the user why.
                if (req.headers.has('Authorization') && !req.url.endsWith('/authentication/logout')) {
                    try {
                        sessionStorage.setItem('sessionEnded', '1');
                    } catch {
                    }
                }
                localStorage.removeItem('token');
                router.navigateByUrl('authentication/login');
            } else if (error.status === 403) {
                router.navigateByUrl('forbidden');
            } else if (error.status === 500) {
                router.navigateByUrl('error');
            }
            return throwError(() => error);
        }),
        // Ensure the overlay stays up at least MIN_OVERLAY_MS
        finalize(() => {
            const elapsed = performance.now() - start;
            const remaining = Math.max(MIN_OVERLAY_MS - elapsed, 0);
            setTimeout(() => loadingRef?.close(), remaining);
        })
    );
};


