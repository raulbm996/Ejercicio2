import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  contador = 20;
  contadorSignal = signal(20);
  public aumentar() {
    this.contador++;
    this.contadorSignal.update(value => value + 1);
  }
  public disminuir() {
    this.contador--;
    this.contadorSignal.update(value => value - 1);
  }
  public resetear() {
    this.contador = 20;
    this.contadorSignal.update(value => value = 20);
  }
}
