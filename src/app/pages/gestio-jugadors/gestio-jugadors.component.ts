import { Component } from '@angular/core';

@Component({
  selector: 'app-gestio-jugadors',
  standalone: true,
  template: `
    <section>
      <h2>Gestió de jugadors (zona protegida)</h2>
      <p>Aquesta secció es protegirà amb el guard a l'Exercici 3.</p>
    </section>
  `,
})
export class GestioJugadorsComponent {}