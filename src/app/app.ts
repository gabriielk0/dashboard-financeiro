import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './home/home';
import { SobreComponent } from './sobre/sobre';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HomeComponent,SobreComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,
})
export class App {
  protected readonly title = signal('dashboard-financeiro');
}
