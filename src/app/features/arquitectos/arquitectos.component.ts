import { Component, OnDestroy, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { SEO_RUTAS } from '../../core/data/seo-rutas.data';
import { ARQUITECTOS_FAQS, ARQUITECTOS_WHATSAPP } from '../../core/data/arquitectos.data';
import { KNX_PARTNER_TEXTOS } from '../../core/data/knx.data';
import { MedioCaso } from '../../core/models/proyecto.model';

@Component({
    selector: 'app-arquitectos',
    templateUrl: './arquitectos.component.html',
    styleUrls: ['./arquitectos.component.scss']
})
export class ArquitectosComponent implements OnInit, OnDestroy {
    readonly faqs = ARQUITECTOS_FAQS;
    readonly whatsapp = ARQUITECTOS_WHATSAPP;
    readonly partner = KNX_PARTNER_TEXTOS.certificado.linea;
    readonly pantalla: MedioCaso = {
        tipo: 'foto', src: 'assets/casos/knx-pantalla-cerca.webp', video: 'assets/casos/knx-pantalla-cerca.mp4',
        alt: 'Pantalla Gira en la pared de la entrada, con las luces, los enchufes y las persianas',
        pie: 'La pantalla de la entrada de un chalet que programamos.', ancho: 460, alto: 680
    };

    constructor(private seo: SeoService) { }

    ngOnInit(): void {
        this.seo.aplicarRuta('/arquitectos-interioristas');
        this.seo.addStructuredData({
            '@context': 'https://schema.org', '@type': 'Service', name: 'Domótica para arquitectos e interioristas',
            serviceType: 'Asesoría, instalación y programación de domótica para estudios de arquitectura e interiorismo',
            description: SEO_RUTAS['/arquitectos-interioristas'].description,
            provider: { '@id': 'https://civitech.es/#negocio' },
            areaServed: [{ '@type': 'City', name: 'Zaragoza' }, { '@type': 'AdministrativeArea', name: 'Aragón' }],
            url: 'https://civitech.es/arquitectos-interioristas/'
        }, 'schema-service');
        this.seo.addStructuredData({
            '@context': 'https://schema.org', '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://civitech.es/' },
                { '@type': 'ListItem', position: 2, name: 'Domótica para arquitectos e interioristas', item: 'https://civitech.es/arquitectos-interioristas/' }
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
