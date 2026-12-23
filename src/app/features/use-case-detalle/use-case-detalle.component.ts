import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UseCase } from '../../core/models/use-case.model';
import { UseCasesService } from '../../core/services/use-cases.service';
import { SeoService } from 'src/app/core/services/seo.service';
import { VIDEO_POR_USECASE } from 'src/app/core/data/videos.data';

@Component({
  selector: 'app-use-case-detalle',
  templateUrl: './use-case-detalle.component.html',
  styleUrls: ['./use-case-detalle.component.scss']
})
export class UseCaseDetalleComponent implements OnInit, OnDestroy {
  useCase?: UseCase;
  faqExpandido: { [key: number]: boolean } = {};
  /** Claves de VIDEOS de esta página. Los pinta y los declara <app-video-youtube>. */
  videos: string[] = [];
  pagina = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private useCasesService: UseCasesService,
    private seoService: SeoService
  ) { }

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.useCase = this.useCasesService.getUseCaseBySlug(slug);
      if (!this.useCase) {
        this.router.navigate(['/domotica-informacion']);
      } else {
        this.updateMetaTags();
        this.addSchemaMarkup();
        this.videos = VIDEO_POR_USECASE[slug] || [];
        this.pagina = `https://civitech.es/domotica/${slug}`;
      }
    }
  }

  ngOnDestroy(): void {
    this.seoService.removeStructuredData('schema-service-detail');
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

    const schema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": this.useCase.titulo,
      "description": this.useCase.descripcionDetallada,
      "provider": { "@id": "https://civitech.es/#negocio" },
      "areaServed": {
        "@type": "Place",
        "name": "Aragón, España"
      },
      "offers": {
        "@type": "Offer",
        "availability": "https://schema.org/InStock"
      }
    };

    this.seoService.addStructuredData(schema, 'schema-service-detail');
  }

  volver(): void {
    this.router.navigate(['/domotica-informacion']);
  }

  contactar(): void {
    this.router.navigate(['/contactanos']);
  }

  toggleFaq(index: number): void {
    this.faqExpandido[index] = !this.faqExpandido[index];
  }
}
