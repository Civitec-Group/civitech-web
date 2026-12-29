import { Injectable, Inject } from '@angular/core';
import { DOCUMENT, Location } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { SeoConfig, SEO_RUTAS, RUTA_CON_DATOS, rutaLimpia } from '../data/seo-rutas.data';

export type { SeoConfig } from '../data/seo-rutas.data';

@Injectable({
    providedIn: 'root'
})
export class SeoService {
    private baseUrl = 'https://civitech.es';
    private defaultImage = `${this.baseUrl}/assets/images/logo_civitec_domotica.png`;

    constructor(
        private titleService: Title,
        private metaService: Meta,
        private router: Router,
        private location: Location,
        @Inject(DOCUMENT) private document: Document
    ) {
        // Fallo del 23-dic-2026: este servicio se construye con AppComponent, cuando el router
        // todavía dice «/», y solo escuchaba los cambios de ruta en el navegador. En el prerender,
        // toda ruta cuyo componente no llamara a updateSeo (las tres legales) salía con el título
        // y el canonical de la portada, y /instaladores con su título pero canonical de portada.
        // Ahora la ruta inicial se lee de Location (en el servidor ya trae la ruta pedida) y
        // NavigationEnd se escucha también en el servidor.
        this.aplicarRuta(this.location.path() || this.router.url);
        this.router.events
            .pipe(filter(event => event instanceof NavigationEnd))
            .subscribe(event => this.aplicarRuta((event as NavigationEnd).urlAfterRedirects));
    }

    /**
     * Pone título, descripción, robots y canonical de una ruta fija (SEO_RUTAS). Las rutas con
     * datos las resuelve su componente; una ruta desconocida es un 404 y no se indexa.
     */
    aplicarRuta(url: string): void {
        const ruta = rutaLimpia(url);
        if (RUTA_CON_DATOS.test(ruta)) { return; }
        this.updateSeo(SEO_RUTAS[ruta] || SEO_RUTAS['/404']);
    }

    updateSeo(config: SeoConfig): void {
        // Los que comparten el enlace piden la imagen con dirección completa
        const imagen = config.image ? new URL(config.image, `${this.baseUrl}/`).href : this.defaultImage;

        // Update title
        this.titleService.setTitle(config.title);

        // Update standard meta tags
        this.metaService.updateTag({ name: 'description', content: config.description });
        this.metaService.updateTag({ name: 'keywords', content: config.keywords || '' });
        this.metaService.updateTag({ name: 'author', content: 'Civitec Domótica' });
        this.metaService.updateTag({ name: 'robots', content: config.robots || 'index, follow' });

        // Open Graph (Facebook, LinkedIn)
        this.metaService.updateTag({ property: 'og:type', content: 'website' });
        this.metaService.updateTag({ property: 'og:site_name', content: 'Civitec Domótica' });
        this.metaService.updateTag({ property: 'og:title', content: config.title });
        this.metaService.updateTag({ property: 'og:description', content: config.description });
        this.metaService.updateTag({ property: 'og:image', content: imagen });
        this.metaService.updateTag({ property: 'og:url', content: this.conBarra(config.url || this.baseUrl) });
        this.metaService.updateTag({ property: 'og:locale', content: 'es_ES' });

        // Twitter Card
        this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
        this.metaService.updateTag({ name: 'twitter:title', content: config.title });
        this.metaService.updateTag({ name: 'twitter:description', content: config.description });
        this.metaService.updateTag({ name: 'twitter:image', content: imagen });

        // Geo tags for local SEO
        this.metaService.updateTag({ name: 'geo.region', content: 'ES-Z' });
        this.metaService.updateTag({ name: 'geo.placename', content: 'Zaragoza' });
        this.metaService.updateTag({ name: 'geo.position', content: '41.648823;-0.889085' });
        this.metaService.updateTag({ name: 'ICBM', content: '41.648823, -0.889085' });

        // Add canonical URL
        this.updateCanonicalUrl(config.url || this.baseUrl);
    }

    private conBarra(url: string): string { return url.endsWith('/') ? url : `${url}/`; }

    private updateCanonicalUrl(url: string): void {
        // Cloudflare Pages sirve cada ruta CON barra final y devuelve 308 a la version sin
        // barra. Un canonical que apunta a un 308 no se indexa nunca: medido el 21-oct-2026,
        // Google tenia 36 paginas enviadas y 0 indexadas por esto desde la migracion del
        // 15-oct. Se normaliza aqui, en el unico sitio que escribe el canonical, en vez de
        // en las ~36 rutas de getSeoConfigForRoute.
        const canonical = this.conBarra(url);

        let link: HTMLLinkElement | null = this.document.querySelector('link[rel="canonical"]');

        if (!link) {
            link = this.document.createElement('link');
            link.setAttribute('rel', 'canonical');
            this.document.head.appendChild(link);
        }

        link.setAttribute('href', canonical);
    }

    setRobotsTag(content: string): void {
        this.metaService.updateTag({ name: 'robots', content });
    }

    addStructuredData(data: any, id: string = 'schema-main'): void {
        const existingScript = this.document.getElementById(id);
        if (existingScript) {
            existingScript.remove();
        }

        const script = this.document.createElement('script');
        script.id = id;
        script.type = 'application/ld+json';
        script.text = JSON.stringify(data);
        this.document.head.appendChild(script);
    }

    removeStructuredData(id: string): void {
        const script = this.document.getElementById(id);
        if (script) {
            script.remove();
        }
    }

    // addLocalBusinessSchema() retirado el 26-nov-2026: la ficha de empresa (LocalBusiness) va UNA vez,
    // estática en src/index.html con "@id": "https://civitech.es/#negocio". No volver a inyectarla aquí.
}
