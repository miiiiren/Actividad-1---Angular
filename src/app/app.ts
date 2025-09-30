import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Presentacion } from './presentacion/presentacion';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Presentacion],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('actividad1');
}
