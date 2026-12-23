import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { LUGARES, ProyectosService, USOS } from '../../core/services/proyectos.service';
import { LugarCaso, Proyecto, UsoCaso } from '../../core/models/proyecto.model';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-proyectos',
  templateUrl: './proyectos.component.html',
  styleUrls: ['./proyectos.component.scss']
})
export class ProyectosComponent implements OnInit, AfterViewInit, OnDestroy {
  readonly lugares = LUGARES;
  readonly usos = USOS;
  casos: Proyecto[] = [];
  destacados: Proyecto[] = [];

  lugar: LugarCaso | null = null;
  uso: UsoCaso | null = null;
  abierto: string | null = null;
  private sub?: Subscription;

  readonly whatsapp = 'https://wa.me/34624074920?text=' +
    encodeURIComponent('Hola, os escribo desde la web. He visto vuestros casos y quiero algo parecido');

  constructor(
    private proyectosService: ProyectosService,
    private seo: SeoService,
    private ruta: ActivatedRoute,
    private el: ElementRef<HTMLElement>,
    @Inject(PLATFORM_ID) private plataforma: object
  ) { }

  ngOnInit(): void {
    this.casos = this.proyectosService.getProyectos();
    this.destacados = this.casos.filter(c => c.ficha && c.medios?.length);
    this.seo.updateSeo({
      title: 'Casos reales de domótica en Zaragoza | Civitec Domótica',
      description: 'Casos reales en viviendas, lavanderías, trasteros, talleres y garajes: calefacción por habitaciones, alarma, control de accesos, cámaras y placas solares.',
      keywords: 'casos domótica zaragoza, proyectos domótica zaragoza, domótica viviendas, domótica negocios zaragoza',
      image: 'https://civitech.es/assets/casos/casa-dia.webp',
      url: 'https://civitech.es/proyectos'
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.plataforma)) { return; }
    // Desde una página de sector se llega a /proyectos#caso: se abre y se baja hasta él.
    this.sub = this.ruta.fragment.subscribe(f => {
      if (!f || !this.casos.some(c => c.slug === f)) { return; }
      setTimeout(() => {
        const caso = this.el.nativeElement.querySelector<HTMLDetailsElement>('#' + CSS.escape(f));
        if (!caso) { return; }
        this.quitarFiltros();
        caso.open = true;
        caso.scrollIntoView({ block: 'start' });
      }, 200);
    });
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  visible(c: Proyecto): boolean {
    return (!this.lugar || c.lugar === this.lugar) && (!this.uso || c.usos.includes(this.uso));
  }

  /** Un filtro que dejaría la lista vacía se desactiva. */
  hay(l: LugarCaso | null, u: UsoCaso | null): boolean {
    return this.casos.some(c => (!l || c.lugar === l) && (!u || c.usos.includes(u)));
  }

  get total(): number { return this.casos.filter(c => this.visible(c)).length; }

  elegirLugar(id: LugarCaso): void { this.lugar = this.lugar === id ? null : id; }
  elegirUso(id: UsoCaso): void { this.uso = this.uso === id ? null : id; }
  enLlano(t: string[]): string { return this.proyectosService.enLlano(t); }
  quitarFiltros(): void { this.lugar = null; this.uso = null; }
}
