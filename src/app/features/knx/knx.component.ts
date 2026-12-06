import { Component, OnInit, OnDestroy } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { KNX_PARTNER, KNX_PARTNER_URL, KNX_PARTNER_NUM, KNX_PARTNER_TEXTOS, KNX_FAQS, KNX_WHATSAPP, KNX_SEO, KNX_GALERIA } from '../../core/data/knx.data';


@Component({
    selector: 'app-knx',
    templateUrl: './knx.component.html',
    styleUrls: ['./knx.component.scss']
})
export class KnxComponent implements OnInit, OnDestroy {
    readonly knxPartner = KNX_PARTNER;
    readonly knxPartnerUrl = KNX_PARTNER === 'certificado' ? KNX_PARTNER_URL : '';
    /** Sello y línea del estado actual; null con false. */
    readonly partnerTxt = KNX_PARTNER ? KNX_PARTNER_TEXTOS[KNX_PARTNER] : null;
    readonly faqs = KNX_FAQS;
    readonly whatsapp = KNX_WHATSAPP;
    /** Fotos de Gira (no son instalaciones nuestras), cada una con su crédito. */
    readonly galeria = KNX_GALERIA;

    constructor(private seo: SeoService) { }

    ngOnInit(): void {
        this.seo.updateSeo(KNX_SEO);

        this.seo.addStructuredData({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Instalación e integración KNX en Zaragoza',
            serviceType: 'Integración KNX: proyecto, programación con ETS, puesta en marcha y documentación',
            description: KNX_SEO.description,
            provider: { '@id': 'https://civitech.es/#negocio' },
            areaServed: [
                { '@type': 'City', name: 'Zaragoza' },
                { '@type': 'AdministrativeArea', name: 'Aragón' }
            ],
            url: 'https://civitech.es/knx-zaragoza/'
        }, 'schema-service');

        this.seo.addStructuredData({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://civitech.es/' },
                { '@type': 'ListItem', position: 2, name: 'KNX en Zaragoza', item: 'https://civitech.es/knx-zaragoza/' }
            ]
        }, 'schema-breadcrumb');

        // Mismo id que el FAQPage general de index.html: lo sustituye (dos FAQPage en una página es un error).
        this.seo.addStructuredData({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: this.faqs.map(f => ({
                '@type': 'Question',
                name: f.pregunta,
                acceptedAnswer: { '@type': 'Answer', text: f.respuesta }
            }))
        }, 'schema-FAQPage');

        if (this.knxPartner === 'certificado') {
            // Solo con el certificado en la mano (nunca en 'formacion'). Mismo @id que la ficha de empresa de index.html: Google lo une al LocalBusiness.
            this.seo.addStructuredData({
                '@context': 'https://schema.org',
                '@type': 'LocalBusiness',
                '@id': 'https://civitech.es/#negocio',
                hasCredential: {
                    '@type': 'EducationalOccupationalCredential',
                    name: 'KNX Partner',
                    identifier: KNX_PARTNER_NUM,
                    credentialCategory: 'certificate',
                    recognizedBy: { '@type': 'Organization', name: 'KNX Association', url: 'https://www.knx.org' }
                }
            }, 'schema-knx-partner');
        }
    }

    ngOnDestroy(): void {
        this.seo.removeStructuredData('schema-service');
        this.seo.removeStructuredData('schema-breadcrumb');
        this.seo.removeStructuredData('schema-FAQPage');
        this.seo.removeStructuredData('schema-knx-partner');
    }
}
