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

    packs = [
        {
            icon: 'fa-shield-halved',
            nombre: 'Pack Seguridad Pro',
            tag: 'Protección total',
            descripcion: 'Para negocios que necesitan vigilancia y control de acceso, con la grabación en su propio local.',
            incluye: [
                'Cámaras con IA (detección de personas)',
                'Control de acceso digital (tarjeta / PIN / app)',
                'Alarma perimetral integrada',
                'Grabación en tu local, sin depender de la nube',
                'Alertas al móvil en tiempo real'
            ],
            precio: 'Presupuesto gratis',
            popular: false
        },
        {
            icon: 'fa-solar-panel',
            nombre: 'Pack Ahorro Energético Pro',
            tag: 'El más solicitado',
            descripcion: 'Para negocios con facturas altas: el local no gasta cuando no hay nadie.',
            incluye: [
                'Climatización inteligente por zonas y horarios',
                'Presencia: el local no consume en vacío',
                'Gestión de excedentes solares (si hay placas)',
                'Apagado total automático al cierre',
                'Informes de consumo en tiempo real'
            ],
            precio: 'Presupuesto gratis',
            popular: true
        },
        {
            icon: 'fa-building',
            nombre: 'Pack Negocio Inteligente',
            tag: 'Solución completa',
            descripcion: 'Seguridad + Ahorro + Confort + Conectividad. Gestiona tu negocio desde cualquier lugar.',
            incluye: [
                'Todo del Pack Seguridad Pro',
                'Todo del Pack Ahorro Energético Pro',
                'WiFi mesh profesional sin puntos muertos',
                'Escenas de luz por horario/día',
                'Control remoto total desde el móvil'
            ],
            precio: 'Presupuesto gratis',
            popular: false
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

        this.seo.updateSeo({
            title: 'Domótica para Empresas en Zaragoza | Sin Obras | Civitec Domótica',
            description: 'Domótica profesional para negocios en Zaragoza: lavanderías, hostelería, oficinas, apartamentos turísticos, gimnasios, clínicas y comercios. Control total desde el móvil. Presupuesto gratis en 24h.',
            keywords: 'domótica empresas zaragoza, automatización negocios zaragoza, control acceso empresas, cámaras con grabación local, ahorro energético negocios, domótica hostelería, domótica lavanderías, domótica oficinas, domótica zaragoza b2b, civitech empresas',
            url: 'https://civitech.es/empresas'
        });
    }
}
