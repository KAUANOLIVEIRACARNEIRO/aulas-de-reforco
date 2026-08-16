import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { SobreMimPage } from './pages/sobre-mim/sobre-mim';
import { ServicosPage } from './pages/servicos/servicos';
import { ContatoPage } from './pages/contato/contato';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Mayra Ludimilla | Home' },
  { path: 'sobre-mim', component: SobreMimPage, title: 'Mayra Ludimilla | Sobre Mim' },
  { path: 'servicos', component: ServicosPage, title: 'Mayra Ludimilla | Serviços' },
  { path: 'contato', component: ContatoPage, title: 'Mayra Ludimilla | Contato' },
  { path: '**', redirectTo: '' }
];
