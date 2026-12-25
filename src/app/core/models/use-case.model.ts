export interface UseCase {
    id: string;
    slug: string;
    titulo: string;
    /** Titular de la página. Si falta, se usa `titulo` (que es también el nombre de la tarjeta). */
    h1?: string;
    subtitulo: string;
    seoTitle?: string;     // Título SEO específico (keywords de volumen) sin cambiar el display
    /** Meta description completa. Si falta, se usa `descripcion`. */
    metaDescription?: string;
    seoKeywords?: string;  // Keywords SEO específicas de búsqueda real
    descripcion: string;
    descripcionDetallada: string;
    imagen: string;
    imagenCard?: string; // Optional: Image for the card, if different from detail
    video?: string; // Path to local video or URL
    icono: string; // Font Awesome class
    categoria: string;

    beneficios?: { texto: string; icono: string }[];
    casosUso?: { texto: string; icono: string }[];
    tecnologias?: Array<{ nombre: string; logo?: string; url?: string }>;

    // FAQ
    faqs?: FAQ[];

    /** Apartados de texto: lo que la gente pregunta y no cabe en una lista. */
    apartados?: { titulo: string; parrafos: string[]; fuentes?: { texto: string; url: string }[] }[];
    /** Programa de partners del fabricante, con sus fotos y su crédito. Solo si hay acuerdo que lo pruebe. */
    partner?: {
        logo: string; ancho: number; alto: number; marca: string; titulo: string; parrafos: string[];
        fotos: { src: string; ancho: number; alto: number; alt: string; pie: string }[]; credito: string;
    };
    /** Caso real de /proyectos que lo enseña funcionando. */
    caso?: { titulo: string; slug: string; etiqueta?: string };
    /** Enlaces a páginas vecinas: otra intención de búsqueda, no la misma. */
    relacionados?: { texto: string; ruta: string }[];
    /** Final del mensaje de WhatsApp: «Hola, os escribo desde la web: me interesa <waTexto>.» */
    waTexto?: string;
}

export interface FAQ {
    pregunta: string;
    respuesta: string;
}
