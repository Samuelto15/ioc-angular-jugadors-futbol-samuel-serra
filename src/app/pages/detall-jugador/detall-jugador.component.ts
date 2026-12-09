import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-detall-jugador',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section>
      <h2>Detall del jugador</h2>
      <p>Vista de detall preparant-se per a l'Exercici 2.</p>
      <a routerLink="/jugadors">Tornar al catàleg</a>
    </section>
  `,
})
export class DetallJugadorComponent {}