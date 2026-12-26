import { Component } from '@angular/core';

import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-contactanos',
  templateUrl: './contactanos.component.html',
  styleUrls: ['./contactanos.component.scss']
})
export class ContactanosComponent {
  readonly whatsapp = 'https://wa.me/34624074920?text=' + encodeURIComponent('Hola, os escribo desde la web: quiero pedir presupuesto.');

  constructor(private seo: SeoService) {
    this.seo.aplicarRuta('/contactanos');
  }

}
