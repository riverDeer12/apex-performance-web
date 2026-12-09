import { roleGuard } from "../../guards/role.guard";
import { Roles } from "../../constants/roles";
import { Routes } from '@angular/router';
import { AdministratorsComponent } from './administrators.component';

export const AdministratorsRoutes: Routes = [
    {
        path: '',
        component: AdministratorsComponent,
        canActivate: [roleGuard],
        data: { roles: [Roles.SuperAdmin], title: "menu.administrators", section: "menu.administrators" }
    }
];
