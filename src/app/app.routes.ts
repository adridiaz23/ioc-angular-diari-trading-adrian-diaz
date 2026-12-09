import { authGuard } from './guards/auth.guard';
import { Routes } from '@angular/router';
import { TradesPageComponent } from './pages/trades-page/trades-page.component';
import { TradeDetailPage } from './pages/trade-detail-page/trade-detail-page.component';
import { Login } from './pages/login/login.component';
import { AdminNova } from './pages/admin-nova/admin-nova.component';

export const routes: Routes = [
  { path: '', redirectTo: 'trades', pathMatch: 'full' },
  {
    path: 'trades',
    data: { breadcrumb: 'Trades' },
    children: [
      { path: '', component: TradesPageComponent },                                   // catàleg
      { path: ':id', component: TradeDetailPage, data: { breadcrumb: 'Detall' } },    // detall amb paràmetre
    ],
  },
  { path: 'login', component: Login, data: { breadcrumb: 'Login' } },
  {
    path: 'admin/nova',                        // ruta protegida
    component: AdminNova,
    canActivate: [authGuard],
    data: { breadcrumb: 'Nova operació' },
  },
  {
    path: 'estadistiques',                     // ruta lazy
    data: { breadcrumb: 'Estadístiques' },
    loadChildren: () =>
      import('./features/estadistiques/estadistiques.routes').then(m => m.ESTADISTIQUES_ROUTES),
  },
  { path: '**', redirectTo: 'trades' },        // comodí: SEMPRE l'última
];