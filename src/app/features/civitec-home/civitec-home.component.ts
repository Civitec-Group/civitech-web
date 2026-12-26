import { Component, OnDestroy, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { SEO_RUTAS } from '../../core/data/seo-rutas.data';
import { ALARMA_3D, PANELES, PANEL_CALEFACCION } from '../../core/services/proyectos.service';
import { CASA_3D } from '../../core/data/medios-paginas.data';
import { HOME_FAQS, HOME_WHATSAPP } from '../../core/data/civitec-home.data';
import { MedioCaso } from '../../core/models/proyecto.model';

@Component({
    selector: 'app-civitec-home',
    templateUrl: './civitec-home.component.html',
    styleUrls: ['./civitec-home.component.scss']
})
export class CivitecHomeComponent implements OnInit, OnDestroy {
    readonly faqs = HOME_FAQS;
    readonly whatsapp = HOME_WHATSAPP;
    readonly casa: MedioCaso = CASA_3D;
    readonly alarma: MedioCaso = ALARMA_3D;
    readonly pantallas: { titulo: string; texto: string; medio: MedioCaso }[] = [
        { titulo: 'Quién llama a la puerta', texto: 'Te llega el aviso, ves quién es y le abres desde el móvil.', medio: PANELES[0] },
        { titulo: 'Calor donde estás', texto: 'Cada habitación a su temperatura, y «Me voy» para bajarlo todo al salir.', medio: PANEL_CALEFACCION },
        { titulo: 'El sol, aprovechado', texto: 'Ves lo que producen tus placas y a dónde va: a la casa, a la batería o al coche.', medio: PANELES[1] }
    ];

    constructor(private seo: SeoService) { }

    ngOnInit(): void {
        this.seo.aplicarRuta('/civitec-home');
        this.seo.addStructuredData({
            '@context': 'https://schema.org', '@type': 'Service', name: 'Civitec Home',
            serviceType: 'Sistema de domótica para viviendas y negocios: instalación, configuración y mantenimiento',
            description: SEO_RUTAS['/civitec-home'].description,
            brand: { '@type': 'Brand', name: 'Civitec Home', logo: 'https://civitech.es/assets/logos/civitec-home-claro.svg' },
            provider: { '@id': 'https://civitech.es/#negocio' },
            areaServed: [{ '@type': 'City', name: 'Zaragoza' }, { '@type': 'AdministrativeArea', name: 'Aragón' }],
            url: 'https://civitech.es/civitec-home/'
        }, 'schema-service');
        this.seo.addStructuredData({
            '@context': 'https://schema.org', '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://civitech.es/' },
                { '@type': 'ListItem', position: 2, name: 'Civitec Home', item: 'https://civitech.es/civitec-home/' }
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
