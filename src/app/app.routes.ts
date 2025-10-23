import { Routes } from '@angular/router';

import { UsuariosPageComponent } from './pages/usuarios-page/usuarios-page.component';

export const routes: Routes = [
  {
    path: '',
    component: UsuariosPageComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
