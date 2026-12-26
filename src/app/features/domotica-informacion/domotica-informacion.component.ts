import { Component } from '@angular/core';

import { SeoService } from 'src/app/core/services/seo.service';

@Component({
  selector: 'domotica-informacion',
  templateUrl: './domotica-informacion.component.html',
  styleUrls: ['./domotica-informacion.component.scss']
})
export class DomoticaInformacionComponent {
  readonly whatsapp = 'https://wa.me/34624074920?text=' + encodeURIComponent('Hola, os escribo desde la web: me interesa la domótica para mi casa.');

  constructor(private seoService: SeoService) {
    this.seoService.aplicarRuta('/domotica-informacion');
  }
}
