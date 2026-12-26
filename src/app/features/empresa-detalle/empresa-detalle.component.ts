import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmpresaSegmentosService, EmpresaSegmento } from '../../core/services/empresa-segmentos.service';
import { SeoService } from '../../core/services/seo.service';
import { VIDEO_POR_EMPRESA } from '../../core/data/videos.data';
import { MEDIO_POR_EMPRESA } from '../../core/data/medios-paginas.data';
import { MedioCaso } from '../../core/models/proyecto.model';

@Component({
    selector: 'app-empresa-detalle',
    templateUrl: './empresa-detalle.component.html',
    styleUrls: ['./empresa-detalle.component.scss']
})
export class EmpresaDetalleComponent implements OnInit, OnDestroy {

    segmento: EmpresaSegmento | undefined;
    /** Claves de VIDEOS de esta página. Los pinta y los declara <app-video-youtube>. */
    videos: string[] = [];
    medio?: MedioCaso;
    pagina = '';
    /** Enlace de WhatsApp con el texto de esta página. Empieza siempre por «Hola, os escribo desde la web»:
     *  por esa frase se reconoce el origen del lead. */
    whatsapp = '';

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private segmentosService: EmpresaSegmentosService,
        private seo: SeoService
    ) { }

    ngOnInit(): void {
        this.route.paramMap.subscribe(params => {
            const slug = params.get('slug') || '';
            this.segmento = this.segmentosService.getBySlug(slug);

            if (!this.segmento) {
                this.router.navigate(['/empresas']);
                return;
            }

            const s = this.segmento;
            this.medio = MEDIO_POR_EMPRESA[slug];

            // Standard meta tags
            this.seo.updateSeo({
                title: s.seo.title,
                description: s.seo.description,
                keywords: s.seo.keywords,
                image: MEDIO_POR_EMPRESA[slug]?.src,
                url: `https://civitech.es/empresas/${slug}`
            });

            // JSON-LD: Service schema
            this.seo.addStructuredData({
                '@context': 'https://schema.org',
                '@type': 'Service',
                name: s.seoTitle,
                description: s.seo.description,
                provider: { '@id': 'https://civitech.es/#negocio' },
                areaServed: {
                    '@type': 'City',
                    name: 'Zaragoza'
                },
                serviceType: 'Domótica y Automatización Empresarial',
                url: `https://civitech.es/empresas/${slug}`,
                offers: {
                    '@type': 'Offer',
                    priceCurrency: 'EUR',
                    availability: 'https://schema.org/InStock',
                    description: s.ofertaSchema || 'Presupuesto gratuito en 24 horas desde que tenemos todos los datos.'
                }
            }, 'schema-service');

            // JSON-LD: BreadcrumbList schema
            this.seo.addStructuredData({
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://civitech.es' },
                    { '@type': 'ListItem', position: 2, name: 'Empresas', item: 'https://civitech.es/empresas' },
                    { '@type': 'ListItem', position: 3, name: s.nombre, item: `https://civitech.es/empresas/${slug}` }
                ]
            }, 'schema-breadcrumb');

            // JSON-LD: FAQPage del sector. Usa el MISMO id que el FAQPage genérico de index.html
            // (schema-FAQPage) para sustituirlo en esta página: dos FAQPage en una página es un error para Google.
            if (s.faqs?.length) {
                this.seo.addStructuredData({
                    '@context': 'https://schema.org',
                    '@type': 'FAQPage',
                    mainEntity: s.faqs.map(f => ({
                        '@type': 'Question',
                        name: f.pregunta,
                        acceptedAnswer: { '@type': 'Answer', text: f.respuesta }
                    }))
                }, 'schema-FAQPage');
            }

            this.whatsapp = 'https://wa.me/34624074920?text=' + encodeURIComponent(
                `Hola, os escribo desde la web: me interesa ${s.waTexto || 'la domótica para mi negocio'}.`);

            this.videos = VIDEO_POR_EMPRESA[slug] || [];
            this.pagina = `https://civitech.es/empresas/${slug}`;
        });
    }

    ngOnDestroy(): void {
        this.seo.removeStructuredData('schema-service');
        this.seo.removeStructuredData('schema-breadcrumb');
        if (this.segmento?.faqs?.length) { this.seo.removeStructuredData('schema-FAQPage'); }
    }
}
