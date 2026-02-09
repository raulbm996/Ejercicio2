import { Routes } from '@angular/router';
import { HeroPageComponent } from './pages/hero/hero-page/hero-page.component';
import { CounterPageComponent } from './pages/counter/counter-pages.component/counter-pages.component';

export const routes: Routes = [
  { path: 'hero', component: HeroPageComponent },
  { path: 'counter', component: CounterPageComponent },
  { path: '**', redirectTo: 'hero' } // Si escribes mal la URL, te manda a hero
];
