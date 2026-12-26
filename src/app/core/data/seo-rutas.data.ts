import { KNX_SEO } from './knx.data';

/**
 * Título, descripción y canonical de las rutas FIJAS. Fuente única: la usa SeoService y nadie más
 * escribe estos textos. Las rutas con datos (/domotica/:slug, /empresas/:slug, /proyectos/:slug)
 * sacan su título de su propio fichero de datos, en su componente.
 *
 * Reparto de búsquedas (23-dic-2026): «domótica Zaragoza» y «instalador de domótica en Zaragoza»
 * son SOLO de la portada. Ninguna otra ruta las lleva en el título. En Search Console, 38 URL
 * distintas competían por «domotica zaragoza», entre ellas las tres páginas legales, que salían
 * con el título y el canonical de la portada.
 */
export interface SeoConfig {
    title: string;
    description: string;
    keywords?: string;
    image?: string;
    url?: string;
    /** Por defecto «index, follow». */
    robots?: string;
}

const BASE = 'https://civitech.es';

export const SEO_RUTAS: { [ruta: string]: SeoConfig } = {
    '/': {
        title: 'Domótica en Zaragoza para casas y negocios | Civitec Domótica',
        description: 'Instaladores de domótica en Zaragoza: luces, persianas, calefacción y alarma desde el móvil. Civitec Home, KNX, Delta Dore y Yubii Home. Pide presupuesto.',
        keywords: 'domótica zaragoza, instalador domótica zaragoza, empresa domótica zaragoza, casa inteligente zaragoza',
        url: BASE,
        image: `${BASE}/assets/images/home.webp`
    },
    '/domotica-informacion': {
        title: 'Qué se puede automatizar en una casa | Civitec Domótica',
        description: 'Lo que hacemos en una vivienda, tema a tema: calefacción, persianas, luces, alarma, cámaras, placas solares, consumo y avisos de fuga. Cada tema con su página y su caso real.',
        keywords: 'qué se puede automatizar en casa, soluciones de domótica, casa inteligente, automatizar vivienda',
        url: `${BASE}/domotica-informacion`,
        image: `${BASE}/assets/images/smart_home_control.webp`
    },
    '/civitec-home': {
        title: 'Civitec Home: toda tu casa en una sola app | Civitec Domótica',
        description: 'Luces, persianas, calefacción, alarma, cámaras y placas solares en la misma app, aunque sean de marcas distintas. Instalado, probado y con tu manual.',
        keywords: 'civitec home, app para controlar la casa, sistema de domótica para casa, casa inteligente, domótica sin obra, control de casa desde el móvil',
        url: `${BASE}/civitec-home`,
        image: `${BASE}/assets/casos/civitec-home-compartir.jpg`
    },
    '/precios-domotica': {
        title: 'Cuánto cuesta domotizar una casa: precios | Civitec Domótica',
        description: 'Precios de domótica con IVA: desde 200 € por la calefacción o las persianas en el móvil, y de 3.000 a 5.000 € un piso entero. Qué incluye y qué lo hace subir.',
        keywords: 'cuánto cuesta domotizar una casa, precio domótica, presupuesto domótica vivienda, precio persianas domótica, coste casa inteligente',
        url: `${BASE}/precios-domotica`,
        image: `${BASE}/assets/casos/civitec-home-compartir.jpg`
    },
    '/arquitectos-interioristas': {
        title: 'Domótica para arquitectos e interioristas | Civitec Domótica',
        description: 'Partner de domótica para estudios de arquitectura e interiorismo: qué prever en el proyecto, KNX u otro sistema, programación y entrega probada. Zaragoza.',
        keywords: 'partner domótico para arquitectos, domótica para arquitectos, domótica para interioristas, knx arquitectos zaragoza, domótica en proyecto de vivienda',
        url: `${BASE}/arquitectos-interioristas`,
        image: `${BASE}/assets/casos/civitec-home-compartir.jpg`
    },
    '/proyectos': {
        title: 'Casos reales: viviendas, lavanderías, trasteros y garajes | Civitec Domótica',
        description: 'Casos reales en viviendas, lavanderías, trasteros, talleres y garajes, con Civitec Home, KNX, Yubii Home, Delta Dore y Hikvision. Con fotos y paneles.',
        keywords: 'casos de domótica, instalaciones de domótica, domótica en viviendas, domótica en negocios, knx',
        url: `${BASE}/proyectos`,
        image: `${BASE}/assets/casos/knx-cuadro.webp`
    },
    '/contactanos': {
        title: 'Contacto y presupuesto | Civitec Domótica',
        description: 'Cuéntanos qué quieres controlar en tu casa o en tu negocio y te preparamos un presupuesto. Teléfono y WhatsApp: 624 074 920. Estamos en Zaragoza.',
        keywords: 'contacto civitec domótica, presupuesto domótica, teléfono civitec domótica',
        url: `${BASE}/contactanos`,
        image: `${BASE}/assets/images/contacto.webp`
    },
    '/instaladores': {
        title: 'Partner de domótica para instaladores | Civitec Domótica',
        description: 'Tú haces la obra o la instalación eléctrica y nosotros la domótica: propuesta, material, programación y puesta en marcha. Programa de partners de Civitec Domótica en Zaragoza.',
        keywords: 'partner domótica, domótica para instaladores, domótica para reformistas, colaborador domótica zaragoza',
        url: `${BASE}/instaladores`,
        image: `${BASE}/assets/images/partnership_collaboration.webp`
    },
    '/empresas': {
        title: 'Domótica para empresas y negocios en Zaragoza | Civitec Domótica',
        description: 'Control de acceso, cámaras, alarma, clima y luces para negocios en Zaragoza: lavanderías, trasteros, comunidades, gimnasios, tiendas, hoteles y clínicas. Todo desde el móvil.',
        keywords: 'domótica para empresas, domótica para negocios zaragoza, control de acceso empresas, cámaras para negocios, alarma para negocios',
        url: `${BASE}/empresas`,
        image: `${BASE}/assets/images/usecase-business.webp`
    },
    '/knx-zaragoza': KNX_SEO,
    '/politica-privacidad': {
        title: 'Política de privacidad | Civitec Domótica',
        description: 'Qué datos personales recoge Civitec Domótica en esta web, para qué los usa, cuánto tiempo los guarda y cómo ejercer tus derechos.',
        url: `${BASE}/politica-privacidad`
    },
    '/aviso-legal': {
        title: 'Aviso legal | Civitec Domótica',
        description: 'Datos del titular de la web civitech.es, condiciones de uso y propiedad intelectual de sus contenidos.',
        url: `${BASE}/aviso-legal`
    },
    '/politica-cookies': {
        title: 'Política de cookies | Civitec Domótica',
        description: 'Qué cookies usa la web de Civitec Domótica, para qué sirve cada una y cómo aceptarlas, rechazarlas o borrarlas.',
        url: `${BASE}/politica-cookies`
    },
    '/gracias': {
        title: 'Solicitud recibida | Civitec Domótica',
        description: 'Hemos recibido tu solicitud. Te contestamos por el medio que nos has dejado.',
        url: `${BASE}/gracias`,
        robots: 'noindex, nofollow'
    },
    '/404': {
        title: 'Página no encontrada (404) | Civitec Domótica',
        description: 'Esta página no existe o ha cambiado de dirección.',
        url: `${BASE}/404`,
        robots: 'noindex, nofollow'
    }
};

/** Rutas cuyo título sale de sus datos, en su componente. SeoService no las toca. */
export const RUTA_CON_DATOS = /^\/(domotica|empresas|proyectos)\/[^/]+$/;

/** «/empresas/trasteros/?utm=1#faq» -> «/empresas/trasteros» */
export function rutaLimpia(url: string): string {
    const sinExtras = (url || '/').split('#')[0].split('?')[0];
    const sinBarra = sinExtras.length > 1 ? sinExtras.replace(/\/+$/, '') : sinExtras;
    return sinBarra || '/';
}
