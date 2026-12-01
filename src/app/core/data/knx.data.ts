/**
 * Páginas de KNX (1-dic-2026): /knx-zaragoza/ y /knx-zaragoza/knx-o-home-assistant/.
 *
 * ── EL INTERRUPTOR DE «KNX PARTNER» ─────────────────────────────────────────────────────────────
 * KNX_PARTNER sigue en false hasta que Xim apruebe los DOS exámenes del curso oficial, el teórico
 * y el práctico: así se es KNX Partner según el temario de KNX Association, p. 21
 * (references/knx/curso-knx-partner/01-argumentos-del-sistema.md). El práctico es el viernes 4-dic-2026.
 * Con false no sale NADA de Partner: ni el sello, ni la línea de formación, ni la pregunta frecuente,
 * ni el schema. Para activarlo basta con poner true (y, si se quiere, KNX_PARTNER_URL con la ficha
 * del buscador de knx.org cuando aparezca).
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 *
 * FUENTES (REGLA #0: nada sin fuente; las páginas son del temario oficial del curso básico KNX):
 * - Normas EN 50090 e ISO/IEC 14543-3: p. 6 · más de 500 fabricantes miembros: p. 5 y 12
 * - Cada aparato lleva su microcontrolador, sin unidad central: p. 7 · medios TP, RF e IP: p. 8
 * - TP, el preferido para obra nueva, grandes reformas y máxima fiabilidad: p. 8
 * - S-Mode con ETS, una herramienta para todos los fabricantes: p. 10 y 13-14 · interoperabilidad: p. 11
 * - Compatibilidad hacia atrás de más de 30 años: p. 15 · asistentes de voz como ejemplo de uso: p. 17-19
 * - Home Assistant: «Open source home automation that puts local control and privacy first»
 *   (home-assistant.io) · integración KNX oficial, «Local Push», que «requires a local KNX/IP interface
 *   or router» y permite «control KNX devices, act on telegrams and forward state changes from other
 *   integrations entities to your KNX bus» (home-assistant.io/integrations/knx, leída el 1-dic-2026).
 * - Cómo trabajamos (BOM, huecos, mapa con el electricista, ETS, puesta en marcha, entrega):
 *   .claude/skills/knx/SKILL.md · Cuándo KNX y cuándo otra cosa: references/catalog/ecosistemas-seleccion.md
 * - Zona de servicio: misma frase que el FAQPage general de src/index.html.
 */

export const KNX_PARTNER = false;
/** Ficha en el buscador de partners de knx.org. Vacía = no se enlaza. Solo se usa con KNX_PARTNER = true. */
export const KNX_PARTNER_URL = '';

export interface KnxFaq { pregunta: string; respuesta: string; }

export const KNX_WHATSAPP = 'https://wa.me/34624074920?text=' +
    encodeURIComponent('Hola, os escribo desde la web: me interesa un proyecto KNX.');

const FAQS_BASE: KnxFaq[] = [
    {
        pregunta: '¿Qué hace un integrador KNX?',
        respuesta: 'Proyecta la lógica de la instalación, programa cada aparato con ETS (la herramienta oficial de KNX), la pone en marcha y la deja documentada. El cableado lo hace el electricista: nosotros nos coordinamos con él desde el principio.'
    },
    {
        pregunta: '¿Necesito obra para tener KNX?',
        respuesta: 'La forma más habitual y fiable de KNX es por cable: un bus que va junto a la línea eléctrica. Por eso encaja sobre todo en obra nueva y reformas integrales. Existe también KNX por radio y por IP. Si tu casa ya está terminada y no quieres obra, normalmente te conviene más Civitec Home, con módulos en las cajas que ya tienes.'
    },
    {
        pregunta: '¿Puedo mezclar aparatos de distintas marcas?',
        respuesta: 'Sí. KNX es un estándar: los aparatos con la marca KNX de fabricantes distintos funcionan juntos y se programan con la misma herramienta, ETS. No quedas atado a un fabricante.'
    },
    {
        pregunta: '¿Se puede manejar KNX desde el móvil y con la voz?',
        respuesta: 'Sí. Con la visualización del fabricante o con Home Assistant, que tiene una integración oficial de KNX y funciona en local. Con Home Assistant, KNX queda en la misma app que las cámaras, la cerradura o el clima de otras marcas, y se puede manejar con la voz.'
    },
    {
        pregunta: '¿Qué pasa si se cae internet?',
        respuesta: 'La instalación KNX sigue funcionando: cada aparato lleva su propio microcontrolador y no depende de un servidor ni de una nube. Internet solo hace falta para manejarla desde fuera de casa.'
    },
    {
        pregunta: '¿Cuánto cuesta integrar una instalación KNX?',
        respuesta: 'Depende de cuántos aparatos y funciones lleve. La integración (proyecto, programación, puesta en marcha y documentación) se presupuesta aparte del material, que suministra el distribuidor. Pásanos el proyecto o la lista de material y te decimos qué falta y cuánto es.'
    },
    {
        pregunta: '¿Trabajáis fuera de Zaragoza?',
        respuesta: 'Nuestra sede está en Zaragoza y operamos presencialmente en todo Aragón. Para proyectos grandes, consultad disponibilidad nacional.'
    }
];

const FAQ_PARTNER: KnxFaq = {
    pregunta: '¿Sois KNX Partner?',
    respuesta: 'Sí. Hemos aprobado el curso oficial KNX Partner, con examen teórico y práctico, en un centro de formación certificado por KNX Association.'
};

export const KNX_FAQS: KnxFaq[] = KNX_PARTNER ? [FAQ_PARTNER, ...FAQS_BASE] : FAQS_BASE;

/** Título, descripción y canonical de las dos páginas. Los usan los componentes y el mapa de SeoService. */
export const KNX_SEO = {
    title: 'Instalador e integrador KNX en Zaragoza | Civitec Domótica',
    description: 'Integrador KNX en Zaragoza: proyecto y programación con ETS, puesta en marcha con tu electricista y KNX con Home Assistant para app, voz y vigilancia remota.',
    keywords: 'knx zaragoza, instalador knx zaragoza, integrador knx zaragoza, programacion knx, knx home assistant, domotica knx aragon',
    url: 'https://civitech.es/knx-zaragoza'
};

export const KNX_HA_SEO = {
    title: 'KNX o Home Assistant: cuál elegir para tu casa | Civitec Domótica',
    description: 'KNX y Home Assistant no compiten: uno es el estándar de la instalación y el otro la plataforma que lo une todo. Cuándo conviene cada uno y cuándo los dos.',
    keywords: 'knx o home assistant, knx vs home assistant, knx home assistant, domotica knx, que es knx, home assistant zaragoza',
    url: 'https://civitech.es/knx-zaragoza/knx-o-home-assistant'
};
