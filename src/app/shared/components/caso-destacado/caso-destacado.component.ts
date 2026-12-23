import { Component, Input } from '@angular/core';
import { MedioCaso, Proyecto } from '../../../core/models/proyecto.model';

/** Tarjeta de un caso: foto a sangre, pantalla entera en su aparato, las dos cosas, o un dibujo. */
@Component({
    selector: 'app-caso-destacado',
    template: `
    <a class="caso" [routerLink]="['/proyectos', caso.slug]">
      <div class="caso__imagen" [class.con-foto]="foto">
        <img *ngIf="foto as f" class="caso__foto" [src]="f.src" [alt]="f.alt" loading="lazy">
        <app-medio-caso *ngIf="aparato as a" [ngClass]="a.tipo" [medio]="a" [conPie]="false"></app-medio-caso>
        <img *ngIf="caso.ilustracion as i" class="caso__foto" [src]="i.src" [alt]="i.alt" loading="lazy">
      </div>
      <div class="caso__texto">
        <span class="caso__con">{{ caso.tecnologias[0] }}<span *ngIf="aparato?.demo"> · panel de demostración</span></span>
        <h3>{{ caso.nombre }}</h3>
        <p>{{ caso.resumen }}</p>
      </div>
    </a>`,
    styleUrls: ['./caso-destacado.component.scss']
})
export class CasoDestacadoComponent {
    @Input() set proyecto(c: Proyecto) {
        this.caso = c;
        this.foto = c.medios?.find(m => m.tipo === 'foto');
        this.aparato = c.medios?.find(m => m.tipo !== 'foto');
    }
    caso!: Proyecto;
    foto?: MedioCaso;
    aparato?: MedioCaso;
}
