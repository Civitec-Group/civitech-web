/**
 * Fuente unica de los videos de la web (datos reales de la API de YouTube,
 * transcripciones corregidas a mano el 15-oct-2026).
 *
 * REGLA: solo se declara VideoObject / se embebe de videos PUBLICOS. Declarar
 * uno privado es una senal rota hacia Google.
 *
 * 23-dic-2026: nueve videos publicos; 29-dic, diez (persianas). Fecha, duracion y titulo salen de la API de YouTube
 * (assistant: projects/civitec-domotica-web-fotos/seo-2026-12-23/videos_youtube.json).
 * TRANSCRIPCION: solo lo que se dice en el audio publicado. Si el video no tiene voz, o lo
 * que dice no se puede poner en la web, va vacia ([]) y la plantilla no pinta ese bloque.
 */

export interface VideoDato {
    /** id de YouTube */
    id: string;
    /** titulo publicado en YouTube */
    titulo: string;
    /** descripcion factual del contenido, para el VideoObject */
    descripcion: string;
    /** duracion en formato ISO 8601 (API de YouTube) */
    duracionISO: string;
    /** duracion en segundos, para el sitemap de video */
    duracionSeg: number;
    /** fecha de subida ISO (API de YouTube) */
    subidoISO: string;
    /** transcripcion visible, un parrafo/linea por entrada */
    transcripcion: string[];
    /** caratula propia (ruta en /assets), si la de YouTube no convence */
    caratula?: string;
}

export const VIDEOS: { [clave: string]: VideoDato } = {
    cerradura: {
        id: 'PGCBKFYYqSw',
        // Fotograma del propio video (seg. 23), sin personas: lo pidio Xim el 25-dic.
        caratula: '/assets/images/video-cerradura-codigo.jpg',
        titulo: 'Alquila tu piso sin entregar llaves: cerradura inteligente | Civitec Domótica Zaragoza',
        descripcion: 'Cómo alquilar un piso sin entregar llaves con una cerradura inteligente: generar un código de acceso y enviárselo al huésped, que el código deje de funcionar tras la estancia y recibir un aviso con cada acceso a la vivienda.',
        duracionISO: 'PT47S',
        duracionSeg: 47,
        subidoISO: '2026-10-08T21:00:46Z',
        // Transcripcion verificada contra el audio (faster-whisper base + small,
        // 15-oct). El canal de envio del codigo no es inteligible en el audio
        // (ambos modelos oyen "por el mode/modo") y se omite por no poder
        // acreditarlo; el resto es fiel a lo que se dice.
        transcripcion: [
            '¿Sabías que puedes alquilar tu piso sin entregar ni una sola llave?',
            'Si tienes un piso de alquiler, seguro que conoces este problema: fijar la hora de llegada, entregar las llaves o buscar algún sitio donde dejarlas.',
            'Con una cerradura inteligente todo esto puede cambiar. Puedes generar un código de acceso y enviárselo al huésped. Así, cuando llega, introduce el código y entra sin problemas, sin llaves. Además, después de irse, ese código deja de funcionar y ya no puede abrir esa puerta. Incluso puedes recibir un aviso con cada evento de acceso a la vivienda.',
            'Así evitas duplicar llaves y desplazamientos, y gestionas el acceso a la vivienda estés donde estés.',
            'Si tienes un piso en alquiler y quieres olvidarte de entregar las llaves, escríbenos.'
        ]
    },
    voz: {
        id: 'ynjSllNMKZo',
        titulo: 'Tu casa puede hacer mucho más que encender las luces | Civitec Domótica Zaragoza',
        descripcion: 'Demostración de control por voz de una vivienda con Civitec Home: encender las luces, consultar el estado de la casa, encender la televisión y el aire acondicionado y fijar la temperatura, todo hablando con el asistente de voz.',
        duracionISO: 'PT55S',
        duracionSeg: 55,
        subidoISO: '2026-10-15T14:01:50Z',
        transcripcion: [
            'Así te recibe una casa inteligente.',
            '— Okay Nabu, ya estoy en casa.',
            '— Enciende la luz del comedor.',
            '— ¿Cómo está la casa?',
            '— El salón está a 17,5 grados, persianas abiertas.',
            '— Enciende la televisión.',
            '— Tengo calor.',
            '— Enciende el aire del salón.',
            '— Pon el aire a 22 grados.',
            '— Me voy de casa.'
        ]
    },
    tvninos: {
        id: 'YTncYZaT5_k',
        titulo: 'Apagar la TV de los niños a la hora de dormir, sola | Civitec Domótica Zaragoza',
        descripcion: 'Cómo monitorizar el tiempo de televisión de los niños y apagar la tele automáticamente a la hora que elijas, con control de qué canales ven.',
        duracionISO: 'PT15S',
        duracionSeg: 15,
        subidoISO: '2026-10-22T17:00:39Z',
        transcripcion: [
            '¿Cansado de que tus hijos estén viendo la tele hasta las tantas?',
            'Monitoriza el tiempo de televisión y apágala a la hora que tú quieras. Además, puedes monitorizar qué canales están viendo y apagarla a las dos horas.',
            'Escríbenos si quieres más información.'
        ]
    },
    placas: {
        id: 'QOIX1GjPYW0',
        titulo: 'Placas solares: que el termo y el aire usen lo que te sobra | Civitec Domótica Zaragoza',
        descripcion: 'Si tienes placas solares, hay horas en las que sobra energía y se va a la red. Con domótica, cuando sobra sol se enciende el termo eléctrico o el aire acondicionado.',
        duracionISO: 'PT34S',
        duracionSeg: 34,
        subidoISO: '2026-11-26T09:00:32Z',
        // Audio del vídeo publicado (faster-whisper sobre content/videos/reels/2026-11_placas-solares, 23-dic).
        transcripcion: [
            '¿Tienes placas solares y no haces esto? Entonces estás perdiendo dinero.',
            'Escucha esto: muchas casas generan energía y, cuando no la usan, la regalan a la red. No hagas eso. Cuando tengas excedentes, enciende el termo o el aire acondicionado.',
            'De esta manera, lo que harás es calentar el agua con la que te vas a duchar o mantener la casa a una buena temperatura.',
            'Esto no es magia, es domótica.'
        ]
    },
    modulo: {
        id: 'eOB21XePYa0',
        titulo: 'Domótica sin obra: el módulo que va detrás de tu interruptor | Civitec Domótica Zaragoza',
        descripcion: 'Detrás del interruptor ya hay una caja, y ahí dentro cabe un módulo pequeño que no se ve. El interruptor sigue funcionando como siempre, y además se maneja desde el móvil o con la voz.',
        duracionISO: 'PT31S',
        duracionSeg: 31,
        subidoISO: '2026-12-03T09:00:34Z',
        // Sin voz: animación con rótulos y música.
        transcripcion: []
    },
    persianas: {
        id: 'XSvMXV7UYsQ',
        titulo: 'Persianas automáticas: maneja tu persiana motorizada desde el móvil | Civitec Domótica Zaragoza',
        descripcion: 'Si la persiana ya tiene motor, en la caja del pulsador va un módulo pequeño que no se ve. El pulsador sigue funcionando igual, y además la persiana se maneja desde el móvil o se mueve sola a la hora elegida.',
        duracionISO: 'PT31S',
        duracionSeg: 31,
        subidoISO: '2026-12-29T15:23:31Z',
        // Sin voz: animación con rótulos y música.
        transcripcion: []
    },
    navidad: {
        id: 'CWPOMngM-BU',
        titulo: 'Luces de Navidad que se encienden solas con un enchufe inteligente | Civitec Domótica Zaragoza',
        descripcion: 'Con un enchufe inteligente y Civitec Home, las luces del árbol se encienden solas cuando se pone el sol y se apagan a la hora de dormir.',
        duracionISO: 'PT29S',
        duracionSeg: 29,
        subidoISO: '2026-12-13T20:34:44Z',
        // Sin voz: animación con rótulos y música.
        transcripcion: []
    },
    calefaccion: {
        id: 'yb7kOZ9aQC0',
        titulo: 'Calefacción por habitaciones: cada habitación, su temperatura | Civitec Domótica Zaragoza',
        descripcion: 'Con un cabezal inteligente en cada radiador, cada habitación tiene su propia temperatura. Se ve y se cambia desde el móvil, con horarios por habitación y un modo ausencia.',
        duracionISO: 'PT45S',
        duracionSeg: 45,
        subidoISO: '2026-12-13T20:34:59Z',
        // Audio del vídeo publicado (faster-whisper sobre content/videos/reels/2026-12_calefaccion-por-habitaciones, 23-dic).
        transcripcion: [
            'Si en tu casa la calefacción es todo o nada, mira esto: cada radiador lleva su cabezal inteligente y cada habitación tiene su propia temperatura.',
            'Desde el móvil ves cómo está cada una de las habitaciones y la puedes subir o bajar. Puedes poner horarios por habitación: los dormitorios por la noche y el salón por la tarde.',
            'Y si te vas de casa, un botón y todo pasa a modo ausencia. Y lo mejor es que lo manejas tú, sin depender de nadie.',
            'Además, la enciendes desde el móvil antes de llegar y así te encuentras la casa calentita. Solo calientas las habitaciones que usas, y así ahorras.',
            'Si este invierno quieres calefacción por habitaciones, escríbenos.'
        ]
    },
    alarma: {
        id: 'XqYQIy9b-CA',
        titulo: 'Alarma sin permanencia que te avisa al móvil | Domótica en Zaragoza',
        descripcion: 'La alarma de una vivienda, hecha con Civitec Home: sensores en puertas y ventanas, modos para cuando sales o duermes y cámaras en la misma aplicación. Si salta, el aviso llega al móvil del dueño. No es una alarma conectada a una central receptora.',
        duracionISO: 'PT29S',
        duracionSeg: 29,
        subidoISO: '2026-12-21T11:55:03Z',
        // Tiene voz, pero la transcripción NO se publica en la web: el audio habla de cuotas y
        // suscripciones de una forma que en la web se retiró el 30-nov-2026. Pendiente del dueño.
        transcripcion: []
    },
    regalo: {
        id: 'ohvrWe1mfzU',
        titulo: 'Qué regalar esta Navidad: domótica que se usa todo el año | Civitec Domótica Zaragoza',
        descripcion: 'Tres regalos que se usan todo el año: un enchufe que enciende las luces solo, un sensor que avisa en el móvil si hay agua en el suelo y una cerradura que se abre con el móvil.',
        duracionISO: 'PT31S',
        duracionSeg: 31,
        subidoISO: '2026-12-21T11:55:09Z',
        // Sin voz: animación con rótulos y música.
        transcripcion: []
    }
};

/** ruta /domotica/:slug -> claves de VIDEOS (LISTA, solo publicos). Varios por pagina. */
export const VIDEO_POR_USECASE: { [slug: string]: string[] } = {
    'seguridad-inteligente': ['alarma'],
    'cerradura-inteligente': ['cerradura'],
    'confort': ['modulo', 'voz', 'tvninos'],
    'climatizacion-inteligente': ['calefaccion'],
    'optimizacion-solar': ['placas'],
    'persianas-automaticas': ['persianas']
};

/** ruta /empresas/:slug -> claves de VIDEOS (LISTA, solo publicos) */
export const VIDEO_POR_EMPRESA: { [slug: string]: string[] } = {
    'apartamentos': ['cerradura'],
    'hoteles': ['cerradura'],
    'alarmas-camaras': ['alarma']
};

/** ruta /proyectos/:slug -> claves de VIDEOS (LISTA, solo publicos) */
export const VIDEO_POR_CASO: { [slug: string]: string[] } = {
    'calefaccion-por-habitaciones': ['calefaccion'],
    'vivienda-con-placas': ['placas'],
    'alarma-en-el-movil': ['alarma']
};
