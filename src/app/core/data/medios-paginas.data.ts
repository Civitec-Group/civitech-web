import { MedioCaso } from '../models/proyecto.model';
import { ALARMA_3D, GARAJE_3D, GARAJE_MOVIL_3D, PANELES, PANEL_CALEFACCION, PERSIANAS_3D } from '../services/proyectos.service';

/** Imagen nuestra de cada página. La que no está aquí no tiene ninguna honesta que enseñar: no rellenar con fotos de catálogo. */
const demo = (m: MedioCaso, de: string): MedioCaso => ({ ...m, pie: `Nuestro panel de demostración ${de}, con datos simulados.` });

export const CASA_3D: MedioCaso = {
    tipo: 'movil', demo: true, src: 'assets/casos/casa3d-movil.webp', video: 'assets/casos/casa3d-movil.mp4', ancho: 780, alto: 1688,
    alt: 'Una casa en 3D en el móvil: anochece y se van encendiendo las luces de cada estancia',
    pie: 'Tocas una habitación y mandas en ella. Es nuestra casa de demostración, y la puedes probar.'
};

const PUERTA: MedioCaso = { ...PANELES[0], pie: 'Nuestro panel de demostración de una casa, con datos simulados. La cámara es una recreación en 3D.' };

export const MEDIO_POR_EMPRESA: { [slug: string]: MedioCaso } = {
    'lavanderias': { ...PANELES[2], pie: 'Nuestro panel de demostración para lavanderías, con datos simulados. Las cámaras son públicas, no de un cliente.' },
    'comunidades': GARAJE_3D,
    'alarmas-camaras': ALARMA_3D,
    'comercio': { ...ALARMA_3D, pie: 'Recreación en 3D de una entrada. Lo que se ve en el móvil sí es nuestro panel: protegida, entrada detectada y ha saltado.' },
    'control-acceso': PUERTA,
    'apartamentos': demo(PANELES[3], 'para pisos turísticos'),
    'oficinas': demo(PANELES[5], 'para oficinas')
};

export const MEDIO_POR_USECASE: { [slug: string]: MedioCaso } = {
    'persianas-automaticas': PERSIANAS_3D,
    'abrir-garaje-movil': GARAJE_MOVIL_3D,
    'yubii-home': PERSIANAS_3D,
    'delta-dore-tydom': {
        ...PERSIANAS_3D, src: 'assets/casos/casa-dia.webp', video: 'assets/casos/casa-dia.mp4', ancho: 1280, alto: 960,
        alt: 'Casa en 3D de noche, con las luces de cada estancia y el climatizador encendidos',
        pie: 'Recreación en 3D de una vivienda inventada: luces, persianas y clima según el momento del día.'
    },
    'climatizacion-inteligente': PANEL_CALEFACCION,
    'seguridad-inteligente': ALARMA_3D,
    'cerradura-inteligente': PUERTA,
    'energia-inteligente': {
        tipo: 'movil', demo: true, src: 'assets/casos/panel-consumo.webp', ancho: 780, alto: 1688,
        alt: 'Panel en el móvil con lo que gasta cada aparato en este momento y una gráfica del consumo por horas',
        pie: 'Nuestro panel de demostración de una casa, con datos simulados.'
    },
    'optimizacion-solar': demo(PANELES[1], 'de una casa con placas')
};
