import { roleGuard } from "../../guards/role.guard";
import { Roles } from "../../constants/roles";
import { Routes } from "@angular/router";
import { InvoicesComponent } from "./components/invoices/invoices.component";
import { MembershipProductsComponent } from "./components/membership-products/membership-products.component";

export const InvoicesRoutes: Routes = [
    {
        path: "",
        component: InvoicesComponent,
        canActivate: [roleGuard],
        data: { roles: [Roles.SuperAdmin, Roles.Administrator, Roles.Coach], title: "menu.invoices", section: "menu.invoicesSection" },
    },
    {
        path: "membership-products",
        component: MembershipProductsComponent,
        canActivate: [roleGuard],
        data: { roles: [Roles.SuperAdmin, Roles.Administrator], title: "menu.membershipProducts", section: "menu.invoicesSection" },
    },
];
