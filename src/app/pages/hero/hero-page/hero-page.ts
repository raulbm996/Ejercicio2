import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-hero-page',
  standalone: true,
  imports: [],
  templateUrl: './hero-page.component.html',
  styleUrl: './hero-page.css' // Asegúrate de que el archivo se llame así
})
export class HeroPageComponent {
  // 1. Señales
  public name = signal('Ironman');
  public age = signal(45);

  // 2. Métodos solicitados
  getHeroDescription() {
    return `${this.name()} - ${this.age()}`;
  }

  changeHero() {
    this.name.set('Spiderman');
    this.age.set(22);
  }

  changeAge() {
    this.age.set(60); // Este es el que faltaba para el botón de "Cambiar edad"
  }

  resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }
}
