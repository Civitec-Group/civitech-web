/**
 * Página de precios (/precios-domotica/), 24-dic-2026.
 *
 * FUENTE de cada cifra: presupuestos de Odoo de octubre a diciembre de 2026, leídos el 24-dic-2026.
 *   7 radiadores → S00046 (190 con IVA incluido, dicho por Xim el 9-dic) · 4 persianas → S00048 (320 + IVA) · lavandería → S00043 (2.000 + IVA)
 *   piso → S00038 (3.245 + IVA) · S00031 NO se usa: lo sustituyó S00037
 *   Partidas: persiana 80 (S00048) y 90 (S00038: 540/6) · termostato 250 (S00042, S00047) · cerradura 380 (S00038)
 *   y 580 (S00042) · sensor 50 (S00038) · 3 cámaras 600 + grabador 400 (S00043) · equipo central 310 (S00038, S00047)
 *   y 450 (S00043).
 * Todo con el 21 % de IVA y redondeado al euro. «Aceptado» = el cliente dijo que sí (Ganado en Odoo); no dice que esté
 * terminado. Sin nombres, calles ni barrios. No añadir una cifra sin su presupuesto detrás, ni publicar la tarifa interna.
 */
export interface PresupuestoReal { titulo: string; precio: string; estado: 'Aceptado' | 'Presupuestado'; incluye: string; nota?: string; }

export const PRECIOS_FECHA = 'otoño de 2026';

export const PRESUPUESTOS: PresupuestoReal[] = [
    {
        titulo: 'La calefacción de un piso, en el móvil', precio: '190', estado: 'Aceptado',
        incluye: 'Siete radiadores con su temperatura y sus horarios, desde casa o desde fuera.',
        nota: 'Las siete válvulas ya las tenía. El precio es la pasarela y la puesta en marcha.'
    },
    {
        titulo: 'Cuatro persianas en el móvil', precio: '387', estado: 'Presupuestado',
        incluye: 'Subir, bajar y dejarlas a media altura, una a una o todas a la vez, y con horarios.',
        nota: 'Las persianas ya tenían motor.'
    },
    {
        titulo: 'Un local que se maneja a distancia', precio: '2.420', estado: 'Aceptado',
        incluye: 'La persiana, tres cámaras 4K con grabador en el local, el armario técnico y el equipo que lo une todo.'
    },
    {
        titulo: 'Un piso entero', precio: '3.926', estado: 'Aceptado',
        incluye: 'Seis persianas, luces que se encienden al pasar, alarma con sirena, cerradura en el móvil, y el portero, la voz y la música en la misma app.',
        nota: 'Aprovechamos aparatos que ya tenía.'
    }
];

export const PARTIDAS: { que: string; precio: string; detalle: string }[] = [
    { que: 'Una persiana en el móvil', precio: '97 a 109 €', detalle: 'Si ya tiene motor. Módulo, montaje y ajuste.' },
    { que: 'Un termostato inteligente', precio: '303 €', detalle: 'Montado y conectado a tu calefacción.' },
    { que: 'Una cerradura en el móvil', precio: '460 a 702 €', detalle: 'Sobre la que ya tienes. Cambia según el modelo.' },
    { que: 'Un sensor de puerta o ventana', precio: '61 €', detalle: 'Para la alarma o para saber qué te dejas abierto.' },
    { que: 'Tres cámaras 4K con grabador', precio: '1.210 €', detalle: 'Los equipos y el disco. La instalación va aparte.' },
    { que: 'El equipo central de Civitec Home', precio: '375 a 545 €', detalle: 'El que junta todo en una app. Solo hace falta uno.' }
];

export const PRECIOS_FAQS = [
    { pregunta: '¿Estos precios son los que voy a pagar yo?', respuesta: 'Son una referencia. Cada casa cambia: los aparatos que ya tienes, el cableado y cuántas cosas quieres mover. El tuyo te lo damos por escrito y por partidas después de ver fotos o de hacerte una visita.' },
    { pregunta: '¿El presupuesto se paga?', respuesta: 'No. Es gratuito y sin compromiso.' },
    { pregunta: '¿Puedo empezar por una sola cosa?', respuesta: 'Sí. Puedes empezar por la calefacción o por las persianas y añadir el resto más adelante.' },
    { pregunta: '¿Hay que pagar algo cada mes?', respuesta: 'El equipo es tuyo y no hay permanencia. El mantenimiento es opcional y va aparte.' },
    { pregunta: '¿Y una casa entera con KNX?', respuesta: 'KNX se presupuesta con los planos, porque depende de la obra y del material. Mándanoslos y te decimos cuánto sería.' }
];

export const PRECIOS_WHATSAPP = 'https://wa.me/34624074920?text=' +
    encodeURIComponent('Hola, os escribo desde la web: quiero saber cuánto costaría en mi casa.');
