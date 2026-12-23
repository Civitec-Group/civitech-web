/** Dónde está: sirve para ordenar y filtrar en /proyectos. */
export type LugarCaso = 'vivienda' | 'negocio' | 'comunidad';

/** Qué resuelve: sirve para filtrar en /proyectos. */
export type UsoCaso = 'clima' | 'seguridad' | 'accesos' | 'luces' | 'energia';

export interface MedioCaso {
    tipo: 'foto' | 'pantalla';
    /** Imagen fija. En las pantallas es también la carátula del vídeo. */
    src: string;
    video?: string;
    alt: string;
    pie: string;
    ancho: number;
    alto: number;
}

/**
 * Un caso real de Civitec. Reglas (REGLA #0 del asistente):
 *  - sin nombre, dirección ni nada que identifique al cliente;
 *  - sin cifras de ahorro, estrellas ni testimonios que no se puedan enseñar;
 *  - sin fotos de stock: si no hay foto nuestra, el caso va sin foto.
 */
export interface Proyecto {
    slug: string;
    nombre: string;
    resumen: string;
    lugar: LugarCaso;
    /** Sector en llano: «Lavandería autoservicio», «Vivienda»… */
    sector: string;
    usos: UsoCaso[];
    tecnologias: string[];
    problema: string;
    instalado: string[];
    resultado: string[];
    /** Lo que conviene saber antes de pedir algo parecido. */
    saber?: string[];
    medios?: MedioCaso[];
    /** Página del sector o del servicio con la que se relaciona. */
    enlace?: { texto: string; ruta: string };
    /** Con página propia en /proyectos/<slug>. El resto se cuenta entero en /proyectos. */
    ficha?: { titulo: string; seoTitle: string; seoDescription: string; publicado: string; actualizado: string };
}
