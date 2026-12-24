/**
 * Página de precios (/precios-domotica/). Horquillas aprobadas por Xim el 24-dic-2026.
 * Regla suya: ni precio por pieza ni cifras exactas de un cliente; solo horquillas por proyecto, con IVA.
 * Parten de presupuestos de Odoo de otoño de 2026: S00046 y S00048 (calefacción, persianas), S00043 (local), S00038 (piso).
 * KNX y casas grandes van sin cifra. Cambiar una horquilla necesita su OK.
 */
export interface Horquilla { titulo: string; precio: string; incluye: string; sube: string; }

export const HORQUILLAS: Horquilla[] = [
    {
        titulo: 'La calefacción o las persianas, en el móvil', precio: 'Desde 200 €',
        incluye: 'Una sola cosa de la casa, con horarios y desde fuera. Aprovechando las válvulas o los motores que ya tienes.',
        sube: 'Sube si hay que poner válvulas o motores, o si son muchas persianas.'
    },
    {
        titulo: 'Un local o una tienda', precio: '2.000 a 3.000 €',
        incluye: 'La persiana, cámaras con grabador en el local y todo junto en una app.',
        sube: 'Sube con más cámaras, con sensores de alarma o si el cable tiene mucho recorrido.'
    },
    {
        titulo: 'Un piso entero', precio: '3.000 a 5.000 €',
        incluye: 'Persianas, luces, alarma y cerradura en la misma app.',
        sube: 'Sube con más puntos de luz, si faltan motores o si hay que llevar cable nuevo.'
    },
    {
        titulo: 'Una casa grande o una obra con KNX', precio: 'A medida',
        incluye: 'Luces, persianas, clima y pantallas, pensados con la obra.',
        sube: 'Lo presupuestamos con los planos.'
    }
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
