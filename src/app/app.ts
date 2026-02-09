// src/app/app.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Ajustamos la ruta según tu árbol de archivos
import { CounterPageComponent } from './pages/counter/counter-pages.component/counter-pages.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CounterPageComponent], // Esto quita el error de app.html
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent { }
