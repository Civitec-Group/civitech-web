import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { LUGARES, PANELES, ProyectosService, SISTEMAS, USOS } from '../../core/services/proyectos.service';
import { MedioCaso, Proyecto } from '../../core/models/proyecto.model';
import { SeoService } from '../../core/services/seo.service';

type Grupo = 'lugar' | 'uso' | 'sistema';

@Component({
  selector: 'app-proyectos',
  templateUrl: './proyectos.component.html',
  styleUrls: ['./proyectos.component.scss']
})
export class ProyectosComponent implements OnInit, OnDestroy {
  readonly grupos: { id: Grupo; nombre: string; opciones: { id: string; nombre: string }[] }[] = [
    { id: 'lugar', nombre: 'Dónde', opciones: LUGARES },
    { id: 'uso', nombre: 'Para qué', opciones: USOS },
    { id: 'sistema', nombre: 'Con qué', opciones: SISTEMAS }
  ];
  /** Lavandería, energía y cámaras ya salen en sus tarjetas (la de cámaras, en el taller). */
  readonly paneles = PANELES.filter(p => !/energia|lavanderia|camaras/.test(p.src));
  readonly tableta: MedioCaso = {
    tipo: 'tableta', demo: true, src: 'assets/casos/casa3d-tableta.webp', ancho: 1600, alto: 1112,
    alt: 'Panel en una tableta con la casa en 3D de noche: se tocan las luces, las persianas y el aire de cada estancia',
    pie: 'La casa en 3D: tocas una estancia y mandas en ella.'
  };

  elegido: Record<Grupo, string | null> = { lugar: null, uso: null, sistema: null };
  casos: Proyecto[] = [];
  visibles: Proyecto[] = [];
  knx?: Proyecto;
  private sub?: Subscription;

  readonly whatsapp = 'https://wa.me/34624074920?text=' +
    encodeURIComponent('Hola, os escribo desde la web. He visto vuestros casos y quiero algo parecido');

  constructor(
    private proyectosService: ProyectosService,
    private seo: SeoService,
    private ruta: ActivatedRoute,
    private router: Router,
    @Inject(PLATFORM_ID) private plataforma: object
  ) { }

  ngOnInit(): void {
    this.casos = this.proyectosService.getProyectos();
    this.knx = this.proyectosService.getProyectoBySlug('chalet-con-knx');
    this.filtrar();
    this.seo.updateSeo({
      title: 'Casos reales de domótica en Zaragoza | Civitec Domótica',
      description: 'Casos reales en viviendas, lavanderías, trasteros, talleres y garajes, con KNX, Home Assistant, Yubii, Delta Dore y Hikvision. Con fotos y paneles.',
      keywords: 'casos domótica zaragoza, proyectos domótica zaragoza, domótica viviendas, domótica negocios zaragoza, knx zaragoza',
      image: 'https://civitech.es/assets/casos/knx-cuadro.webp',
      url: 'https://civitech.es/proyectos'
    });
    if (!isPlatformBrowser(this.plataforma)) { return; }
    // Enlaces antiguos /proyectos#caso: ahora cada caso tiene su página.
    this.sub = this.ruta.fragment.subscribe(f => {
      if (f && this.proyectosService.getProyectoBySlug(f)) { this.router.navigate(['/proyectos', f], { replaceUrl: true }); }
    });
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  get filtrando(): boolean { return Object.values(this.elegido).some(Boolean); }

  /** Una opción que dejaría la lista vacía se desactiva. */
  hay(grupo: Grupo, id: string): boolean {
    return this.casos.some(c => this.cumple(c, { ...this.elegido, [grupo]: id }));
  }

  elegir(grupo: Grupo, id: string): void {
    this.elegido = { ...this.elegido, [grupo]: this.elegido[grupo] === id ? null : id };
    this.filtrar();
  }

  quitarFiltros(): void {
    this.elegido = { lugar: null, uso: null, sistema: null };
    this.filtrar();
  }

  /** Sin filtros, el caso KNX no se repite: ya preside la página. */
  private filtrar(): void {
    this.visibles = this.casos.filter(c => this.filtrando ? this.cumple(c, this.elegido) : c !== this.knx);
  }

  porSlug(_: number, c: Proyecto): string { return c.slug; }

  private cumple(c: Proyecto, e: Record<Grupo, string | null>): boolean {
    return (!e.lugar || c.lugar === e.lugar)
      && (!e.uso || (c.usos as string[]).includes(e.uso))
      && (!e.sistema || (c.sistemas as string[]).includes(e.sistema));
  }
}
