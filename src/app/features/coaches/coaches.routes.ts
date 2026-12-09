import { roleGuard } from "../../guards/role.guard";
import { Roles } from "../../constants/roles";
import {Routes} from "@angular/router";
import {CoachesComponent} from "./coaches.component";
import {TimeSlotsComponent} from "../time-slots/time-slots.component";

export const CoachesRoutes: Routes = [
    {
        path: "",
        component: CoachesComponent,
        canActivate: [roleGuard],
        data: { roles: [Roles.SuperAdmin, Roles.Administrator], title: "menu.coaches", section: "menu.coaches" },
    }
];
