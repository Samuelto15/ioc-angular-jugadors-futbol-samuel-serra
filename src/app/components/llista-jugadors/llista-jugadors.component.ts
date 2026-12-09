import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Jugador } from '../../models/jugador.model';
import { TargetaJugadorComponent } from '../targeta-jugador/targeta-jugador.component';

@Component({
  selector: 'app-llista-jugadors',
  standalone: true,
  imports: [ScrollingModule, TargetaJugadorComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './llista-jugadors.component.html',
  styleUrl: './llista-jugadors.component.scss',
})
export class LlistaJugadorsComponent {
  @Input({ required: true }) jugadors: Jugador[] = [];
  @Output() seleccionar = new EventEmitter<Jugador>();

  readonly itemSize = 220;

  trackById(_index: number, jugador: Jugador): string {
    return jugador.id;
  }
}