import { roleGuard } from "../../guards/role.guard";
import { Roles } from "../../constants/roles";
import { Routes } from "@angular/router";
import { ClientsComponent } from "./clients.component";
import { FunctionalMovementScreensComponent } from "./functional-movement-screens/components/functional-movement-screens/functional-movement-screens.component";

export const ClientsRoutes: Routes = [
  {
    path: "",
    component: ClientsComponent,
    canActivate: [roleGuard],
    data: { roles: [Roles.SuperAdmin, Roles.Administrator, Roles.Coach], title: "menu.clients", section: "menu.clients" },
  },
  {
    path: "functional-movement-screens",
    component: FunctionalMovementScreensComponent,
    data: { title: "menu.fms", section: "menu.clients" },
  },
];
