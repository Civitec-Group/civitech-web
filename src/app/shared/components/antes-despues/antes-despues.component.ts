import { Component, Input } from '@angular/core';
import { MedioCaso } from '../../../core/models/proyecto.model';

/** Dos fotos de la misma obra. Se comparan arrastrando, o con las flechas del teclado. */
@Component({
    selector: 'app-antes-despues',
    template: `
    <figure>
      <div class="lienzo" [style.--corte]="corte + '%'">
        <img [src]="despues.src" [alt]="despues.alt" [attr.width]="despues.ancho" [attr.height]="despues.alto">
        <img class="antes" [src]="antes.src" [alt]="antes.alt" [attr.width]="antes.ancho" [attr.height]="antes.alto">
        <span class="etiqueta etiqueta--antes" [class.fuera]="corte < 22">{{ antes.pie }}</span>
        <span class="etiqueta etiqueta--despues" [class.fuera]="corte > 78">{{ despues.pie }}</span>
        <span class="tirador" aria-hidden="true"><i class="fas fa-arrows-left-right"></i></span>
        <input type="range" min="0" max="100" [value]="corte" (input)="mover($event)"
          aria-label="Comparar antes y después" [attr.aria-valuetext]="corte + ' % de la foto de antes'">
      </div>
      <figcaption *ngIf="pie">{{ pie }}</figcaption>
    </figure>`,
    styleUrls: ['./antes-despues.component.scss']
})
export class AntesDespuesComponent {
    @Input() antes!: MedioCaso;
    @Input() despues!: MedioCaso;
    @Input() pie = '';
    corte = 46;

    mover(e: Event): void { this.corte = +(e.target as HTMLInputElement).value; }
}
