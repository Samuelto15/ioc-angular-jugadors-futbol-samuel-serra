import { Component, inject, signal } from '@angular/core';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';

interface Molla {
  etiqueta: string;
  url: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly molles = signal<Molla[]>([]);

  constructor() {
    this.molles.set(this.construeixMolles());
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.molles.set(this.construeixMolles()));
  }

  private construeixMolles(): Molla[] {
    const molles: Molla[] = [{ etiqueta: 'Inici', url: '/jugadors' }];
    let url = '';
    let actual = this.route.root;

    while (actual.firstChild) {
      actual = actual.firstChild;
      const segments = actual.snapshot.url.map((s) => s.path).join('/');
      if (segments) {
        url += `/${segments}`;
      }
      const etiqueta = actual.snapshot.data['breadcrumb'];
      if (etiqueta && molles[molles.length - 1].etiqueta !== etiqueta) {
        molles.push({ etiqueta, url });
      }
    }

    return molles;
  }
}