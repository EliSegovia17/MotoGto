import type { Routes } from "@angular/router"
import { authGuard } from "./core/guards/auth.guard"
import { adminGuard } from "./core/guards/admin.guard"

export const routes: Routes = [
  {
    path: "",
    loadComponent: () => import("./features/home/home.component").then((m) => m.HomeComponent),
  },
  {
    path: "login",
    loadComponent: () => import("./features/auth/login/login.component").then((m) => m.LoginComponent),
  },
  {
    path: "register",
    loadComponent: () => import("./features/auth/register/register.component").then((m) => m.RegisterComponent),
  },
  {
    path: "motorcycles",
    loadComponent: () =>
      import("./features/motorcycles/motorcycle-list/motorcycle-list.component").then((m) => m.MotorcycleListComponent),
  },
  {
    path: "motorcycles/:id",
    loadComponent: () =>
      import("./features/motorcycles/motorcycle-detail/motorcycle-detail.component").then(
        (m) => m.MotorcycleDetailComponent,
      ),
  },
  {
    path: "brands",
    loadComponent: () => import("./features/brands/brand-list/brand-list.component").then((m) => m.BrandListComponent),
  },
  {
    path: "categories",
    loadComponent: () =>
      import("./features/categories/category-list/category-list.component").then((m) => m.CategoryListComponent),
  },
  {
    path: "profile",
    loadComponent: () => import("./features/profile/profile.component").then((m) => m.ProfileComponent),
    canActivate: [authGuard],
  },
  {
    path: "orders",
    loadComponent: () => import("./features/orders/order-list/order-list.component").then((m) => m.OrderListComponent),
    canActivate: [authGuard],
  },
  {
    path: "admin",
    canActivate: [adminGuard],
    children: [
      {
        path: "motorcycles",
        loadComponent: () =>
          import("./features/admin/motorcycles/admin-motorcycles.component").then((m) => m.AdminMotorcyclesComponent),
      },
      {
        path: "brands",
        loadComponent: () =>
          import("./features/admin/brands/admin-brands.component").then((m) => m.AdminBrandsComponent),
      },
      {
        path: "categories",
        loadComponent: () =>
          import("./features/admin/categories/admin-categories.component").then((m) => m.AdminCategoriesComponent),
      },
      {
        path: "orders",
        loadComponent: () =>
          import("./features/admin/orders/admin-orders.component").then((m) => m.AdminOrdersComponent),
      },
      {
        path: "reviews",
        loadComponent: () =>
          import("./features/admin/reviews/admin-reviews.component").then((m) => m.AdminReviewsComponent),
      },
    ],
  },
  {
    path: "**",
    redirectTo: "",
  },
]
