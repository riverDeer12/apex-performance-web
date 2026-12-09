import { roleGuard } from "../../guards/role.guard";
import { Roles } from "../../constants/roles";
import {Routes} from "@angular/router";
import {TimeSlotsComponent} from './time-slots.component';

export const TimeSlotsRoutes: Routes = [
    {
        path: "",
        component: TimeSlotsComponent,
        canActivate: [roleGuard],
        data: { roles: [Roles.SuperAdmin, Roles.Administrator, Roles.Coach], title: "menu.timeSlots", section: "menu.timeSlots" },
    }
];
