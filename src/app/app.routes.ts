import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { SobreComponent } from './sobre/sobre';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'sobre', component: SobreComponent },
];
