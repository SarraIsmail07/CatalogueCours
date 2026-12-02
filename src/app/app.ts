import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { Tete } from './composants/tete/tete';
import { ListeCours } from './composants/liste-cours/liste-cours';
import { Pied } from './composants/pied/pied';
import { DetailCours } from './composants/detail-cours/detail-cours';
import { Cours } from './donnees/cours';
import { Session } from './services/session';
import { Catalogue } from './services/catalogue';
import { Inscriptions } from './services/inscriptions';

@Component({
  selector: 'app-root',
  imports: [
    DetailCours,
    Tete,
    ListeCours,
    Pied,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('catalogue-cours');

  coursSelectionne: Cours | null = null;

  session = inject(Session);
  inscriptions = inject(Inscriptions);

  private router = inject(Router);
  private catalogue = inject(Catalogue);

  ngOnInit() {
    this.catalogue.charger();
  }

  onSelectionCours(c: Cours) {
    this.coursSelectionne = c;
  }

  deconnecter() {
    this.session.deconnecter();
    this.router.navigateByUrl('/');
  }
}
