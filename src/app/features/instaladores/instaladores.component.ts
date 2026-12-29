import { Component, OnDestroy, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { SEO_RUTAS } from '../../core/data/seo-rutas.data';
import { INSTALADORES_FAQS, INSTALADORES_WHATSAPP } from '../../core/data/instaladores.data';
import { KNX_PARTNER_TEXTOS } from '../../core/data/knx.data';

@Component({
  selector: 'app-instaladores',
  templateUrl: './instaladores.component.html',
  styleUrls: ['./instaladores.component.scss']
})
export class InstalladoresComponent implements OnInit, OnDestroy {
  readonly faqs = INSTALADORES_FAQS;
  readonly whatsapp = INSTALADORES_WHATSAPP;
  readonly partner = KNX_PARTNER_TEXTOS.certificado.linea;

  constructor(private seo: SeoService) { }

  ngOnInit(): void {
    this.seo.aplicarRuta('/instaladores');
    // Con id: en el navegador sustituye al del prerender (antes salían dos iguales).
    this.seo.addStructuredData({
      '@context': 'https://schema.org', '@type': 'Service', name: 'Domótica para instaladores y reformistas',
      serviceType: 'Diseño, suministro, programación y puesta en marcha de domótica para instaladores eléctricos y reformistas',
      description: SEO_RUTAS['/instaladores'].description,
      provider: { '@id': 'https://civitech.es/#negocio' },
      areaServed: [{ '@type': 'City', name: 'Zaragoza' }, { '@type': 'AdministrativeArea', name: 'Aragón' }],
      url: 'https://civitech.es/instaladores/'
    }, 'schema-service');
    this.seo.addStructuredData({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://civitech.es/' },
        { '@type': 'ListItem', position: 2, name: 'Domótica para instaladores', item: 'https://civitech.es/instaladores/' }
      ]
    }, 'schema-breadcrumb');
    this.seo.addStructuredData({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: this.faqs.map(f => ({ '@type': 'Question', name: f.pregunta, acceptedAnswer: { '@type': 'Answer', text: f.respuesta } }))
    }, 'schema-FAQPage');
  }

  ngOnDestroy(): void {
    ['schema-service', 'schema-breadcrumb', 'schema-FAQPage'].forEach(id => this.seo.removeStructuredData(id));
  }
}
