import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UseCase } from '../../core/models/use-case.model';
import { UseCasesService } from '../../core/services/use-cases.service';
import { SeoService } from 'src/app/core/services/seo.service';
import { VIDEO_POR_USECASE } from 'src/app/core/data/videos.data';
import { MEDIO_POR_USECASE } from 'src/app/core/data/medios-paginas.data';
import { MedioCaso } from 'src/app/core/models/proyecto.model';

@Component({
  selector: 'app-use-case-detalle',
  templateUrl: './use-case-detalle.component.html',
  styleUrls: ['./use-case-detalle.component.scss']
})
export class UseCaseDetalleComponent implements OnInit, OnDestroy {
  useCase?: UseCase;
  /** Claves de VIDEOS de esta página. Los pinta y los declara <app-video-youtube>. */
  videos: string[] = [];
  /** Imagen nuestra. Si no hay, se queda la foto de la solución. */
  medio?: MedioCaso;
  pagina = '';
  /** Enlace de WhatsApp con el texto de esta página. Empieza siempre por «Hola, os escribo desde la web»:
   *  por esa frase se reconoce el origen del lead. */
  whatsapp = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private useCasesService: UseCasesService,
    private seoService: SeoService
  ) { }

  ngOnInit(): void {
    // Se escucha el parámetro (no la foto fija): los enlaces «También te puede interesar» llevan de una
    // página de /domotica a otra sin destruir el componente.
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug') || '';
      this.useCase = this.useCasesService.getUseCaseBySlug(slug);
      if (!this.useCase) {
        this.router.navigate(['/domotica-informacion']);
        return;
      }
      this.updateMetaTags();
      this.addSchemaMarkup();
      this.medio = MEDIO_POR_USECASE[slug];
      this.videos = VIDEO_POR_USECASE[slug] || [];
      this.pagina = `https://civitech.es/domotica/${slug}`;
      this.whatsapp = 'https://wa.me/34624074920?text=' + encodeURIComponent(
        `Hola, os escribo desde la web: me interesa ${this.useCase.waTexto || 'la domótica para mi casa'}.`);
    });
  }

  ngOnDestroy(): void {
    this.seoService.removeStructuredData('schema-service-detail');
    this.seoService.removeStructuredData('schema-breadcrumb-detail');
    if (this.useCase?.faqs?.length) { this.seoService.removeStructuredData('schema-FAQPage'); }
  }

  // Update SEO using the centralized service
  updateMetaTags(): void {
    if (!this.useCase) return;

    // Cada página lleva su título y su descripción completos. Antes se añadía a todas
    // «| Domótica Zaragoza | Civitec Domótica» y «Instalación profesional en Zaragoza.», y las
    // doce competían con la portada por la misma búsqueda (Search Console, 23-dic-2026).
    this.seoService.updateSeo({
      title: this.useCase.seoTitle || `${this.useCase.titulo} | Civitec Domótica`,
      description: this.useCase.metaDescription || this.useCase.descripcion,
      keywords: this.useCase.seoKeywords,
      image: this.useCase.imagen,
      url: `https://civitech.es/domotica/${this.useCase.slug}`
    });
  }

  addSchemaMarkup(): void {
    if (!this.useCase) return;
    const u = this.useCase;
    const url = `https://civitech.es/domotica/${u.slug}`;

    this.seoService.addStructuredData({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: u.h1 || u.titulo,
      description: u.metaDescription || u.descripcion,
      provider: { '@id': 'https://civitech.es/#negocio' },
      areaServed: { '@type': 'City', name: 'Zaragoza' },
      url
    }, 'schema-service-detail');

    this.seoService.addStructuredData({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://civitech.es' },
        { '@type': 'ListItem', position: 2, name: 'Soluciones', item: 'https://civitech.es/domotica-informacion' },
        { '@type': 'ListItem', position: 3, name: u.titulo, item: url }
      ]
    }, 'schema-breadcrumb-detail');

    // FAQPage con el MISMO id que el genérico de index.html (schema-FAQPage), para sustituirlo:
    // dos FAQPage en una página es un error para Google.
    if (u.faqs?.length) {
      this.seoService.addStructuredData({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: u.faqs.map(f => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: { '@type': 'Answer', text: f.respuesta }
        }))
      }, 'schema-FAQPage');
    }
  }
}
