export interface UseCase {
    id: string;
    slug: string;
    titulo: string;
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

    // ROI y ahorro
    ahorroEstimado?: string;
    tiempoImplementacion?: string;
    roi?: string;

    // Ejemplos reales
    ejemplos?: EjemploImplementacion[];

    // FAQ
    faqs?: FAQ[];
}

export interface EjemploImplementacion {
    titulo: string;
    descripcion: string;
    resultado: string;
}

export interface FAQ {
    pregunta: string;
    respuesta: string;
}
