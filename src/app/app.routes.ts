import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { CounterComponent } from './counter/counter.component';

export const routes: Routes = [
  { path: '', component: WelcomeComponent },
  { path: 'counter', component: CounterComponent }
];
