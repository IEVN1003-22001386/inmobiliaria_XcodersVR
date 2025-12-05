import { Routes } from '@angular/router';

export default [

    {
        path:'propiedades',
        loadComponent:()=>import('./propiedades/propiedades.component')
    },

    {
        path:'agregar',
        loadComponent:()=>import('./agregar/agregar.component')
    },

    {
        path:'editar/:id',
        loadComponent:()=>import('./editar/editar.component')
    },

    {
        path:'eliminar/:id',
        loadComponent:()=>import('./eliminar/eliminar.component')
    },
    {
        path: 'detalle/:id',
        loadComponent: () => import('./detalle/detalle.component')
    },
    {
        path: 'agendar/:id',
        loadComponent: () => import('./agendar/agendar.component')
    },
    {
        path: 'dashboard-admin',
        loadComponent: () => import('./dashboard-admin/dashboard-admin.component')
    },
    {
        path: 'dashboard-usuario',
        loadComponent: () => import('./dashboard-usuario/dashboard-usuario.component')
    },

] as Routes;
