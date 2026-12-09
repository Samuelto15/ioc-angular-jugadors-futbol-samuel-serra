import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-estadistiques',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2>Estadístiques de jugadors</h2>

      @defer (on viewport) {
        <div class="resum-estadistiques">
          <p>Resum d'estadístiques carregat de manera diferida</p>
        </div>
      } @placeholder {
        <p>Les estadístiques es carregaran aquí</p>
      }
    </section>
  `,
})
export class EstadistiquesComponent {}