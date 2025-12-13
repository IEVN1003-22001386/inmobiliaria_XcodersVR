import { Routes } from '@angular/router';

export default <Routes>[
// {
//         path: '',
//         loadComponent: () => import('./login/login.component')
//     },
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
    {
        path: 'contacto-comentarios',
        loadComponent: () => import('./contacto-comentarios/contacto-comentarios.component')
    },
    {
        path: 'noticias',
        loadComponent: () => import('./noticias/noticias.component')
    },
    {
        path: 'login',
        loadComponent: () => import('./login/login.component')
    },
    {
        path: 'registro',
        loadComponent: () => import('./registro/registro.component')
    },
     {
        path: 'registro-administrador',
        loadComponent: () => import('./registro-administrador/registro-administrador.component')
    },
     {
        path: 'login-administrador',
        loadComponent: () => import('./login-administrador/login-administrador.component')
    },
    {
        path: 'home',
        loadComponent: () => import('./home/home.component')
    },
    {
        path: 'citas-agendadas',
        loadComponent: () => import('./citas-agendadas/citas-agendadas.component').then(m => m.CitasAgendadasComponent)
    },
    {
        path: 'recorridos-hechos',
        loadComponent: () => import('./recorridos-hechos/recorridos-hechos.component').then(m => m.RecorridosHechosComponent)
    },
    {
        path: 'interaccion',
        loadComponent: () => import('./interaccion/interaccion.component').then(m => m.InteraccionComponent)
    },
    {
        path: 'favoritos',
        loadComponent: () => import('./favorit/favorit.component').then(m => m.FavoritComponent)
    },
    {
        path: 'compartidos',
        loadComponent: () => import('./compartidos/compartidos.component').then(m => m.CompartidosComponent)
    },
    {
        path: 'perfil',
        loadComponent: () => import('./perfil/perfil.component')
    },





] as Routes;
