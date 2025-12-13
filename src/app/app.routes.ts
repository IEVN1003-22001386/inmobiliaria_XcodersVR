import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: '',
    loadComponent: () => import('./inmobiliaria/login/login.component').then(m => m.default)
  },
    {
        path:'auth',
        loadChildren:()=>import('./auth/features/auth.routes').then((m) => m.default),
    },
    {
        path:'utl',
        loadChildren:()=>import('./utl/utl.routes').then((m) => m.default),
    },
    {
        path:'formularios',
        loadChildren:()=>import('./formularios/formularios.routes').then((m) => m.default),
    },
    {
        path: 'inmobiliaria',
        loadChildren: () => import('./inmobiliaria/inmobiliaria.routes').then((m) => m.default),
    },

];
