import { CASA_3D } from '../../core/data/medios-paginas.data';
import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { ProyectosService } from '../../core/services/proyectos.service';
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

  readonly movilCasa: MedioCaso = CASA_3D;

  readonly enCasa = [
    { nombre: 'Persianas', ruta: '/domotica/persianas-automaticas', texto: 'A su hora, con el pulsador o desde el móvil.' },
    { nombre: 'Calefacción y aire', ruta: '/domotica/climatizacion-inteligente', texto: 'Cada habitación a su temperatura.' },
    { nombre: 'Alarma y cámaras', ruta: '/domotica/seguridad-inteligente', texto: 'El aviso en tu móvil y la grabación en tu casa.' },
    { nombre: 'Cerradura', ruta: '/domotica/cerradura-inteligente', texto: 'Abres la puerta desde el móvil.' },
    { nombre: 'Luces y voz', ruta: '/domotica/confort', texto: 'Escenas para cada momento y control por voz.' },
    { nombre: 'Placas solares', ruta: '/domotica/optimizacion-solar', texto: 'Ves lo que producen y aprovechas lo que sobra.' },
    { nombre: 'Consumo', ruta: '/domotica/energia-inteligente', texto: 'Sabes qué gasta la casa y cuándo.' },
    { nombre: 'Fugas de agua', ruta: '/domotica/control-fugas', texto: 'Te avisa si hay agua donde no debe.' }
  ];

  /** Los cuatro con caso real nuestro. El resto, en /empresas. */
  readonly enEmpresas = [
    { nombre: 'Lavanderías', ruta: '/empresas/lavanderias', texto: 'Abre, cierra y te avisa sin que estés allí.' },
    { nombre: 'Trasteros', ruta: '/empresas/trasteros', texto: 'Cada inquilino entra con su código.' },
    { nombre: 'Comunidades y garajes', ruta: '/empresas/comunidades', texto: 'Cámaras a nombre de la comunidad.' },
    { nombre: 'Naves y talleres', ruta: '/empresas/oficinas', texto: 'Accesos, cámaras y alarma en un solo sitio.' }
  ];

  constructor(private seoService: SeoService, private proyectosService: ProyectosService) { }

  ngOnInit(): void {
    this.knx = this.proyectosService.getProyectoBySlug('chalet-con-knx');
    this.casosDestacados = ['lavanderia-autoservicio', 'calefaccion-por-habitaciones', 'alarma-en-el-movil']
      .map(s => this.proyectosService.getProyectoBySlug(s)!);
  }

}
