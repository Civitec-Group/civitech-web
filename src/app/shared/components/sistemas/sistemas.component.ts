import { Component, Input } from '@angular/core';

/** Los cuatro sistemas que instalamos (Xim, 24-dic-2026). En la página de Civitec Home se pintan solo los otros tres. */
@Component({
    selector: 'app-sistemas',
    templateUrl: './sistemas.component.html',
    styleUrls: ['./sistemas.component.scss']
})
export class SistemasComponent {
    @Input() conHome = true;
    @Input() titulo = 'Instalamos el sistema que le va a tu casa';
    @Input() intro = 'Tenemos el nuestro, Civitec Home, y trabajamos también con KNX, Delta Dore y Yubii Home. Vemos tu casa y te decimos cuál encaja.';

    /** `sello` solo con prueba: certificado KNX del 4-dic-2026 y acuerdo Delta Dore 2026. De Nice no hay acuerdo: va vacío. */
    readonly otros = [
        { nombre: 'KNX', sello: 'KNX Partner nº 153113', ruta: '/knx-zaragoza', para: 'Obra nueva, chalets y edificios', texto: 'El estándar por cable. Hacemos la instalación completa o solo la programación.', enlace: 'Instalación KNX' },
        { nombre: 'Delta Dore', sello: 'Instalador Partner', ruta: '/domotica/delta-dore-tydom', para: 'Un sistema de marca, sin cable de bus', texto: 'Persianas, luces, calefacción y alarma por radio, desde la app Tydom.', enlace: 'Instalación Delta Dore' },
        { nombre: 'Yubii Home', sello: '', ruta: '/domotica/yubii-home', para: 'La central de Nice', texto: 'Persianas y clima en una sola central. Ya la tenemos funcionando en una vivienda.', enlace: 'Instalación Yubii Home' }
    ];
}
