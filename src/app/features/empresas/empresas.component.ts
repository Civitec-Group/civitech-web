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

    segmentos: EmpresaSegmento[] = [];

    /** Entradas por necesidad: llevan a la página que responde a esa búsqueda. */
    packs = [
        {
            icon: 'fa-video',
            nombre: 'Cámaras de seguridad y sensores',
            descripcion: 'Un sistema propio que graba en tu local y te avisa a ti, sin contrato de permanencia.',
            incluye: [
                'Cámaras con grabador dentro del negocio',
                'Sensores de puerta, movimiento, agua y temperatura',
                'Aviso al móvil, con foto si hay cámara en la zona',
                'No está conectada a una central receptora'
            ],
            ruta: '/empresas/alarmas-camaras',
            enlace: 'Ver cámaras y sensores'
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
        },
        {
            icon: 'fa-building',
            nombre: 'Comunidades y garajes',
            descripcion: 'Cámaras en el garaje y en las zonas comunes, con el sistema a nombre de la comunidad.',
            incluye: [
                'Cámaras en accesos, rampas y calles del garaje',
                'Grabador dentro del edificio',
                'Lo ve quien la comunidad designe',
                'Presupuesto cerrado para llevar a la junta'
            ],
            ruta: '/empresas/comunidades',
            enlace: 'Ver comunidades y garajes'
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
        this.segmentos = this.segmentosService.getAll();

        this.seo.aplicarRuta('/empresas');
    }
}
