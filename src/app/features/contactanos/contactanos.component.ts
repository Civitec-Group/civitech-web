import { Component } from '@angular/core';

import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-contactanos',
  templateUrl: './contactanos.component.html',
  styleUrls: ['./contactanos.component.scss']
})
export class ContactanosComponent {

  // Opiniones de relleno retiradas. Solo contenido real.
  opiniones: { src: string; nombre: string; resenia: string }[] = [];

  constructor(private seo: SeoService) {
    this.seo.aplicarRuta('/contactanos');
  }

}
