import { roleGuard } from "../../guards/role.guard";
import { Roles } from "../../constants/roles";
import { Routes } from "@angular/router";
import { ShopProductsComponent } from "./components/shop-products/shop-products.component";
import { ShopOrdersComponent } from "./components/shop-orders/shop-orders.component";
import { ShopPromoCodesComponent } from "./components/shop-promo-codes/shop-promo-codes.component";
import { ShopStockComponent } from "./components/shop-stock/shop-stock.component";
import { ShopSettingsComponent } from "./components/shop-settings/shop-settings.component";
import { ShopStatsComponent } from "./components/shop-stats/shop-stats.component";

export const ShopRoutes: Routes = [
    { path: "", pathMatch: "full", redirectTo: "products" },
    {
        path: "products",
        component: ShopProductsComponent,
        canActivate: [roleGuard],
        data: { roles: [Roles.SuperAdmin, Roles.Administrator], title: "menu.shopProducts", section: "menu.shop" },
    },
    {
        path: "orders",
        component: ShopOrdersComponent,
        canActivate: [roleGuard],
        data: { roles: [Roles.SuperAdmin, Roles.Administrator], title: "menu.shopOrders", section: "menu.shop" },
    },
    {
        path: "stock",
        component: ShopStockComponent,
        canActivate: [roleGuard],
        data: { roles: [Roles.SuperAdmin, Roles.Administrator], title: "menu.shopStock", section: "menu.shop" },
    },
    {
        path: "promo-codes",
        component: ShopPromoCodesComponent,
        canActivate: [roleGuard],
        data: { roles: [Roles.SuperAdmin, Roles.Administrator], title: "menu.shopPromoCodes", section: "menu.shop" },
    },
    {
        path: "stats",
        component: ShopStatsComponent,
        canActivate: [roleGuard],
        data: { roles: [Roles.SuperAdmin, Roles.Administrator], title: "menu.shopStats", section: "menu.shop" },
    },
    {
        path: "settings",
        component: ShopSettingsComponent,
        canActivate: [roleGuard],
        data: { roles: [Roles.SuperAdmin, Roles.Administrator], title: "menu.shopSettings", section: "menu.shop" },
    },
];
