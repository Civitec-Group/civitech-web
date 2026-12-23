import { Component, Input } from '@angular/core';
import { Proyecto } from '../../../core/models/proyecto.model';

/** Caso con material propio (foto o pantalla real) y página propia. */
@Component({
    selector: 'app-caso-destacado',
    template: `
    <a class="caso" [routerLink]="['/proyectos', caso.slug]">
      <div class="caso__medios">
        <app-medio-caso *ngFor="let m of caso.medios" [medio]="m" [conPie]="false"></app-medio-caso>
      </div>
      <div class="caso__texto">
        <h3>{{ caso.nombre }}</h3>
        <p>{{ caso.resumen }}</p>
        <span class="caso__ver">Ver cómo funciona</span>
      </div>
    </a>`,
    styleUrls: ['./caso-destacado.component.scss']
})
export class CasoDestacadoComponent {
    @Input() caso!: Proyecto;
}
