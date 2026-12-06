/**
 * Página de KNX (1-dic-2026): /knx-zaragoza/. El artículo «KNX o Home Assistant» se quitó el 3-dic-2026
 * (Xim: «quita el artículo de home assistant»); su URL redirige con 301 aquí (functions/_middleware.js).
 *
 * ── EL INTERRUPTOR DE «KNX PARTNER»: TRES ESTADOS ───────────────────────────────────────────────
 * Se es KNX Partner al aprobar los DOS exámenes del curso oficial, teórico y práctico (temario de KNX
 * Association, p. 21, references/knx/curso-knx-partner/01-argumentos-del-sistema.md).
 *   false          → no sale nada de Partner.
 *   'formacion'    → lo que es verdad mientras dura el curso: «en certificación oficial KNX Partner» (curso
 *                    oficial en el centro de formación de Gira, Madrid, 1-4 dic-2026; memoria
 *                    curso-knx-partner-gira-1-4-dic-2026-11-26). Sin logo y sin hasCredential en el schema.
 *   'certificado'  → ACTIVO desde el 3-dic-2026 (Xim: «ya he aprobado todo»). SOLO cuando se ha aprobado teórico y práctico: sello «KNX Partner certificado»,
 *                    pregunta frecuente y hasCredential en el schema. Si se tiene, KNX_PARTNER_URL con la
 *                    ficha del buscador de knx.org.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 *
 * FUENTES (REGLA #0: nada sin fuente; las páginas son del temario oficial del curso básico KNX):
 * - Normas EN 50090 e ISO/IEC 14543-3: p. 6 · más de 500 fabricantes miembros: p. 5 y 12
 * - Cada aparato lleva su microcontrolador, sin unidad central: p. 7 · medios TP, RF e IP: p. 8
 * - TP, el preferido para obra nueva, grandes reformas y máxima fiabilidad: p. 8
 * - S-Mode con ETS, una herramienta para todos los fabricantes: p. 10 y 13-14 · interoperabilidad: p. 11
 * - Compatibilidad hacia atrás de más de 30 años: p. 15 · asistentes de voz como ejemplo de uso: p. 17-19
 * - SIN Home Assistant en la landing (Xim, 2-dic-2026: «no menciones home assistant ahí, básate en los
 *   demás»). App, voz y remoto, con Gira: references/knx/gira/README.md → app y voz se configuran en el GPA
 *   (X1 p. 12/20, 25); Alexa/Google con X1 2.4 + S1 + portal (p. 58-59); Siri con los Atajos de iOS de la
 *   app Smart Home (novedades p. 36-37); acceso remoto con el S1 y mantenimiento remoto del ETS (S1 p. 9-11).
 *   Juntar cámaras, cerradura o clima de otras marcas en la misma app: lo que hace Civitec Home.
 * - Solución completa, también el electricista (Xim, 2-dic-2026: «no digas tu electricista cablea, eso lo
 *   buscamos nosotros, le damos solución completa»). La división de instalación eléctrica: context/work.md.
 * - Cómo trabajamos (BOM, huecos, mapa con el electricista, ETS, puesta en marcha, entrega):
 *   .claude/skills/knx/SKILL.md · Cuándo KNX y cuándo otra cosa: references/catalog/ecosistemas-seleccion.md
 * - Zona de servicio: misma frase que el FAQPage general de src/index.html.
 * - Proyecto en marcha (sin nombre del cliente, sin fotos): chalet de 4 plantas con visualización Gira X1
 *   (.claude/skills/knx/SKILL.md y references/catalog/ecosistemas-seleccion.md §KNX); Gira y JUNG en la
 *   misma línea (curso-knx-partner/01-argumentos-del-sistema.md, «Para Sauce 81»); DALI con la DCA, persianas,
 *   calefacción y órdenes generales (skill /knx §5b, puesta-en-marcha-obra.md, commit 035cbb7 del 1-dic-2026).
 * - ETS6 Professional: memoria curso-knx-partner-gira-1-4-dic-2026-11-26 («Tiene ETS6 Professional»).
 * - «Qué es un KNX Partner»: temario p. 21. «Seguir una instalación de otro»: el ETS documenta la instalación
 *   completa y es compatible hacia atrás (p. 14).
 * - Partner nº 153113, KNX Basic course, 04/12/2026: certificado de KNX Association
 *   (01_Empresa/Otros/2026-12-04_Certificado_KNX_Partner_153113_Joaquim_Bravo.pdf).
 * - Logo KNX Partner: el oficial de MyKNX, sin modificar (contrato KNX Partnership v02.00.00, cláusula 1:
 *   «tal y como se entrega… no puede ser modificado»; 01_Empresa/Otros/2026-12-04_Contrato_KNX_Partnership_uso_del_logo.pdf).
 * - «El proyecto ETS es tuyo»: mismo contrato, cláusula 1, Código de Conducta: en la entrega se transfiere al
 *   propietario una copia del proyecto ETS exportado.
 * - Competencia mirada el 2-dic-2026: projects/civitech-seo/knx/COMPETENCIA.md.
 */

export type EstadoKnxPartner = false | 'formacion' | 'certificado';
export const KNX_PARTNER: EstadoKnxPartner = 'certificado';
/** Ficha en el buscador de partners de knx.org. Vacía = no se enlaza. Solo se usa con 'certificado'. */
export const KNX_PARTNER_URL = '';
/** Número de Partner del certificado de KNX Association (4-dic-2026). */
export const KNX_PARTNER_NUM = '153113';

/** Textos de cada estado. false no tiene textos: no sale nada. */
export const KNX_PARTNER_TEXTOS = {
    formacion: {
        sello: 'En certificación oficial KNX Partner · curso de Gira, diciembre de 2026',
        linea: 'Estamos haciendo el curso oficial KNX Partner en el centro de formación de Gira (Madrid, diciembre de 2026), con examen teórico y práctico.'
    },
    certificado: {
        sello: 'KNX Partner certificado',
        linea: 'Integración a cargo de un KNX Partner certificado por KNX Association: Partner nº 153113.'
    }
};

/**
 * Galería «Así se ve KNX en casa»: fotos de ambiente de Gira, NO de instalaciones nuestras (lo dice la sección).
 * Fuente: Gira Media Database (media.gira.com), categoría KNX, tipo «Milieu picture». Condiciones de uso leídas el
 * 6-dic-2026 en https://media.gira.com/en//nutzungsbedingungen.html: fotos de producto para uso editorial y publicitario,
 * y cláusula (6) «the reference to Gira must be maintained» → cada foto lleva el crédito exacto de su ficha
 * («Indication of the creator and the source of the image»). No se usan fotos de proyectos de referencia ni las
 * marcadas como imagen con licencia (Lizenzbild). El pie solo dice lo que pone la ficha (título y nombre del fichero
 * original). Fuera, aunque estén en la base: las «Lizenzbild» (19794, 19799) y las de Shutterstock (20281,
 * el portátil con el GPA): una licencia de stock no la cede Gira. Detalle: research/2026-12-06_material-publico-gira-knx-web.md.
 */
export interface KnxFoto {
    /** Número de imagen en la Gira Media Database. */
    id: string;
    src: string;
    alt: string;
    pie: string;
    credito: string;
    /** Ocupa dos columnas en escritorio. */
    ancha?: boolean;
    /** object-position del recorte, para que la pantalla no quede fuera. */
    pos?: string;
}

const GIRA = 'Fuente: Gira Media Database';

export const KNX_GALERIA: KnxFoto[] = [
    { id: '19718', src: 'assets/images/knx/galeria/gira-19718.jpg', ancha: true,
      alt: 'Cuadro eléctrico con aparatos KNX de Gira en carril DIN: servidor X1, S1 y pasarela DALI',
      pie: 'En el cuadro: Gira X1, Gira S1 y una pasarela DALI', credito: GIRA },
    { id: '19807', src: 'assets/images/knx/galeria/gira-19807.jpg', pos: 'left center',
      alt: 'Pantalla Gira G1 negra en la pared de un salón, con el menú en español',
      pie: 'En la pared: la pantalla, con el menú en español', credito: GIRA },
    { id: '19841', src: 'assets/images/knx/galeria/gira-19841.jpg',
      alt: 'Un hombre en la cocina maneja la luz desde la pantalla Gira G1',
      pie: 'La luz de la cocina, desde la pantalla', credito: GIRA },
    { id: '19714', src: 'assets/images/knx/galeria/gira-19714.jpg', ancha: true,
      alt: 'Pasillo de un edificio de oficinas con la iluminación encendida',
      pie: 'También en edificios: la iluminación de unas oficinas', credito: GIRA },
    { id: '19792', src: 'assets/images/knx/galeria/gira-19792.jpg',
      alt: 'Una mujer en el sofá con una tablet, junto a la pantalla Gira G1',
      pie: 'Vivienda con asistencia: pantalla y tablet', credito: GIRA },
    { id: '19813', src: 'assets/images/knx/galeria/gira-19813.jpg', ancha: true, pos: 'right center',
      alt: 'Pantalla Gira G1 en la pared, junto a un sillón',
      pie: 'Junto a la zona de estar', credito: 'Foto: schmitz Visuelle Kommunikation · ' + GIRA }
];

export interface KnxFaq { pregunta: string; respuesta: string; }

export const KNX_WHATSAPP = 'https://wa.me/34624074920?text=' +
    encodeURIComponent('Hola, os escribo desde la web: me interesa un proyecto KNX.');

const FAQS_BASE: KnxFaq[] = [
    {
        pregunta: '¿Qué hace un integrador KNX?',
        respuesta: 'Proyecta la lógica de la instalación, programa cada aparato con ETS (la herramienta oficial de KNX), la pone en marcha y la deja documentada. Nosotros te damos además la instalación completa, también la parte eléctrica: un solo interlocutor de principio a fin.'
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
        respuesta: 'Sí. Con la visualización del fabricante: en nuestros proyectos, Gira X1, con su app en el móvil, voz con Alexa o Google y Siri desde el iPhone. Y si quieres las cámaras, la cerradura o el clima de otras marcas en la misma app, también lo integramos.'
    },
    {
        pregunta: '¿Qué pasa si se cae internet?',
        respuesta: 'La instalación KNX sigue funcionando: cada aparato lleva su propio microcontrolador y no depende de un servidor ni de una nube. Internet solo hace falta para manejarla desde fuera de casa.'
    },
    {
        pregunta: '¿Podéis seguir una instalación KNX que empezó otra empresa?',
        respuesta: 'Sí, si tenemos el proyecto ETS de la instalación: ahí está documentado todo lo que hay en el bus, y ETS abre proyectos de versiones anteriores. Sin ese fichero, primero hay que ver qué hay instalado y cómo está programado.'
    },
    {
        pregunta: '¿El proyecto ETS de mi casa es mío?',
        respuesta: 'Sí. Al entregar la instalación te damos una copia del proyecto ETS exportado, como pide el código de conducta de KNX a sus Partners. Con ese fichero, cualquier integrador KNX puede ampliar o mantener tu instalación: no quedas atado a nosotros.'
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

const FAQ_QUE_ES_PARTNER: KnxFaq = {
    pregunta: '¿Qué es un KNX Partner?',
    respuesta: 'Es el profesional que ha hecho el curso oficial KNX en un centro de formación certificado y ha aprobado los dos exámenes, el teórico y el práctico. Recibe un certificado oficial y aparece en el buscador de instaladores de knx.org.'
};

const FAQ_PARTNER: { [k: string]: KnxFaq } = {
    formacion: {
        pregunta: '¿Sois KNX Partner?',
        respuesta: 'Estamos en ello: en diciembre de 2026 hacemos el curso oficial KNX Partner en el centro de formación de Gira, con examen teórico y práctico. Cuando aprobemos, lo pondremos aquí.'
    },
    certificado: {
        pregunta: '¿Sois KNX Partner?',
        respuesta: 'Sí, somos KNX Partner nº 153113. Hemos aprobado el curso oficial KNX Partner, con examen teórico y práctico, en un centro de formación certificado por KNX Association (diciembre de 2026).'
    }
};

/** Con Partner en marcha o aprobado, las dos preguntas de Partner van primero; sin él, «qué es» va al final. */
export const KNX_FAQS: KnxFaq[] = KNX_PARTNER
    ? [FAQ_PARTNER[KNX_PARTNER], FAQ_QUE_ES_PARTNER, ...FAQS_BASE]
    : [...FAQS_BASE, FAQ_QUE_ES_PARTNER];

/** Título, descripción y canonical de las dos páginas. Los usan los componentes y el mapa de SeoService. */
export const KNX_SEO = {
    title: 'Instalador e integrador KNX en Zaragoza | Civitec Domótica',
    description: 'Instalación KNX completa en Zaragoza: proyecto, instalación eléctrica, programación con ETS y puesta en marcha. App en el móvil, voz y acceso remoto.',
    keywords: 'knx zaragoza, instalador knx zaragoza, integrador knx zaragoza, programacion knx, instalacion knx, domotica knx aragon',
    url: 'https://civitech.es/knx-zaragoza'
};
