import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./features/pages/home/home.component').then(m => m.HomeComponent) },
    { path: 'menu', loadComponent: () => import('./features/pages/menu/menu.component').then(m => m.MenuComponent) },
    { path: 'cart', loadComponent: () => import('./features/pages/cart/cart.component').then(m => m.CartComponent) },
    { path: 'pizza/:id', loadComponent: () => import('./features/pages/pizza-detail/pizza-detail.component').then(m => m.PizzaDetailComponent) },
    { path: '**', redirectTo: '' }
];
