import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser, isPlatformServer } from '@angular/common';
import { DragonballService, Character, Planet } from './services/dragonballapi.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>Dragon Ball - {{ platformInfo }}</h1>
      
      <button (click)="activeTab = 'characters'">Personajes</button>
      <button (click)="activeTab = 'planets'">Planetas</button>

      <div *ngIf="activeTab === 'characters'">
        <div class="grid">
          <div class="card" *ngFor="let item of characters">
            <img [src]="item.image" [alt]="item.name">
            <h3>{{ item.name }}</h3>
            <p>{{ item.race }}</p>
          </div>
        </div>
        <button (click)="changePage('characters', -1)" [disabled]="charPage === 1">Anterior</button>
        <span>Página {{ charPage }}</span>
        <button (click)="changePage('characters', 1)">Siguiente</button>
      </div>

      <div *ngIf="activeTab === 'planets'">
        <div class="grid">
          <div class="card" *ngFor="let item of planets">
            <img [src]="item.image" [alt]="item.name">
            <h3>{{ item.name }}</h3>
            <p>{{ item.isDestroyed ? 'Destruido' : 'Activo' }}</p>
          </div>
        </div>
        <button (click)="changePage('planets', -1)" [disabled]="planetPage === 1">Anterior</button>
        <span>Página {{ planetPage }}</span>
        <button (click)="changePage('planets', 1)">Siguiente</button>
      </div>
    </div>
  `,
  styles: [`
    .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
    h1 { text-align: center; }
    button { padding: 10px 20px; margin: 10px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; margin: 20px 0; }
    .card { border: 1px solid #ddd; padding: 15px; text-align: center; }
    .card img { width: 100%; height: 180px; object-fit: cover; }
  `]
})
export class App implements OnInit {
  characters: any[] = [];
  planets: any[] = [];
  activeTab = 'characters';
  charPage = 1;
  planetPage = 1;
  platformInfo = '';

  constructor(
    private service: DragonballService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.platformInfo = 'Browser';
      console.log('BROWSER MODE');
    }
    if (isPlatformServer(this.platformId)) {
      this.platformInfo = 'Server';
      console.log('SERVER MODE');
    }
  }

  ngOnInit() {
    this.loadCharacters();
  }

  loadCharacters() {
    this.service.getCharacters(this.charPage).subscribe((data: any) => {
      this.characters = data.items;
    });
  }

  loadPlanets() {
    this.service.getPlanets(this.planetPage).subscribe((data: any) => {
      this.planets = data.items;
    });
  }

  changePage(type: string, direction: number) {
    if (type === 'characters') {
      this.charPage += direction;
      this.loadCharacters();
    } else {
      this.planetPage += direction;
      this.loadPlanets();
    }
  }
}