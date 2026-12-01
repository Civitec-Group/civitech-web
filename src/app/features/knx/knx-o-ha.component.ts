import { Component, OnInit, OnDestroy } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { KNX_WHATSAPP, KNX_HA_SEO } from '../../core/data/knx.data';


@Component({
    selector: 'app-knx-o-ha',
    templateUrl: './knx-o-ha.component.html',
    styleUrls: ['./knx-o-ha.component.scss']
})
export class KnxOHaComponent implements OnInit, OnDestroy {
    readonly whatsapp = KNX_WHATSAPP;

    constructor(private seo: SeoService) { }

    ngOnInit(): void {
        this.seo.updateSeo(KNX_HA_SEO);

        this.seo.addStructuredData({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'KNX o Home Assistant: cuál elegir para tu casa',
            description: KNX_HA_SEO.description,
            inLanguage: 'es-ES',
            datePublished: '2026-12-01',
            dateModified: '2026-12-01',
            author: { '@id': 'https://civitech.es/#negocio' },
            publisher: { '@id': 'https://civitech.es/#negocio' },
            mainEntityOfPage: 'https://civitech.es/knx-zaragoza/knx-o-home-assistant/',
            about: [
                { '@type': 'Thing', name: 'KNX' },
                { '@type': 'SoftwareApplication', name: 'Home Assistant', url: 'https://www.home-assistant.io' }
            ]
        }, 'schema-article');

        this.seo.addStructuredData({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://civitech.es/' },
                { '@type': 'ListItem', position: 2, name: 'KNX en Zaragoza', item: 'https://civitech.es/knx-zaragoza/' },
                { '@type': 'ListItem', position: 3, name: 'KNX o Home Assistant', item: 'https://civitech.es/knx-zaragoza/knx-o-home-assistant/' }
            ]
        }, 'schema-breadcrumb');
    }

    ngOnDestroy(): void {
        this.seo.removeStructuredData('schema-article');
        this.seo.removeStructuredData('schema-breadcrumb');
    }
}
