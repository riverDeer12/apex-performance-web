import { Roles } from "../../constants/roles";
import { roleGuard } from "../../guards/role.guard";
import { Routes } from "@angular/router";
import { UsersComponent } from "./users.component";
import { RolesComponent } from "../roles/roles/roles.component";
import { LogsComponent } from "./components/logs/logs.component";
import { DeviceTokensComponent } from "../device-tokens/device-tokens.component";
import { UserSessionsComponent } from "../user-sessions/user-sessions.component";
import { AuditLogsComponent } from "../audit-logs/audit-logs.component";

export const UsersRoutes: Routes = [
  {
    path: "",
    component: UsersComponent,
    canActivate: [roleGuard],
    data: { roles: [Roles.SuperAdmin], title: "menu.users", section: "menu.users" }
  },
  {
    path: "device-tokens",
    component: DeviceTokensComponent,
    canActivate: [roleGuard],
    data: { roles: [Roles.SuperAdmin, Roles.Administrator], title: "menu.deviceTokens", section: "menu.users" },
  },
  {
    path: "sessions",
    component: UserSessionsComponent,
    canActivate: [roleGuard],
    data: { roles: [Roles.SuperAdmin, Roles.Coach], title: "menu.userSessions", section: "menu.users" },
  },
  {
    path: "roles",
    component: RolesComponent,
    canActivate: [roleGuard],
    data: { roles: [Roles.SuperAdmin], title: "menu.userRoles", section: "menu.users" }
  },
  {
    // Super admin only, the API returns the history only to super admins.
    path: "audit-log",
    component: AuditLogsComponent,
    canActivate: [roleGuard],
    data: { roles: [Roles.SuperAdmin], title: "menu.auditLog", section: "menu.users" },
  },
  {
    path: "logs",
    component: LogsComponent,
    canActivate: [roleGuard],
    data: { roles: [Roles.SuperAdmin], title: "menu.logs", section: "menu.users" }
  }
];
