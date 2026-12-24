import { Component, OnDestroy, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { SEO_RUTAS } from '../../core/data/seo-rutas.data';
import { PARTIDAS, PRECIOS_FAQS, PRECIOS_FECHA, PRECIOS_WHATSAPP, PRESUPUESTOS } from '../../core/data/precios.data';

@Component({
    selector: 'app-precios',
    templateUrl: './precios.component.html',
    styleUrls: ['./precios.component.scss']
})
export class PreciosComponent implements OnInit, OnDestroy {
    readonly presupuestos = PRESUPUESTOS;
    readonly partidas = PARTIDAS;
    readonly faqs = PRECIOS_FAQS;
    readonly fecha = PRECIOS_FECHA;
    readonly whatsapp = PRECIOS_WHATSAPP;

    constructor(private seo: SeoService) { }

    ngOnInit(): void {
        this.seo.aplicarRuta('/precios-domotica');
        this.seo.addStructuredData({
            '@context': 'https://schema.org', '@type': 'Service', name: 'Precios de domótica',
            serviceType: 'Instalación de domótica en viviendas y negocios',
            description: SEO_RUTAS['/precios-domotica'].description,
            provider: { '@id': 'https://civitech.es/#negocio' },
            areaServed: [{ '@type': 'City', name: 'Zaragoza' }, { '@type': 'AdministrativeArea', name: 'Aragón' }],
            url: 'https://civitech.es/precios-domotica/'
        }, 'schema-service');
        this.seo.addStructuredData({
            '@context': 'https://schema.org', '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://civitech.es/' },
                { '@type': 'ListItem', position: 2, name: 'Precios de domótica', item: 'https://civitech.es/precios-domotica/' }
            ]
        }, 'schema-breadcrumb');
        // Mismo id que el FAQPage general de index.html: lo sustituye.
        this.seo.addStructuredData({
            '@context': 'https://schema.org', '@type': 'FAQPage',
            mainEntity: this.faqs.map(f => ({ '@type': 'Question', name: f.pregunta, acceptedAnswer: { '@type': 'Answer', text: f.respuesta } }))
        }, 'schema-FAQPage');
    }

    ngOnDestroy(): void {
        ['schema-service', 'schema-breadcrumb', 'schema-FAQPage'].forEach(id => this.seo.removeStructuredData(id));
    }
}
