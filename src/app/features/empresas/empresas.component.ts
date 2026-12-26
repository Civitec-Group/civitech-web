import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { EmpresaSegmentosService, EmpresaSegmento } from '../../core/services/empresa-segmentos.service';
import { AnalyticsService } from '../../core/services/analytics.service';

@Component({
    selector: 'app-empresas',
    templateUrl: './empresas.component.html',
    styleUrls: ['./empresas.component.scss']
})
export class EmpresasComponent implements OnInit {

    /** Negocios donde ya hemos instalado: van primero y en este orden. */
    private readonly CON_CASO = ['lavanderias', 'trasteros', 'comunidades', 'oficinas'];
    /** No son tipos de negocio: salen abajo, en «Por lo que necesitas». */
    private readonly NECESIDADES = ['alarmas-camaras', 'control-acceso'];

    conCaso: EmpresaSegmento[] = [];
    otros: EmpresaSegmento[] = [];

    /** Entradas por necesidad: llevan a la página que responde a esa búsqueda. */
    packs = [
        {
            icon: 'fa-video',
            nombre: 'Cámaras',
            descripcion: 'Ves tu local desde el móvil y repasas lo grabado cuando te haga falta.',
            incluye: [
                'Grabador dentro del negocio',
                'Te decimos dónde ponerlas y qué se verá en cada una',
                'Puedes añadir sensores de agua y de temperatura',
                'Las claves y el equipo son tuyos'
            ],
            ruta: '/empresas/alarmas-camaras',
            enlace: 'Ver cámaras y sensores'
        },
        {
            icon: 'fa-bell',
            nombre: 'Alarma',
            descripcion: 'Si alguien entra con el local cerrado, suena la sirena y te llega el aviso al móvil.',
            incluye: [
                'Sensores de puerta y de movimiento',
                'Aviso con foto si hay cámara en la zona',
                'Sin permanencia',
                'Te avisa a ti: no está conectada a una central'
            ],
            ruta: '/empresas/comercio',
            enlace: 'Ver alarma para locales'
        },
        {
            icon: 'fa-key',
            nombre: 'Control de acceso',
            descripcion: 'Cada persona entra con su código o su tarjeta, y tú das y quitas accesos desde el móvil.',
            incluye: [
                'Teclado con código o lector de tarjeta',
                'Altas y bajas sin ir al local',
                'Registro de quién entra y a qué hora',
                'Sin huella ni reconocimiento facial'
            ],
            ruta: '/empresas/control-acceso',
            enlace: 'Ver control de acceso'
        }
    ];

    constructor(
        private seo: SeoService,
        private segmentosService: EmpresaSegmentosService,
        private analytics: AnalyticsService
    ) { }

    trackPhoneClick(): void {
        this.analytics.trackPhoneCall();
    }

    trackPresupuestoClick(packName?: string): void {
        this.analytics.trackButtonClick('pedir_presupuesto', packName || 'empresas');
    }

    ngOnInit(): void {
        const negocios = this.segmentosService.getAll().filter(s => !this.NECESIDADES.includes(s.slug));
        this.conCaso = this.CON_CASO.map(slug => negocios.find(s => s.slug === slug)).filter((s): s is EmpresaSegmento => !!s);
        this.otros = negocios.filter(s => !this.CON_CASO.includes(s.slug));

        this.seo.aplicarRuta('/empresas');
    }
}
