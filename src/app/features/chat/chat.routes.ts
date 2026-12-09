import { roleGuard } from "../../guards/role.guard";
import { Roles } from "../../constants/roles";
import { Routes } from "@angular/router";
import { ChatComponent } from "./chat.component";

export const ChatRoutes: Routes = [
    {
        path: "",
        component: ChatComponent,
        canActivate: [roleGuard],
        data: { roles: [Roles.Coach, Roles.Client], title: "menu.messages", section: "menu.chat" },
    },
];
