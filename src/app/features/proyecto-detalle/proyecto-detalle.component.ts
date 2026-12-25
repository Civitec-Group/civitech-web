import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Proyecto } from '../../core/models/proyecto.model';
import { ProyectosService } from '../../core/services/proyectos.service';
import { SeoService } from 'src/app/core/services/seo.service';
import { VIDEO_POR_CASO } from 'src/app/core/data/videos.data';

const WEB = 'https://civitech.es';

@Component({
  selector: 'app-proyecto-detalle',
  templateUrl: './proyecto-detalle.component.html',
  styleUrls: ['./proyecto-detalle.component.scss']
})
export class ProyectoDetalleComponent implements OnInit, OnDestroy {
  proyecto?: Proyecto;
  otros: Proyecto[] = [];
  whatsapp = '';
  /** Claves de VIDEOS de este caso. Los pinta y los declara <app-video-youtube>. */
  videos: string[] = [];
  pagina = '';
  private sub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private proyectosService: ProyectosService,
    private seoService: SeoService
  ) { }

  ngOnInit(): void {
    // Suscrito y no snapshot: de una ficha se pasa a otra sin salir del componente.
    this.sub = this.route.paramMap.subscribe(p => {
      const caso = this.proyectosService.getProyectoBySlug(p.get('slug') || '');
      if (!caso) {
        this.router.navigate(['/proyectos']);
        return;
      }
      this.proyecto = caso;
      this.videos = VIDEO_POR_CASO[caso.slug] || [];
      this.pagina = `${WEB}/proyectos/${caso.slug}`;
      this.otros = this.proyectosService.getProyectos().filter(c => c.slug !== caso.slug)
        .sort((a, b) => this.parecido(b, caso) - this.parecido(a, caso)).slice(0, 3);
      this.whatsapp = 'https://wa.me/34624074920?text=' +
        encodeURIComponent(`Hola, os escribo desde la web. He visto «${caso.nombre}» y quiero algo parecido`);
      this.seo(caso);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.seoService.removeStructuredData('schema-proyecto');
  }

  enLlano(t: string[]): string { return this.proyectosService.enLlano(t); }

  private parecido(a: Proyecto, b: Proyecto): number {
    return a.usos.filter(u => b.usos.includes(u)).length + (a.lugar === b.lugar ? 0.5 : 0);
  }

  private seo(c: Proyecto): void {
    const url = `${WEB}/proyectos/${c.slug}`;
    const imagen = `${WEB}/${c.comparador?.despues.src || c.medios?.[0]?.src || 'assets/casos/civitec-home-compartir.jpg'}`;
    this.seoService.updateSeo({ title: c.ficha!.seoTitle, description: c.ficha!.seoDescription, image: imagen, url });
    this.seoService.addStructuredData({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: c.ficha!.titulo,
          description: c.ficha!.seoDescription,
          image: imagen,
          url: url + '/',
          datePublished: c.ficha!.publicado,
          dateModified: c.ficha!.actualizado,
          author: { '@type': 'Organization', name: 'Civitec Domótica', url: WEB },
          publisher: { '@id': `${WEB}/#negocio` }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Casos', item: `${WEB}/proyectos/` },
            { '@type': 'ListItem', position: 2, name: c.nombre, item: url + '/' }
          ]
        }
      ]
    }, 'schema-proyecto');
  }
}
