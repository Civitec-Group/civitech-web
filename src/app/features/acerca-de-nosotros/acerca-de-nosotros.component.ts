import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { ProyectosService } from '../../core/services/proyectos.service';
import { PANELES } from '../../core/services/proyectos.service';
import { MedioCaso, Proyecto } from '../../core/models/proyecto.model';

@Component({
  selector: 'app-acerca-de-nosotros',
  templateUrl: './acerca-de-nosotros.component.html',
  styleUrls: ['./acerca-de-nosotros.component.scss']
})
export class AcercaDeNosotrosComponent implements OnInit {

  // Casos de ProyectosService. KNX va en grande con su vídeo; en /proyectos se cuenta con el antes y el después.
  knx?: Proyecto;
  casosDestacados: Proyecto[] = [];

  readonly movilCamaras: MedioCaso = { ...PANELES[0], pie: 'Cámaras, cerradura y alarma en la misma app. La imagen de cámara es una vista de la casa en 3D.' };

  readonly movilCasa: MedioCaso = {
    tipo: 'movil', demo: true, src: 'assets/casos/casa3d-movil.webp', video: 'assets/casos/casa3d-movil.mp4', ancho: 780, alto: 1688,
    alt: 'Una casa en 3D en el móvil: anochece y se van encendiendo las luces de cada estancia',
    pie: 'Tocas una habitación y mandas en ella. Es nuestra casa de demostración, y la puedes probar.'
  };

  constructor(private seoService: SeoService, private proyectosService: ProyectosService) { }

  ngOnInit(): void {
    this.knx = this.proyectosService.getProyectoBySlug('chalet-con-knx');
    this.casosDestacados = ['lavanderia-autoservicio', 'calefaccion-por-habitaciones', 'alarma-en-el-movil']
      .map(s => this.proyectosService.getProyectoBySlug(s)!);
  }

  // Testimonios retirados (eran inventados). Solo reseñas REALES de Google. Rellenar cuando existan.
  opiniones: { src: string; nombre: string; resenia: string }[] = [];


}
