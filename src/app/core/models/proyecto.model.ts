/** Dónde está: sirve para ordenar y filtrar en /proyectos. */
export type LugarCaso = 'vivienda' | 'negocio' | 'comunidad';

/** Qué resuelve: sirve para filtrar en /proyectos. */
export type UsoCaso = 'clima' | 'seguridad' | 'accesos' | 'luces' | 'energia';

/** Con qué está hecho: sirve para filtrar en /proyectos. */
export type SistemaCaso = 'ha' | 'knx' | 'yubii' | 'deltadore' | 'hikvision';

export interface MedioCaso {
    /** foto = sin marco; movil, tableta y pared = pantalla dentro de su aparato; escena = recreación en 3D nuestra (el pie tiene que decirlo). */
    tipo: 'foto' | 'movil' | 'tableta' | 'pared' | 'escena';
    /** Imagen fija. En las pantallas es también la carátula del vídeo. */
    src: string;
    video?: string;
    alt: string;
    pie: string;
    /** Pantalla de una de nuestras demostraciones, no del cliente: el pie tiene que decirlo. */
    demo?: boolean;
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
    sistemas: SistemaCaso[];
    tecnologias: string[];
    problema: string;
    instalado: string[];
    resultado: string[];
    /** Lo que conviene saber antes de pedir algo parecido. */
    saber?: string[];
    medios?: MedioCaso[];
    comparador?: { antes: MedioCaso; despues: MedioCaso };
    /** Dibujo nuestro cuando no hay foto que se pueda publicar. En la ficha se dice que es una ilustración. */
    ilustracion?: { src: string; alt: string };
    /** Página del sector o del servicio con la que se relaciona. */
    enlace?: { texto: string; ruta: string };
    ficha: { titulo: string; seoTitle: string; seoDescription: string; publicado: string; actualizado: string };
}
