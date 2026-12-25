import { Injectable } from '@angular/core';

export interface Dispositivo {
    icon: string;
    nombre: string;
    desc: string;
}

export interface PainPoint {
    icon: string;
    titulo: string;
    desc: string;
}

export interface PasoFuncionamiento {
    paso: number;
    titulo: string;
    desc: string;
}

export interface Beneficio {
    numero: string;
    label: string;
}

export interface PreguntaFrecuente {
    pregunta: string;
    respuesta: string;
}

export interface EmpresaSegmento {
    slug: string;
    nombre: string;
    seoTitle: string;  // keyword-rich h1 for the detail page
    icon: string;
    colorClass: string;
    heroSubtitulo: string;
    introParrafo: string;
    painPoints: PainPoint[];
    solucionIntro: string;
    dispositivos: Dispositivo[];
    comoFunciona: PasoFuncionamiento[];
    beneficios: Beneficio[];
    seo: { title: string; description: string; keywords: string };
    /** Preguntas frecuentes: se pintan antes del CTA y salen como FAQPage en el JSON-LD. */
    faqs?: PreguntaFrecuente[];
    /** Caso real de /proyectos (ancla = slug de su página), enlazado desde la página. */
    caso?: { titulo: string; ancla: string; etiqueta?: string };
    /** Texto de la oferta en el JSON-LD Service. Por defecto, «Presupuesto gratuito en 24 horas desde que tenemos todos los datos.» (plazo confirmado por Xim el 30-nov-2026) */
    ofertaSchema?: string;
    /** Apartados de texto propios de la página (lo que la gente pregunta y no cabe en una tarjeta). */
    apartados?: Apartado[];
    /** Tabla de dos columnas para comparar dos opciones. */
    comparativa?: Comparativa;
    /** Enlaces a páginas vecinas: otra intención de búsqueda, no la misma. */
    relacionados?: EnlaceRelacionado[];
    /** Final del mensaje de WhatsApp: «Hola, os escribo desde la web: me interesa <waTexto>.» */
    waTexto?: string;
}

export interface Apartado {
    titulo: string;
    parrafos: string[];
    /** Fuente oficial de lo que se afirma (ley o guía), con su enlace. */
    fuentes?: { texto: string; url: string }[];
}

export interface Comparativa {
    titulo: string;
    columnas: [string, string];
    filas: { concepto: string; a: string; b: string }[];
    cierre?: string;
}

export interface EnlaceRelacionado {
    texto: string;
    ruta: string;
}

const BOE_LOPD = { texto: 'Ley Orgánica 3/2018 de Protección de Datos, artículos 22 y 89 (BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673' };
const AEPD_VIDEO = { texto: 'Guía sobre el uso de videocámaras para seguridad (Agencia Española de Protección de Datos)', url: 'https://www.aepd.es/guias/guia-videovigilancia.pdf' };
const AEPD_GARAJE = { texto: 'Ficha de videovigilancia en plazas de garaje (Agencia Española de Protección de Datos)', url: 'https://www.aepd.es/documento/fichas-videovigilancia-3-camaras-garaje.pdf' };
const AEPD_BIOMETRIA = { texto: 'Guía sobre control de presencia con sistemas biométricos (Agencia Española de Protección de Datos)', url: 'https://www.aepd.es/guias/guia-control-presencia-biometrico.pdf' };
const AIRBNB_CAMARAS = { texto: 'Uso de cámaras y dispositivos de grabación (Centro de ayuda de Airbnb)', url: 'https://es.airbnb.com/help/article/887' };

/** Lo que pide la ley a las cámaras de un negocio, en llano. Se repite poco: cada página lo aplica a su caso. */
const CAMARAS_NEGOCIO = 'Se pueden poner por seguridad y con condiciones: un cartel visible que avise de las cámaras y diga quién es el responsable, informar antes a los trabajadores, nada de cámaras en vestuarios, aseos ni zonas de descanso, y borrar las imágenes en un mes como máximo salvo que sirvan para probar un delito o un daño. De la calle, solo lo imprescindible.';

@Injectable({ providedIn: 'root' })
export class EmpresaSegmentosService {

    private segmentos: EmpresaSegmento[] = [
        {
            slug: 'lavanderias',
            nombre: 'Lavanderías autoservicio',
            seoTitle: 'Domótica para lavanderías autoservicio en Zaragoza',
            icon: 'fa-soap',
            colorClass: 'azul',
            heroSubtitulo: 'Tu lavandería abre, cierra y te avisa. Tú no tienes que estar allí.',
            introParrafo: 'Una lavandería autoservicio funciona sin personal, pero alguien tiene que abrir, cerrar, encender las luces y enterarse si pasa algo de noche. Dejamos la puerta, las luces, las cámaras y la alarma en un mismo sistema que sigue un horario y que manejas desde el móvil.',
            painPoints: [
                { icon: 'fa-car', titulo: 'Ir a abrir y a cerrar', desc: 'Si la puerta depende de una llave, alguien tiene que pasar por el local dos veces al día, también los festivos.' },
                { icon: 'fa-eye-slash', titulo: 'Cierras y no sabes qué pasa', desc: 'Si alguien entra de noche o se queda dentro al cerrar, te enteras al día siguiente.' },
                { icon: 'fa-lightbulb', titulo: 'Luces encendidas con el local cerrado', desc: 'Las luces y el rótulo se quedan puestos porque nadie pasa a apagarlos.' }
            ],
            solucionIntro: 'Antes de darte precio vemos el local, la puerta y el cuadro eléctrico. Esto es lo que solemos instalar en una lavandería autoservicio.',
            dispositivos: [
                { icon: 'fa-door-open', nombre: 'Puerta por horario', desc: 'Se abre y se cierra a la hora que marques. Si un día cambias el horario, la mueves desde el móvil.' },
                { icon: 'fa-lightbulb', nombre: 'Luces por horario', desc: 'Se encienden al abrir y se apagan al cerrar, sin que nadie pase por el local.' },
                { icon: 'fa-video', nombre: 'Cámaras con grabador en el local', desc: 'Las ves en directo y repasas lo grabado desde el móvil. Las imágenes se guardan en un grabador dentro del local.' },
                { icon: 'fa-bell', nombre: 'Alarma de noche', desc: 'Con el local cerrado, se puede programar que, si una cámara detecta a una persona, se encienda el foco, suene la sirena y te llegue una foto al móvil.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Nos cuentas el local', desc: 'Fotos de la puerta, del cuadro eléctrico y de dónde querrías las cámaras. Con eso sabemos qué hace falta.' },
                { paso: 2, titulo: 'Presupuesto cerrado', desc: 'Por escrito, con lo que se instala y lo que no.' },
                { paso: 3, titulo: 'Instalamos y lo probamos contigo', desc: 'Abrimos, cerramos y hacemos saltar cada aviso delante de ti.' },
                { paso: 4, titulo: 'Te quedas con las claves y el manual', desc: 'El sistema es tuyo. El mantenimiento es aparte y opcional.' }
            ],
            beneficios: [
                { numero: 'Horario', label: 'La puerta y las luces lo siguen solas' },
                { numero: 'Móvil', label: 'Abres, cierras y miras las cámaras desde él' },
                { numero: 'En el local', label: 'Ahí se guardan las grabaciones' },
                { numero: 'Aviso', label: 'Te llega si entra alguien de noche' }
            ],
            apartados: [
                {
                    titulo: 'Lo que no incluye',
                    parrafos: [
                        'No instalamos sistemas de pago ni centrales de lavado, y no medimos el consumo de cada máquina.',
                        'La alarma te avisa a ti. No está conectada a una central receptora: si tu seguro te la exige, eso lo contrata una empresa de seguridad.'
                    ]
                },
                {
                    titulo: 'Cámaras en una lavandería: lo que pide la ley',
                    parrafos: [
                        'Hace falta un cartel visible que avise de las cámaras y diga quién es el responsable. Las imágenes se borran en un mes como máximo, salvo que sirvan para probar un delito o un daño. De la calle solo se puede captar lo imprescindible.'
                    ],
                    fuentes: [BOE_LOPD]
                }
            ],
            seo: {
                title: 'Domótica para lavanderías autoservicio en Zaragoza | Civitec Domótica',
                description: 'Abre y cierra por horario, mira las cámaras y recibe un aviso si algo se mueve de noche. Domótica para tu lavandería autoservicio en Zaragoza.',
                keywords: 'domótica lavandería autoservicio, automatizar lavandería, cámaras para lavandería, abrir lavandería desde el móvil, alarma lavandería autoservicio, lavandería autoservicio zaragoza'
            },
            faqs: [
                { pregunta: '¿Puedo abrir y cerrar la lavandería desde el móvil?', respuesta: 'Sí. La puerta y las luces siguen el horario que marques, y también las mueves a mano desde el móvil cuando lo necesitas.' },
                { pregunta: '¿Dónde se guardan las grabaciones de las cámaras?', respuesta: 'En un grabador dentro del propio local. Las ves en directo y repasas lo grabado desde el móvil.' },
                { pregunta: '¿La alarma avisa a la policía?', respuesta: 'No. El aviso te llega a ti y a quien tú digas, y tú decides si llamas al 091 o al 112. La alarma conectada a una central receptora es otro servicio, que prestan las empresas de seguridad.' },
                { pregunta: '¿Tengo que cerrar para que lo instaléis?', respuesta: 'Lo hablamos antes de empezar: organizamos la instalación para que afecte lo menos posible a tu horario.' },
                { pregunta: '¿Podéis poner taquillas para dejar y recoger la ropa?', respuesta: 'Lo estudiamos como proyecto a medida: taquillas con cerradura electrónica y código, manejadas desde el mismo sistema que el resto del local. Cuéntanos qué necesitas y te decimos si encaja.' }
            ],
            caso: { titulo: 'Una lavandería sin personal que se maneja a distancia', ancla: 'lavanderia-autoservicio' },
            relacionados: [
                { texto: 'Cámaras de seguridad para negocios', ruta: '/empresas/alarmas-camaras' },
                { texto: 'Control de acceso con código o tarjeta', ruta: '/empresas/control-acceso' },
                { texto: 'Tiendas y locales comerciales', ruta: '/empresas/comercio' }
            ],
            waTexto: 'la domótica para mi lavandería',
            ofertaSchema: 'Presupuesto gratuito y cerrado después de ver el local.'
        },
        {
            slug: 'trasteros',
            nombre: 'Trasteros',
            seoTitle: 'Control de acceso y cámaras para trasteros en Zaragoza',
            icon: 'fa-warehouse',
            colorClass: 'azul',
            heroSubtitulo: 'Cada inquilino entra con su código. Tú das y quitas accesos desde el móvil, sin ir.',
            introParrafo: 'Un centro de trasteros funciona sin nadie dentro, pero alguien tiene que entregar llaves, saber quién entra y cortar el paso cuando un contrato termina. Con un teclado en la puerta de entrada, cada inquilino tiene su código y las cámaras graban lo que pasa. Es lo que hemos configurado y entregado en un centro de trasteros.',
            painPoints: [
                { icon: 'fa-key', titulo: 'Llaves y códigos sin control', desc: 'Entregar llaves, cambiar el bombín cuando alguien se va, un código compartido que acaba conociendo cualquiera.' },
                { icon: 'fa-user-clock', titulo: 'No sabes quién entra ni cuándo', desc: 'Sin registro, si falta algo no hay forma de saber qué pasó ni a qué hora.' },
                { icon: 'fa-ban', titulo: 'Cortar un acceso obliga a ir', desc: 'Cuando un contrato termina o un inquilino deja de pagar, hay que desplazarse para impedirle la entrada.' }
            ],
            solucionIntro: 'Un teclado en la puerta de entrada con un código para cada inquilino, cámaras con grabador y luces que se encienden al entrar. Lo llevas desde el móvil.',
            dispositivos: [
                { icon: 'fa-keyboard', nombre: 'Teclado con un código por inquilino', desc: 'Lo das de alta o de baja en remoto, sin tocar la cerradura ni hacer copias de llaves. El código abre la puerta de entrada al centro, no cada trastero.' },
                { icon: 'fa-list-check', nombre: 'Registro de entradas', desc: 'Cada apertura queda apuntada: quién ha entrado y a qué hora.' },
                { icon: 'fa-video', nombre: 'Cámaras con grabador', desc: 'Graban la entrada y los pasillos, y las ves desde el móvil. Las imágenes se guardan en el propio centro.' },
                { icon: 'fa-lightbulb', nombre: 'Luces por presencia', desc: 'Se encienden al entrar y se apagan solas. Nadie se deja encendida la luz del pasillo.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Vemos el centro', desc: 'La puerta, los pasillos y dónde va cada cámara. Te decimos qué hace falta antes de empezar.' },
                { paso: 2, titulo: 'Instalamos y damos de alta a tus inquilinos', desc: 'Cada inquilino recibe su código.' },
                { paso: 3, titulo: 'Lo gestionas desde el móvil', desc: 'Das y quitas accesos, ves quién ha entrado y miras las cámaras desde cualquier sitio.' },
                { paso: 4, titulo: 'Te quedas con las claves y el manual', desc: 'El sistema queda a tu nombre. El mantenimiento es opcional y va detallado en el presupuesto.' }
            ],
            beneficios: [
                { numero: 'Código', label: 'Uno por inquilino' },
                { numero: 'Móvil', label: 'Das y quitas accesos sin ir' },
                { numero: 'Registro', label: 'Quién ha entrado y a qué hora' },
                { numero: 'En el centro', label: 'Ahí se guardan las grabaciones' }
            ],
            apartados: [
                {
                    titulo: 'Vas a montar trasteros: qué dejar previsto',
                    parrafos: [
                        'Si el local está en obra, es el momento de dejarlo preparado antes de cerrar techos y paredes: corriente y cable de red junto a la puerta de entrada para el teclado, cable de red hasta cada punto de cámara, un sitio cerrado para el grabador y el router, y conexión a internet en el local.',
                        'La cerradura de la puerta tiene que poder abrirse con una señal eléctrica. Si la que hay no sirve, se cambia. Lo concretamos con tu electricista sobre el plano.'
                    ]
                },
                {
                    titulo: 'Cámaras en un centro de trasteros',
                    parrafos: [
                        'Hace falta un cartel visible que avise de las cámaras y diga quién es el responsable, y las imágenes se borran en un mes como máximo salvo que sirvan para probar un delito o un daño.'
                    ],
                    fuentes: [BOE_LOPD]
                }
            ],
            seo: {
                title: 'Control de acceso para trasteros en Zaragoza | Civitec Domótica',
                description: 'Un código por inquilino que das y quitas desde el móvil, registro de entradas y cámaras con grabador en el centro. Para trasteros de alquiler en Zaragoza.',
                keywords: 'control de acceso trasteros, automatizar trasteros, cámaras para trasteros, trasteros sin personal, acceso con código trasteros, trasteros zaragoza'
            },
            caso: { titulo: 'Trasteros de alquiler sin repartir llaves', ancla: 'trasteros-con-codigo' },
            faqs: [
                { pregunta: '¿Hace falta cambiar la cerradura de la puerta?', respuesta: 'Depende de la puerta. Vemos si la cerradura actual se puede abrir con una señal eléctrica o hay que cambiarla, y te lo decimos antes de empezar.' },
                { pregunta: '¿Puedo quitarle el acceso a un inquilino desde casa?', respuesta: 'Sí. Su código se da de baja desde el móvil y deja de abrir.' },
                { pregunta: '¿El código abre también cada trastero?', respuesta: 'No. El código abre la puerta de entrada al centro. Cada trastero sigue con su cerradura o su candado.' },
                { pregunta: '¿Quién puede ver las cámaras?', respuesta: 'Tú y quien tú autorices, desde el móvil. Las grabaciones se guardan en un grabador dentro del centro.' },
                { pregunta: '¿Hay que pagar una cuota mensual?', respuesta: 'La instalación se paga una vez y el equipo es tuyo. El mantenimiento es opcional y va detallado aparte en el presupuesto.' }
            ],
            relacionados: [
                { texto: 'Control de acceso con código o tarjeta', ruta: '/empresas/control-acceso' },
                { texto: 'Cámaras para comunidades y garajes', ruta: '/empresas/comunidades' },
                { texto: 'Cámaras de seguridad para negocios', ruta: '/empresas/alarmas-camaras' }
            ],
            waTexto: 'el control de acceso para trasteros',
            ofertaSchema: 'Presupuesto gratuito después de ver el centro.'
        },
        {
            slug: 'comunidades',
            nombre: 'Comunidades y garajes',
            seoTitle: 'Cámaras para comunidades de vecinos y garajes en Zaragoza',
            icon: 'fa-building',
            colorClass: 'gris',
            heroSubtitulo: 'Cámaras en el garaje y en las zonas comunes, con un grabador que es de la comunidad.',
            introParrafo: 'En un garaje comunitario los daños aparecen y nadie sabe cuándo pasaron. Instalamos las cámaras y el grabador, lo dejamos a nombre de la comunidad y enseñamos a quien la comunidad designe a ver las imágenes desde el móvil.',
            painPoints: [
                { icon: 'fa-car-burst', titulo: 'Un golpe en el garaje y ninguna imagen', desc: 'Aparece un coche rayado o una puerta forzada y no hay forma de saber cuándo fue.' },
                { icon: 'fa-user-lock', titulo: 'Las claves las tiene otro', desc: 'El sistema está a nombre del instalador o de un vecino, y cuando hace falta una grabación nadie sabe cómo sacarla.' },
                { icon: 'fa-scale-balanced', titulo: 'Dudas sobre qué se puede grabar', desc: 'La comunidad quiere cámaras, pero no tiene claro qué hay que acordar ni dónde se pueden poner.' }
            ],
            solucionIntro: 'Cámaras en el garaje y en los accesos, un grabador dentro del edificio y el acceso desde el móvil para las personas que decida la comunidad.',
            dispositivos: [
                { icon: 'fa-video', nombre: 'Cámaras en garaje y accesos', desc: 'Colocadas para cubrir las entradas, las rampas y las calles del garaje. Solo zonas comunes.' },
                { icon: 'fa-hard-drive', nombre: 'Grabador en el edificio', desc: 'Las imágenes se guardan en un equipo de la comunidad, en un sitio cerrado.' },
                { icon: 'fa-mobile-screen', nombre: 'Las imágenes, en el móvil', desc: 'Las ve quien la comunidad designe, sin abrir puertos en el router.' },
                { icon: 'fa-file-signature', nombre: 'A nombre de la comunidad', desc: 'Entregamos el sistema con sus claves y un manual. Si cambia el presidente o el administrador, la comunidad sigue teniendo el control.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Vemos el garaje', desc: 'O nos mandáis el plano y fotos. Decidimos con vosotros dónde va cada cámara.' },
                { paso: 2, titulo: 'Presupuesto para la junta', desc: 'Por escrito y cerrado, para que la junta lo pueda votar.' },
                { paso: 3, titulo: 'Instalamos y probamos', desc: 'Comprobamos cada cámara y la grabación antes de darlo por terminado.' },
                { paso: 4, titulo: 'Entregamos claves y manual', desc: 'A las personas que la comunidad haya designado.' }
            ],
            beneficios: [
                { numero: 'De la comunidad', label: 'El sistema y sus claves' },
                { numero: 'En el edificio', label: 'Ahí se guardan las grabaciones' },
                { numero: 'Móvil', label: 'Lo ve quien la comunidad designe' },
                { numero: 'Por escrito', label: 'Presupuesto cerrado para la junta' }
            ],
            apartados: [
                {
                    titulo: 'Qué tiene que acordar la comunidad',
                    parrafos: [
                        'Para poner cámaras en zonas comunes hace falta el acuerdo de la junta de propietarios, en los términos de la Ley de Propiedad Horizontal. Las cámaras solo pueden captar zonas comunes y, de la calle, una franja mínima de los accesos al edificio.',
                        'Hay que colocar un cartel visible que avise de las cámaras y diga quién es el responsable. Solo pueden ver las imágenes las personas que designe la comunidad, y no se pueden emitir por el canal de televisión del edificio. Las grabaciones se borran en un mes como máximo, salvo que sirvan para probar un delito o un daño.',
                        'Esto es un resumen de la guía de la Agencia Española de Protección de Datos. El acuerdo lo toma la comunidad con su administrador.'
                    ],
                    fuentes: [AEPD_VIDEO, BOE_LOPD]
                },
                {
                    titulo: 'Una cámara solo para mi plaza de garaje',
                    parrafos: [
                        'Es un caso distinto al de las cámaras de la comunidad, y la Agencia Española de Protección de Datos tiene una ficha propia para él. Conviene leerla antes de comprar la cámara.'
                    ],
                    fuentes: [AEPD_GARAJE]
                },
                {
                    titulo: 'Abrir la puerta del garaje con el móvil',
                    parrafos: [
                        'También lo hacemos. Se añade un módulo al motor que ya tiene la puerta, los mandos de los vecinos siguen funcionando y la comunidad decide qué móviles pueden abrir. Antes de daros precio miramos el motor.'
                    ]
                },
                {
                    titulo: 'Lo que no hacemos',
                    parrafos: [
                        'No ofrecemos alarma conectada a central ni servicio de vigilantes.'
                    ]
                }
            ],
            seo: {
                title: 'Cámaras para comunidades y garajes en Zaragoza | Civitec Domótica',
                description: 'Cámaras con grabador para el garaje y las zonas comunes. El sistema queda a nombre de la comunidad y se ve desde el móvil. Presupuesto cerrado para la junta.',
                keywords: 'cámaras garaje comunitario, cámaras comunidad de vecinos, videovigilancia comunidades zaragoza, cámaras de seguridad garaje, instalar cámaras en comunidad de propietarios'
            },
            faqs: [
                { pregunta: '¿Hace falta acuerdo de la junta para poner cámaras?', respuesta: 'Sí. Según la guía de la Agencia Española de Protección de Datos, hace falta el acuerdo de la junta de propietarios en los términos de la Ley de Propiedad Horizontal.' },
                { pregunta: '¿Dónde se pueden poner las cámaras?', respuesta: 'Solo en zonas comunes. De la calle se puede captar una franja mínima de los accesos al edificio.' },
                { pregunta: '¿Quién puede ver las grabaciones?', respuesta: 'Las personas que designe la comunidad. No se pueden emitir por el canal de televisión del edificio.' },
                { pregunta: '¿Cuánto tiempo se guardan las imágenes?', respuesta: 'Un mes como máximo, salvo que sirvan para probar un delito o un daño.' },
                { pregunta: '¿A nombre de quién queda el sistema?', respuesta: 'De la comunidad. Entregamos las claves y el manual a quien la comunidad designe.' },
                { pregunta: '¿Cuánto cuesta poner cámaras en un garaje?', respuesta: 'Depende del número de cámaras y del recorrido del cable. Lo vemos y os damos un presupuesto cerrado para llevar a la junta.' }
            ],
            caso: { titulo: 'Las cámaras de un garaje, a nombre de la comunidad', ancla: 'garaje-comunitario' },
            relacionados: [
                { texto: 'Cámaras de seguridad para negocios', ruta: '/empresas/alarmas-camaras' },
                { texto: 'Control de acceso con código o tarjeta', ruta: '/empresas/control-acceso' },
                { texto: 'Abrir el garaje con el móvil', ruta: '/domotica/abrir-garaje-movil' }
            ],
            waTexto: 'las cámaras para una comunidad o un garaje',
            ofertaSchema: 'Presupuesto gratuito y cerrado para llevar a la junta.'
        },
        {
            slug: 'alarmas-camaras',
            nombre: 'Cámaras y sensores',
            seoTitle: 'Cámaras de seguridad y videovigilancia para negocios en Zaragoza',
            icon: 'fa-video',
            colorClass: 'rojo',
            heroSubtitulo: 'Instalamos las cámaras, el grabador y los sensores en tu local. Lo ves desde el móvil y, si pasa algo, te llega el aviso. El equipo es tuyo, sin permanencia.',
            introParrafo: 'Las cámaras te enseñan lo que ha pasado. Los sensores te avisan mientras pasa. Instalamos las dos cosas en un sistema que es tuyo, y si lo que necesitas es una alarma con central, te lo decimos.',
            painPoints: [
                { icon: 'fa-file-contract', titulo: 'Quiero cambiar de alarma y me queda permanencia', desc: 'El equipo no es tuyo y el contrato te ata. Cambiar de proveedor significa empezar de cero.' },
                { icon: 'fa-moon', titulo: 'Cierro y no sé qué pasa en el local', desc: 'Hasta que vuelves por la mañana no sabes si ha entrado alguien.' },
                { icon: 'fa-video-slash', titulo: 'Las cámaras graban, pero no avisan', desc: 'Nadie mira las imágenes hasta que ya ha pasado algo.' }
            ],
            solucionIntro: 'Un sistema que es tuyo: graba en tu local y te avisa a ti. Esto es lo que lleva.',
            dispositivos: [
                { icon: 'fa-video', nombre: 'Cámaras con grabador en tu local', desc: 'Las imágenes se guardan en un grabador dentro del negocio. Las ves desde el móvil.' },
                { icon: 'fa-door-open', nombre: 'Sensores de puerta y de movimiento', desc: 'Detectan una apertura o un movimiento con la alarma armada.' },
                { icon: 'fa-droplet', nombre: 'Sensores de agua y de temperatura', desc: 'Te avisan de una fuga en el suelo o si una sala pasa de la temperatura que tú marques.' },
                { icon: 'fa-bell', nombre: 'Aviso al móvil', desc: 'Te llega a ti y a quien tú digas, con foto si hay una cámara en esa zona.' },
                { icon: 'fa-bullhorn', nombre: 'Sirena y luces', desc: 'Al saltar la alarma suena la sirena y se encienden las luces.' },
                { icon: 'fa-mobile-screen', nombre: 'Una app para todo', desc: 'Armas, desarmas y miras las cámaras desde el mismo sitio.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Nos cuentas el local', desc: 'Nos mandas fotos o el plano y nos dices qué quieres vigilar.' },
                { paso: 2, titulo: 'Presupuesto cerrado', desc: 'Por escrito, con cada cámara y cada sensor.' },
                { paso: 3, titulo: 'Instalamos y probamos contigo', desc: 'Hacemos saltar cada aviso delante de ti.' },
                { paso: 4, titulo: 'Te quedas con las claves y el manual', desc: 'El sistema es tuyo desde el primer día.' }
            ],
            beneficios: [
                { numero: 'Libre', label: 'Sin permanencia que te ate' },
                { numero: 'En tu local', label: 'Ahí se graba' },
                { numero: 'A tu móvil', label: 'Ahí llega el aviso' },
                { numero: 'Tuyo', label: 'El equipo' }
            ],
            comparativa: {
                titulo: 'Alarma que te avisa a ti o alarma con central receptora',
                columnas: ['Alarma que te avisa a ti (la nuestra)', 'Alarma con central receptora'],
                filas: [
                    { concepto: 'Quién recibe el aviso', a: 'Tú y quien tú digas', b: 'Los operadores de la central' },
                    { concepto: 'Quién llama a la policía', a: 'Tú, si ves que hace falta', b: 'La central, tras verificar el salto' },
                    { concepto: 'Permanencia', a: 'No', b: 'Depende del contrato: pregúntala' },
                    { concepto: 'Te encaja si', a: 'Quieres enterarte y decidir tú', b: 'No puedes atender avisos, o tu seguro o la normativa te la exigen' }
                ],
                cierre: 'Si lo que necesitas es una central, te lo diremos.'
            },
            apartados: [
                {
                    titulo: 'Dónde poner las cámaras en un local',
                    parrafos: [
                        'Lo primero es la entrada, a una altura que permita ver las caras. Después, la caja o el mostrador, y la puerta de atrás o el almacén si los hay.',
                        'Más cámaras no siempre es mejor. Con el plano o unas fotos te decimos cuántas hacen falta y qué se verá en cada una.'
                    ]
                },
                {
                    titulo: 'Qué sensores puede llevar un negocio',
                    parrafos: [
                        'De puerta y persiana: avisan si se abren fuera de horario. De movimiento: avisan si hay alguien dentro con el local cerrado.',
                        'De agua: van en el suelo del baño, del almacén o junto a las máquinas. De temperatura: avisan si una sala se sale de lo que tú marques.',
                        'Todos avisan en la misma app donde ves las cámaras. Puedes empezar por dos o tres y añadir más adelante.'
                    ]
                },
                {
                    titulo: 'Cámaras en un negocio: lo que pide la ley',
                    parrafos: [
                        CAMARAS_NEGOCIO,
                        'El sonido, por norma, no se graba: la ley solo lo admite cuando hay un riesgo relevante para la seguridad y de forma proporcionada.'
                    ],
                    fuentes: [BOE_LOPD, AEPD_VIDEO]
                }
            ],
            seo: {
                title: 'Cámaras de seguridad para negocios en Zaragoza | Civitec Domótica',
                description: 'Instalación de cámaras de videovigilancia (CCTV) y sensores para tiendas, naves y locales en Zaragoza. Graban en tu local y te avisan al móvil. Sin permanencia.',
                keywords: 'cctv zaragoza, cámaras de videovigilancia en zaragoza, instalación cámaras de seguridad zaragoza, cámaras de seguridad para negocios, sensores para negocios, videovigilancia local comercial'
            },
            faqs: [
                { pregunta: '¿Tiene permanencia?', respuesta: 'No. El equipo es tuyo desde que se instala. El mantenimiento es aparte y opcional.' },
                { pregunta: '¿La alarma avisa a la policía?', respuesta: 'No. El aviso te llega a ti y a quien tú digas, y tú decides si llamas al 091 o al 112. La alarma conectada a una central receptora es otro servicio, que prestan las empresas de seguridad.' },
                { pregunta: '¿Puedo poner cámaras en mi negocio?', respuesta: CAMARAS_NEGOCIO },
                { pregunta: '¿Las cámaras graban el sonido?', respuesta: 'Por norma, no. La ley solo admite grabar sonido cuando hay un riesgo relevante para la seguridad y de forma proporcionada.' },
                { pregunta: '¿Podéis aprovechar las cámaras o los sensores que ya tengo?', respuesta: 'A veces. Mándanos fotos de los equipos y de sus etiquetas y te decimos cuáles sirven.' },
                { pregunta: '¿Cuánto cuesta?', respuesta: 'Depende del local y del número de cámaras y sensores. Como referencia, la persiana, las cámaras con grabador y todo junto en una app van de 2.000 a 3.000 € con IVA. El presupuesto de tu local es gratuito y por escrito.' },
                { pregunta: '¿Qué es un sistema de CCTV?', respuesta: 'Son las siglas en inglés de circuito cerrado de televisión: cámaras que graban en un equipo propio y que solo ve quien tú autorices. Es lo que instalamos.' }
            ],
            relacionados: [
                { texto: 'Alarmas para negocios, tiendas y comercios', ruta: '/empresas/comercio' },
                { texto: 'Control de acceso con código o tarjeta', ruta: '/empresas/control-acceso' },
                { texto: 'Cuánto cuesta', ruta: '/precios-domotica' },
                { texto: 'Lavanderías autoservicio', ruta: '/empresas/lavanderias' },
                { texto: 'Trasteros', ruta: '/empresas/trasteros' },
                { texto: 'Comunidades y garajes', ruta: '/empresas/comunidades' },
                { texto: '¿Es para tu casa? Cámaras y alarma en la vivienda', ruta: '/domotica/seguridad-inteligente' }
            ],
            waTexto: 'cámaras y sensores para mi negocio'
        },
        {
            slug: 'control-acceso',
            nombre: 'Control de acceso',
            seoTitle: 'Control de accesos en Zaragoza: código o tarjeta en la puerta',
            icon: 'fa-key',
            colorClass: 'verde',
            heroSubtitulo: 'Cada persona entra con su código o su tarjeta. Tú decides quién, y lo cambias desde el móvil.',
            introParrafo: 'Las llaves se copian, se pierden y no dicen quién ha entrado. Un teclado o un lector en la puerta da a cada persona su forma de entrar y te deja quitársela cuando se va. Lo tenemos funcionando con código en un centro de trasteros y con tarjeta en un taller.',
            painPoints: [
                { icon: 'fa-key', titulo: 'Llaves que no vuelven', desc: 'Alguien deja la empresa o el alquiler y su llave sigue en la calle.' },
                { icon: 'fa-user-clock', titulo: 'No sabes quién ha entrado', desc: 'Una llave abre igual a cualquier hora y no deja rastro.' },
                { icon: 'fa-lock', titulo: 'Cambiar el bombín cada vez', desc: 'Cada baja acaba en cerrajero y en un juego nuevo de copias.' }
            ],
            solucionIntro: 'Miramos tu puerta y tu cerradura antes de proponerte nada. Según quién entra, se monta con código, con tarjeta o con las dos cosas.',
            dispositivos: [
                { icon: 'fa-keyboard', nombre: 'Teclado con código', desc: 'Un código por persona. No hay que entregar nada en mano: se da por teléfono o por mensaje.' },
                { icon: 'fa-id-card', nombre: 'Lector de tarjeta', desc: 'Una tarjeta por persona. Si se pierde, se da de baja y deja de abrir.' },
                { icon: 'fa-door-closed', nombre: 'Cerradura eléctrica', desc: 'La puerta tiene que poder abrirse con una señal eléctrica. Si tu cerradura no sirve, te lo decimos antes de empezar.' },
                { icon: 'fa-mobile-screen', nombre: 'Altas, bajas y registro desde el móvil', desc: 'Das y quitas accesos sin ir, y ves quién ha entrado y a qué hora.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Nos mandas fotos de la puerta', desc: 'De la cerradura, del marco y de dónde hay corriente cerca.' },
                { paso: 2, titulo: 'Presupuesto cerrado', desc: 'Con el teclado o el lector, la cerradura si hay que cambiarla y la mano de obra.' },
                { paso: 3, titulo: 'Instalamos y damos de alta', desc: 'Dejamos creados los primeros accesos y te enseñamos a dar los siguientes.' },
                { paso: 4, titulo: 'Te quedas con las claves y el manual', desc: 'El sistema es tuyo.' }
            ],
            beneficios: [
                { numero: 'Código o tarjeta', label: 'Uno por persona' },
                { numero: 'Móvil', label: 'Altas y bajas sin ir' },
                { numero: 'Registro', label: 'Quién entra y a qué hora' },
                { numero: 'Sin huella', label: 'Ni reconocimiento facial' }
            ],
            apartados: [
                {
                    titulo: 'Por qué no ponemos huella ni reconocimiento facial',
                    parrafos: [
                        'La huella y la cara son datos biométricos, que la normativa de protección de datos trata como categoría especial. Quien los usa para controlar la entrada tiene que justificar que es necesario y que no hay otra forma de hacerlo con menos riesgo.',
                        'Un código o una tarjeta resuelven lo mismo sin entrar en ese terreno. Por eso es lo que instalamos.'
                    ],
                    fuentes: [AEPD_BIOMETRIA]
                },
                {
                    titulo: '¿Código o tarjeta?',
                    parrafos: [
                        'El código va bien cuando la gente cambia a menudo, como inquilinos, socios o huéspedes, porque no hay que entregar nada. La tarjeta va bien para una plantilla estable, porque no se puede pasar de palabra a otra persona.',
                        'Un código o una tarjeta no impiden que dos personas entren juntas con un solo acceso. Si eso te preocupa, se habla al ver la puerta.'
                    ]
                }
            ],
            seo: {
                title: 'Instalación de control de accesos en Zaragoza | Civitec Domótica',
                description: 'Control de accesos para negocios en Zaragoza: cada persona entra con su código o su tarjeta y tú das y quitas accesos desde el móvil. Sin huella.',
                keywords: 'instalación de control de accesos en zaragoza, control de acceso zaragoza, control de acceso con código, control de acceso con tarjeta, teclado para abrir puerta, control de acceso para empresas'
            },
            faqs: [
                { pregunta: '¿Hay que cambiar la cerradura?', respuesta: 'Depende. La puerta tiene que poder abrirse con una señal eléctrica. Vemos la tuya en fotos o en el local y te decimos si sirve.' },
                { pregunta: '¿Puedo quitar un acceso sin ir al local?', respuesta: 'Sí. El código o la tarjeta se dan de baja desde el móvil y dejan de abrir.' },
                { pregunta: '¿Ponéis lectores de huella?', respuesta: 'No los recomendamos. La huella es un dato biométrico y quien la usa tiene que justificar que es necesaria y que no hay una alternativa con menos riesgo. Con código o tarjeta se consigue lo mismo.' },
                { pregunta: '¿Qué pasa si se va la luz o internet?', respuesta: 'Depende del equipo y de la cerradura. Te explicamos qué pasa en cada caso antes de instalar, y conviene conservar una forma de entrar con llave.' },
                { pregunta: '¿Se puede ver quién ha entrado?', respuesta: 'Sí. Cada apertura queda apuntada con su hora y con el código o la tarjeta que la hizo.' },
                { pregunta: '¿Cuánto cuesta?', respuesta: 'Depende de la puerta, de la cerradura y del número de accesos. El presupuesto es gratuito y cerrado.' }
            ],
            caso: { titulo: 'Accesos, cámaras y alarma en un taller industrial', ancla: 'taller-ia-carga-zaragoza' },
            relacionados: [
                { texto: 'Caso: trasteros de alquiler sin repartir llaves', ruta: '/proyectos/trasteros-con-codigo' },
                { texto: 'Trasteros', ruta: '/empresas/trasteros' },
                { texto: 'Gimnasios', ruta: '/empresas/gimnasios' },
                { texto: 'Apartamentos turísticos', ruta: '/empresas/apartamentos' },
                { texto: 'Cerradura inteligente para casa', ruta: '/domotica/cerradura-inteligente' },
                { texto: 'Naves, talleres y oficinas', ruta: '/empresas/oficinas' }
            ],
            waTexto: 'un control de acceso',
            ofertaSchema: 'Presupuesto gratuito y cerrado después de ver la puerta.'
        },
        {
            slug: 'comercio',
            nombre: 'Tiendas y locales',
            seoTitle: 'Alarmas para negocios, tiendas y comercios en Zaragoza',
            icon: 'fa-store',
            colorClass: 'rojo',
            heroSubtitulo: 'Si alguien entra con la tienda cerrada, suena la sirena y te llega la foto al móvil. El equipo es tuyo, sin permanencia. Y en la misma app, la persiana y las luces.',
            introParrafo: 'Cerrar un local son cinco cosas a la vez: persiana, luces, rótulo, aire y alarma. Lo juntamos para que se haga por horario o desde el móvil. Y si de noche entra alguien, te llega el aviso con la foto.',
            painPoints: [
                { icon: 'fa-circle-question', titulo: '«¿He bajado la persiana?»', desc: 'Ya en casa, no hay forma de comprobarlo sin volver.' },
                { icon: 'fa-file-contract', titulo: 'Un contrato de alarma que no entiendes', desc: 'Pagas cada mes y no tienes claro qué incluye ni cuánto te queda de permanencia.' },
                { icon: 'fa-plug', titulo: 'El local gasta cuando no hay nadie', desc: 'El rótulo, el escaparate o el aire se quedan puestos toda la noche.' }
            ],
            solucionIntro: 'Vemos la persiana, el cuadro eléctrico y dónde irían las cámaras. Con eso te decimos qué se puede juntar.',
            dispositivos: [
                { icon: 'fa-shop-lock', nombre: 'Persiana por horario y desde el móvil', desc: 'Si la persiana ya tiene motor, se le añade el control. Sube y baja a su hora, o cuando tú lo mandes.' },
                { icon: 'fa-lightbulb', nombre: 'Luces, escaparate y rótulo', desc: 'Se encienden y se apagan por horario.' },
                { icon: 'fa-video', nombre: 'Cámaras que graban en tu local', desc: 'Con un grabador dentro de la tienda. Las ves desde el móvil.' },
                { icon: 'fa-door-open', nombre: 'Sensores de puerta y de movimiento', desc: 'Con la alarma puesta, detectan si se abre una puerta o si alguien se mueve dentro.' },
                { icon: 'fa-bell', nombre: 'Aviso fuera de horario', desc: 'Si alguien entra con el local cerrado, te llega el aviso con foto y suena la sirena.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Nos cuentas el local', desc: 'Fotos de la persiana, del cuadro y de la tienda.' },
                { paso: 2, titulo: 'Presupuesto cerrado', desc: 'Por escrito y por partidas.' },
                { paso: 3, titulo: 'Instalamos', desc: 'Acordamos el día para que afecte lo menos posible a la venta.' },
                { paso: 4, titulo: 'Lo probamos contigo', desc: 'Cerramos y abrimos la tienda desde el móvil antes de irnos.' }
            ],
            beneficios: [
                { numero: 'Un gesto', label: 'Para cerrar la tienda' },
                { numero: 'En tu local', label: 'Ahí se graba' },
                { numero: 'Al móvil', label: 'Ahí llega el aviso' },
                { numero: 'Por horario', label: 'Luces, rótulo y persiana' }
            ],
            seo: {
                title: 'Alarmas para negocios y tiendas en Zaragoza | Civitec Domótica',
                description: 'Alarma para tu comercio o negocio que te avisa al móvil con foto, cámaras que graban en tu local y persiana por horario. Sin permanencia y el equipo es tuyo.',
                keywords: 'alarmas para negocios zaragoza, alarmas tiendas zaragoza, alarmas comercios zaragoza, alarma para tienda, cámaras para tienda, persiana local comercial con móvil, automatizar local comercial, domótica comercio'
            },
            faqs: [
                { pregunta: '¿Puedo subir y bajar la persiana del local con el móvil?', respuesta: 'Sí, si la persiana ya tiene motor. Se le añade el control y queda por horario y en el móvil.' },
                { pregunta: '¿Tengo que pagar una cuota por la alarma?', respuesta: 'Para que la alarma te avise a ti no hace falta una central de pago. Si tu seguro te exige una alarma conectada a central, eso lo hace una empresa de seguridad autorizada.' },
                { pregunta: '¿La alarma avisa a la policía?', respuesta: 'No. Te avisa a ti y a quien tú digas, y tú decides si llamas.' },
                { pregunta: '¿Puedo poner cámaras en la tienda?', respuesta: CAMARAS_NEGOCIO },
                { pregunta: '¿Dónde se guardan las grabaciones?', respuesta: 'En un grabador dentro de tu local.' },
                { pregunta: '¿Cuánto cuesta?', respuesta: 'Depende del local. Como referencia, la persiana, las cámaras con grabador y todo junto en una app van de 2.000 a 3.000 € con IVA. El presupuesto de tu tienda es gratuito y por escrito.' },
                { pregunta: '¿Sirve la alarma si cierro cada día a una hora distinta?', respuesta: 'Sí. No depende de un horario fijo: la pones desde el móvil al salir y la quitas al entrar.' },
                { pregunta: '¿Cuánto se tarda en instalar la alarma de una tienda?', respuesta: 'Normalmente, un día para instalarla y otro para configurarla y dejarla probada. La fecha la acordamos contigo.' },
                { pregunta: '¿Hay que cerrar la tienda para instalarlo?', respuesta: 'Lo hablamos en la visita y buscamos el día que menos te afecte.' }
            ],
            caso: { titulo: 'Una lavandería sin personal que se maneja a distancia', ancla: 'lavanderia-autoservicio' },
            comparativa: {
                titulo: 'Qué pasa si alguien entra de noche',
                columnas: ['Con nuestra alarma', 'Con una central receptora'],
                filas: [
                    { concepto: 'En la tienda', a: 'Suena la sirena y se encienden las luces', b: 'Depende de la empresa y del contrato' },
                    { concepto: 'Quién se entera', a: 'Tú y quien tú digas, con foto', b: 'Los operadores de la central' },
                    { concepto: 'Quién llama a la policía', a: 'Tú, si ves que hace falta', b: 'La central, tras verificar el salto' }
                ],
                cierre: 'Si tu seguro te exige una alarma conectada a central, esta no te sirve, y te lo diremos.'
            },
            apartados: [
                {
                    titulo: 'Qué lleva la alarma de un negocio',
                    parrafos: [
                        'Un sensor en cada puerta por la que se pueda entrar, uno de movimiento en la zona de venta o en el almacén, una sirena y al menos una cámara que mire a la entrada. Con eso, el aviso te llega con foto y sabes si es alguien o un susto.',
                        'Se pone y se quita desde el móvil o por horario. Cada empleado puede tener su propio acceso.'
                    ]
                },
                {
                    titulo: 'Cámaras en una tienda: lo que pide la ley',
                    parrafos: [CAMARAS_NEGOCIO],
                    fuentes: [BOE_LOPD]
                }
            ],
            relacionados: [
                { texto: 'Cuánto cuesta', ruta: '/precios-domotica' },
                { texto: 'Cámaras de seguridad para negocios', ruta: '/empresas/alarmas-camaras' },
                { texto: 'Bares y restaurantes', ruta: '/empresas/hosteleria' },
                { texto: 'Lavanderías autoservicio', ruta: '/empresas/lavanderias' },
                { texto: 'Persianas automáticas en casa', ruta: '/domotica/persianas-automaticas' }
            ],
            waTexto: 'la alarma para mi tienda'
        },
        {
            slug: 'hosteleria',
            nombre: 'Bares y restaurantes',
            seoTitle: 'Domótica para bares y restaurantes en Zaragoza',
            icon: 'fa-utensils',
            colorClass: 'naranja',
            heroSubtitulo: 'Al cerrar, todo se apaga. Aunque cierre otro.',
            introParrafo: 'El último que sale apaga la barra, la sala, el rótulo y el aire, baja la persiana y pone la alarma. Casi siempre. Lo dejamos en un botón o en un horario, y lo compruebas desde casa.',
            painPoints: [
                { icon: 'fa-user-clock', titulo: 'Cierra otro y no sabes cómo ha quedado', desc: 'Hasta el día siguiente no sabes si se apagó todo.' },
                { icon: 'fa-fan', titulo: 'El aire sigue en marcha', desc: 'Se queda puesto con el local vacío y nadie se da cuenta.' },
                { icon: 'fa-lightbulb', titulo: 'La misma luz para comer que para cenar', desc: 'Cambiar el ambiente obliga a ir interruptor por interruptor.' }
            ],
            solucionIntro: 'Vemos el cuadro eléctrico, las luces y la máquina de aire antes de decirte qué se puede hacer.',
            dispositivos: [
                { icon: 'fa-power-off', nombre: 'Botón de cierre', desc: 'Apaga lo que se tiene que apagar. Las neveras y las cámaras de frío se quedan fuera de ese apagado.' },
                { icon: 'fa-lightbulb', nombre: 'Luz por momentos', desc: 'Una escena para el mediodía y otra para la noche, en un toque.' },
                { icon: 'fa-fan', nombre: 'Aire por horario', desc: 'Depende de la máquina que tengas: lo comprobamos antes.' },
                { icon: 'fa-video', nombre: 'Cámaras en entrada, barra y almacén', desc: 'Graban en un equipo dentro del local. No se graban conversaciones.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Visitamos el local', desc: 'Vemos el cuadro, las luces y el aire.' },
                { paso: 2, titulo: 'Presupuesto cerrado', desc: 'Por escrito y por partidas.' },
                { paso: 3, titulo: 'Instalamos', desc: 'Acordamos el día según tu horario y tu descanso semanal.' },
                { paso: 4, titulo: 'Lo probamos con quien cierra', desc: 'Para que el botón de cierre lo use todo el equipo.' }
            ],
            beneficios: [
                { numero: 'Un botón', label: 'Para cerrar' },
                { numero: 'Desde casa', label: 'Compruebas cómo ha quedado' },
                { numero: 'Por horario', label: 'Rótulo, luces y aire' },
                { numero: 'En tu local', label: 'Ahí se graba' }
            ],
            seo: {
                title: 'Domótica para bares y restaurantes en Zaragoza | Civitec Domótica',
                description: 'Luces, aire, persiana y cámaras de tu bar o restaurante en una sola app. Al cerrar, nada se queda encendido. Instalamos en Zaragoza, con visita previa.',
                keywords: 'domótica bares zaragoza, domótica restaurantes, cámaras para bar, apagar todo al cerrar el bar, iluminación restaurante escenas, automatizar restaurante'
            },
            faqs: [
                { pregunta: '¿Puedo comprobar desde casa que se ha cerrado bien?', respuesta: 'Sí. Desde el móvil ves qué está encendido y lo apagas si hace falta.' },
                { pregunta: '¿Y si alguien apaga una nevera por error?', respuesta: 'Las neveras y las cámaras de frío se dejan fuera del apagado. El botón de cierre no las toca.' },
                { pregunta: '¿Cuánto se ahorra?', respuesta: 'No damos una cifra sin ver tus datos. Lo que sí cambia es que lo que no se usa deja de quedarse encendido.' },
                { pregunta: '¿Podéis controlar mi aire acondicionado?', respuesta: 'Depende de la máquina. Nos dices marca y modelo, o lo vemos en la visita.' },
                { pregunta: '¿Puedo poner cámaras en el bar?', respuesta: CAMARAS_NEGOCIO + ' No se graban conversaciones.' },
                { pregunta: '¿Hay que cerrar para instalarlo?', respuesta: 'Lo organizamos según tu horario y tu día de descanso.' }
            ],
            relacionados: [
                { texto: 'Cámaras de seguridad para negocios', ruta: '/empresas/alarmas-camaras' },
                { texto: 'Tiendas y locales comerciales', ruta: '/empresas/comercio' },
                { texto: 'Hoteles y hostales', ruta: '/empresas/hoteles' }
            ],
            waTexto: 'la domótica para mi bar o restaurante'
        },
        {
            slug: 'apartamentos',
            nombre: 'Apartamentos turísticos',
            seoTitle: 'Cerraduras y domótica para apartamentos turísticos en Zaragoza',
            icon: 'fa-house-user',
            colorClass: 'morado',
            heroSubtitulo: 'Tu huésped llega a la hora que quiera y entra con su código. Tú no llevas llaves ni esperas en el portal.',
            introParrafo: 'Un piso turístico da trabajo cuando no estás: llaves que entregar, el aire que se queda puesto, una fuga que nadie ve. Instalamos la entrada con código, el control del clima y los avisos para que lo lleves desde el móvil, y lo mantenemos desde Zaragoza.',
            painPoints: [
                { icon: 'fa-key', titulo: 'Las llaves mandan en tu agenda', desc: 'Cada entrada y cada salida te obligan a estar, o a pagar a alguien para que esté.' },
                { icon: 'fa-fan', titulo: 'El aire encendido y nadie dentro', desc: 'El huésped se va y la máquina sigue en marcha hasta la siguiente limpieza.' },
                { icon: 'fa-droplet', titulo: 'Te enteras tarde', desc: 'De una fuga, o de un piso sin luz, cuando te escribe el siguiente huésped.' }
            ],
            solucionIntro: 'Primero miramos tu puerta, el telefonillo y el aire que tienes. No todas las puertas ni todas las máquinas admiten lo mismo, y eso se sabe antes de dar precio.',
            dispositivos: [
                { icon: 'fa-keyboard', nombre: 'Entrada con código', desc: 'El huésped abre con un código. Lo cambias desde el móvil entre una reserva y la siguiente.' },
                { icon: 'fa-temperature-half', nombre: 'Clima bajo control', desc: 'Ves si el aire está puesto y lo apagas desde el móvil. Con un sensor en la ventana, se para si la dejan abierta.' },
                { icon: 'fa-lightbulb', nombre: 'Luces y circuitos', desc: 'Apagas lo que se queda encendido al salir el huésped. La nevera y el wifi siguen.' },
                { icon: 'fa-droplet', nombre: 'Aviso de fuga de agua', desc: 'Un sensor en el suelo del baño o de la cocina te avisa al móvil si detecta agua.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Nos mandas fotos', desc: 'De la puerta, del canto de la cerradura, del telefonillo y del mando del aire.' },
                { paso: 2, titulo: 'Lo comprobamos en el piso', desc: 'Vemos qué admite tu puerta y tu máquina antes de cerrar el presupuesto.' },
                { paso: 3, titulo: 'Lo instalamos entre dos reservas', desc: 'Acordamos el día para no bloquearte el calendario.' },
                { paso: 4, titulo: 'Lo llevas desde el móvil', desc: 'Te enseñamos a cambiar el código y a mirar el estado del piso.' }
            ],
            beneficios: [
                { numero: 'Código', label: 'El huésped entra sin llaves' },
                { numero: 'Móvil', label: 'Clima y luces desde él' },
                { numero: 'Aviso', label: 'Si hay una fuga de agua' },
                { numero: 'Zaragoza', label: 'Lo mantenemos desde aquí' }
            ],
            seo: {
                title: 'Cerraduras y domótica para pisos turísticos en Zaragoza | Civitec Domótica',
                description: 'Tus huéspedes entran con su código, sin entregar llaves. Clima, luces y avisos de fuga desde el móvil. Lo instalamos y mantenemos en Zaragoza.',
                keywords: 'cerradura con código piso turístico, domótica apartamentos turísticos, check in sin llaves, cerradura electrónica airbnb, domótica vivienda turística zaragoza'
            },
            faqs: [
                { pregunta: '¿Hay que cambiar la puerta o la cerradura?', respuesta: 'Depende del bombín y de la puerta. Lo vemos en las fotos y lo confirmamos en el piso.' },
                { pregunta: '¿Y la puerta del portal?', respuesta: 'Depende del telefonillo del edificio. Algunos permiten abrir en remoto y otros no. Lo comprobamos antes.' },
                { pregunta: '¿Qué pasa si se va internet o se acaba la pila?', respuesta: 'Depende del modelo de cerradura. Te explicamos cómo se comporta el tuyo y siempre conviene tener una segunda forma de entrar.' },
                { pregunta: '¿El código se manda solo con cada reserva de Airbnb o Booking?', respuesta: 'No lo damos por hecho: depende de la cerradura y del programa con el que gestiones las reservas. El registro de viajeros sigue siendo cosa tuya o de tu gestora.' },
                { pregunta: '¿Puedo poner cámaras?', respuesta: 'Dentro del piso, no: Airbnb las prohíbe. Fuera, con las condiciones que pone Airbnb, y si el piso está en una comunidad hay que contar con los vecinos.' },
                { pregunta: '¿Sirve para alquilar por habitaciones?', respuesta: 'Se puede plantear, con un código por habitación. Lo vemos con las puertas delante.' }
            ],
            apartados: [
                {
                    titulo: 'Cámaras en un piso turístico',
                    parrafos: [
                        'Airbnb no permite cámaras en el interior del alojamiento. Las exteriores las admite con condiciones, que conviene leer en su centro de ayuda antes de instalar nada.'
                    ],
                    fuentes: [AIRBNB_CAMARAS]
                }
            ],
            relacionados: [
                { texto: 'Hoteles y hostales', ruta: '/empresas/hoteles' },
                { texto: 'Cerradura inteligente para casa', ruta: '/domotica/cerradura-inteligente' },
                { texto: 'Control de acceso con código o tarjeta', ruta: '/empresas/control-acceso' },
                { texto: 'Aviso de fugas de agua', ruta: '/domotica/control-fugas' }
            ],
            waTexto: 'la domótica para un piso turístico',
            ofertaSchema: 'Presupuesto gratuito después de ver tu puerta, tu telefonillo y tu clima.'
        },
        {
            slug: 'hoteles',
            nombre: 'Hoteles y hostales',
            seoTitle: 'Domótica para hoteles y hostales en Zaragoza',
            icon: 'fa-hotel',
            colorClass: 'morado',
            heroSubtitulo: 'El aire se apaga cuando no hay nadie, el huésped que llega tarde entra con su código y tú lo ves todo desde el móvil.',
            introParrafo: 'En un hotel pequeño, la misma persona lleva la recepción, las averías y la factura de la luz. Instalamos el control del clima por habitación, la entrada con código y los avisos, y lo mantenemos desde Zaragoza.',
            painPoints: [
                { icon: 'fa-fan', titulo: 'Habitaciones vacías con el aire puesto', desc: 'El huésped sale por la mañana y la máquina sigue hasta que alguien pasa.' },
                { icon: 'fa-wind', titulo: 'La ventana abierta y el clima funcionando', desc: 'Calientas o enfrías la calle sin saberlo.' },
                { icon: 'fa-user-clock', titulo: 'Alguien tiene que esperar al que llega tarde', desc: 'Una llegada de madrugada obliga a tener a una persona en recepción.' }
            ],
            solucionIntro: 'Visitamos el hotel y vemos qué máquinas de clima y qué puertas tienes. A partir de ahí proponemos por dónde empezar.',
            dispositivos: [
                { icon: 'fa-temperature-half', nombre: 'Control del clima por habitación', desc: 'Ves y cambias la temperatura de cada habitación desde un solo sitio.' },
                { icon: 'fa-door-open', nombre: 'Sensor de ventana y de presencia', desc: 'El clima se para con la ventana abierta o cuando la habitación lleva un rato vacía.' },
                { icon: 'fa-keyboard', nombre: 'Entrada con código', desc: 'El huésped que llega fuera de horario entra con un código que le das tú.' },
                { icon: 'fa-chart-simple', nombre: 'Consumo por zonas y avisos', desc: 'Ves qué zona gasta y recibes un aviso si algo se queda encendido.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Visitamos el hotel', desc: 'Vemos el clima, las puertas y el cuadro eléctrico.' },
                { paso: 2, titulo: 'Empezamos por unas pocas habitaciones', desc: 'Para comprobar que encaja con tus máquinas antes de seguir.' },
                { paso: 3, titulo: 'Seguimos por fases', desc: 'Sin cerrar el hotel: se trabaja en las habitaciones libres.' },
                { paso: 4, titulo: 'Lo dejamos en marcha y lo mantenemos', desc: 'Con un manual para quien lleve la recepción.' }
            ],
            beneficios: [
                { numero: 'Por habitación', label: 'El clima se controla una a una' },
                { numero: 'Ventana', label: 'Si se abre, el clima se para' },
                { numero: 'Código', label: 'Para el que llega tarde' },
                { numero: 'Avisos', label: 'Al móvil de quien lleva el hotel' }
            ],
            seo: {
                title: 'Domótica para hoteles y hostales en Zaragoza | Civitec Domótica',
                description: 'Clima que se apaga si la habitación está vacía o la ventana abierta y entrada de noche con código. Instalación y mantenimiento en Zaragoza.',
                keywords: 'domótica hoteles zaragoza, domótica hostales, control clima habitación hotel, sensor ventana aire acondicionado hotel, entrada con código hostal'
            },
            faqs: [
                { pregunta: '¿Compensa en un hostal pequeño?', respuesta: 'Depende de cuántas habitaciones tengas y de cómo sea tu clima. Por eso empezamos por unas pocas habitaciones y medimos antes de seguir.' },
                { pregunta: '¿Hay que cerrar el hotel para instalarlo?', respuesta: 'No. Se hace por fases, en las habitaciones que están libres.' },
                { pregunta: '¿El sensor apaga el aire si el huésped está durmiendo?', respuesta: 'Se ajusta para que no pase: de noche manda el huésped y el apagado por ausencia solo actúa de día. Lo probamos en las primeras habitaciones.' },
                { pregunta: 'Ya tengo tarjetero en las habitaciones, ¿sirve?', respuesta: 'El tarjetero corta la luz, pero muchas veces no el clima. Vemos qué controla el tuyo y qué añade el sensor.' },
                { pregunta: '¿Puede entrar un huésped de noche sin recepción?', respuesta: 'Sí, con un código en la puerta. El registro de viajeros sigue siendo cosa del hotel.' }
            ],
            relacionados: [
                { texto: 'Apartamentos turísticos', ruta: '/empresas/apartamentos' },
                { texto: 'Bares y restaurantes', ruta: '/empresas/hosteleria' },
                { texto: 'Cámaras de seguridad para negocios', ruta: '/empresas/alarmas-camaras' }
            ],
            waTexto: 'la domótica para un hotel o un hostal',
            ofertaSchema: 'Presupuesto gratuito cuando hemos visto el hotel.'
        },
        {
            slug: 'gimnasios',
            nombre: 'Gimnasios',
            seoTitle: 'Control de acceso y cámaras para gimnasios en Zaragoza',
            icon: 'fa-dumbbell',
            colorClass: 'verde',
            heroSubtitulo: 'Tus socios entran con su código aunque no haya nadie en recepción. Tú das y quitas accesos desde el móvil.',
            introParrafo: 'En un gimnasio pequeño, tener a alguien en la puerta todo el horario obliga a pagar muchas horas de recepción. Un teclado en la entrada da a cada socio su código y te deja quitárselo cuando se da de baja. Es el mismo tipo de acceso que ya funciona en un centro de trasteros sin personal.',
            painPoints: [
                { icon: 'fa-user-clock', titulo: 'Alguien en la puerta a todas horas', desc: 'Abrir más horas significa pagar más horas de recepción.' },
                { icon: 'fa-key', titulo: 'Se da de baja y sigue teniendo llave', desc: 'O un llavero que ha pasado por varias manos.' },
                { icon: 'fa-lightbulb', titulo: 'Luces y clima con la sala vacía', desc: 'Todo encendido aunque no haya nadie entrenando.' }
            ],
            solucionIntro: 'Vemos la puerta, la recepción y las salas. Te decimos qué se puede hacer con tu puerta antes de dar precio.',
            dispositivos: [
                { icon: 'fa-keyboard', nombre: 'Acceso con código por socio', desc: 'Lo das de alta o de baja desde el móvil.' },
                { icon: 'fa-list-check', nombre: 'Registro de entradas', desc: 'Ves quién ha entrado y a qué hora.' },
                { icon: 'fa-video', nombre: 'Cámaras con grabación en tu local', desc: 'En la entrada y en las zonas de paso. Nunca en vestuarios ni aseos.' },
                { icon: 'fa-lightbulb', nombre: 'Luces y clima por horario', desc: 'Se encienden y se apagan con el horario del gimnasio.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Vemos el gimnasio', desc: 'La puerta, la cerradura y dónde irían las cámaras.' },
                { paso: 2, titulo: 'Presupuesto cerrado', desc: 'Por escrito y por partidas.' },
                { paso: 3, titulo: 'Instalamos y damos de alta', desc: 'Dejamos creados los primeros códigos y te enseñamos a dar los siguientes.' },
                { paso: 4, titulo: 'Lo llevas desde el móvil', desc: 'Altas, bajas, registro y cámaras.' }
            ],
            beneficios: [
                { numero: 'Código', label: 'Uno por socio' },
                { numero: 'Móvil', label: 'Altas y bajas sin estar allí' },
                { numero: 'En tu local', label: 'Ahí se graba' },
                { numero: 'Sin huella', label: 'Ni reconocimiento facial' }
            ],
            apartados: [
                {
                    titulo: 'Entrar sin huella ni reconocimiento facial',
                    parrafos: [
                        'La huella y la cara son datos biométricos, que la normativa de protección de datos trata como categoría especial. Quien los usa para controlar la entrada tiene que justificar que es necesario y que no hay otra forma con menos riesgo. Un código resuelve lo mismo sin ese problema.'
                    ],
                    fuentes: [AEPD_BIOMETRIA]
                },
                {
                    titulo: 'Abrir sin nadie en recepción',
                    parrafos: [
                        'El control de acceso lo permite, pero que puedas abrir sin personal depende también de tu licencia, del plan de evacuación y de tu seguro. Eso lo tienes que confirmar tú antes de cambiar el horario.'
                    ]
                }
            ],
            seo: {
                title: 'Control de acceso para gimnasios en Zaragoza | Civitec Domótica',
                description: 'Tus socios entran con su código aunque no haya nadie en recepción. Das y quitas accesos desde el móvil y ves quién ha entrado. Lo instalamos en Zaragoza.',
                keywords: 'control de acceso gimnasio, gimnasio sin recepción, acceso con código gimnasio, cámaras gimnasio, domótica gimnasios zaragoza'
            },
            faqs: [
                { pregunta: '¿Puedo abrir el gimnasio sin nadie en recepción?', respuesta: 'El acceso con código lo permite. Que puedas hacerlo depende también de tu licencia, del plan de evacuación y de tu seguro.' },
                { pregunta: '¿Puedo quitar el acceso a quien deja de pagar?', respuesta: 'Sí. Das de baja su código desde el móvil y deja de abrir.' },
                { pregunta: '¿Ponéis acceso con huella?', respuesta: 'No lo recomendamos. La huella es un dato biométrico y quien la usa tiene que justificar que es necesaria y que no hay una alternativa con menos riesgo.' },
                { pregunta: '¿Dónde puedo poner cámaras?', respuesta: 'En la entrada y en las zonas de paso, con un cartel visible. En vestuarios y aseos, no. Las imágenes se borran en un mes como máximo.' },
                { pregunta: '¿Hace falta un torno?', respuesta: 'Depende de lo que quieras evitar. Un código no impide que dos personas entren juntas; si eso te preocupa, lo vemos con la puerta delante.' },
                { pregunta: '¿Hay que cerrar para instalarlo?', respuesta: 'Buscamos las horas de menos gente y lo acordamos contigo.' }
            ],
            relacionados: [
                { texto: 'Control de acceso con código o tarjeta', ruta: '/empresas/control-acceso' },
                { texto: 'Trasteros', ruta: '/empresas/trasteros' },
                { texto: 'Cámaras de seguridad para negocios', ruta: '/empresas/alarmas-camaras' }
            ],
            caso: { titulo: 'Trasteros de alquiler sin repartir llaves', ancla: 'trasteros-con-codigo', etiqueta: 'Caso parecido' },
            waTexto: 'el control de acceso para un gimnasio'
        },
        {
            slug: 'clinicas',
            nombre: 'Clínicas y consultas',
            seoTitle: 'Domótica para clínicas y consultas en Zaragoza',
            icon: 'fa-stethoscope',
            colorClass: 'cian',
            heroSubtitulo: 'Quién entra en cada sala, qué temperatura hace y qué graban las cámaras, con un solo instalador.',
            introParrafo: 'En una clínica no todo el mundo tiene que poder entrar en todas partes, y no en todas partes se puede poner una cámara. Instalamos las puertas con código, el clima por sala cuando la instalación lo permite y las cámaras donde sí se pueden poner.',
            painPoints: [
                { icon: 'fa-key', titulo: 'La misma llave abre todo', desc: 'El almacén, el despacho y la sala de equipos se abren con la llave de la entrada.' },
                { icon: 'fa-temperature-half', titulo: 'Una sala fría y otra con calor', desc: 'Un solo termostato para consultas que no se usan igual.' },
                { icon: 'fa-video', titulo: 'Dudas con las cámaras', desc: 'No está claro dónde se pueden poner y dónde no.' }
            ],
            solucionIntro: 'Vemos la clínica con el plano delante: qué puertas hay que controlar, cómo está montado el clima y qué zonas admiten cámara.',
            dispositivos: [
                { icon: 'fa-keyboard', nombre: 'Puertas con código', desc: 'Cada código abre solo las puertas que tú decidas. Se da y se quita desde el móvil.' },
                { icon: 'fa-video', nombre: 'Cámaras donde toca', desc: 'En la entrada, la recepción y los pasillos, por seguridad y con cartel. En gabinetes, vestuarios y aseos, no.' },
                { icon: 'fa-hard-drive', nombre: 'Grabación en la clínica', desc: 'Las imágenes se guardan en un equipo dentro de la clínica.' },
                { icon: 'fa-temperature-half', nombre: 'Clima por sala', desc: 'Si la instalación lo permite, cada consulta con su temperatura y su horario.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Vemos la clínica', desc: 'Puertas, clima y zonas donde irían las cámaras.' },
                { paso: 2, titulo: 'Presupuesto cerrado', desc: 'Por escrito y por partidas.' },
                { paso: 3, titulo: 'Instalamos fuera de consulta', desc: 'Acordamos los días para no interrumpir a los pacientes.' },
                { paso: 4, titulo: 'Te quedas con las claves y el manual', desc: 'Y te enseñamos a dar y quitar códigos.' }
            ],
            beneficios: [
                { numero: 'Por puerta', label: 'Cada código abre lo que tú decidas' },
                { numero: 'Por sala', label: 'La temperatura, si la instalación lo permite' },
                { numero: 'En la clínica', label: 'Ahí se guardan las grabaciones' },
                { numero: 'Móvil', label: 'Altas y bajas de códigos' }
            ],
            seo: {
                title: 'Control de acceso y clima para clínicas en Zaragoza | Civitec Domótica',
                description: 'Puertas que solo abre quien debe, temperatura distinta en cada consulta y cámaras donde sí se pueden poner. Lo instalamos en Zaragoza.',
                keywords: 'domótica clínicas zaragoza, control de acceso clínica, cámaras en clínica dental, climatización consultas, domótica consultas médicas'
            },
            faqs: [
                { pregunta: '¿Puedo poner cámaras en la clínica?', respuesta: 'En la entrada, la recepción y los pasillos, por seguridad, con un cartel visible e informando antes a los trabajadores. Las imágenes se borran en un mes como máximo.' },
                { pregunta: '¿Y dentro del gabinete o de la consulta?', respuesta: 'No las ponemos ahí.' },
                { pregunta: '¿Puede cada persona abrir solo algunas puertas?', respuesta: 'Sí. Al dar de alta un código decides qué puertas abre.' },
                { pregunta: '¿Se puede tener una temperatura distinta en cada sala?', respuesta: 'Depende de cómo esté montado el clima. Lo vemos en la visita y te decimos hasta dónde se puede llegar con tu instalación.' },
                { pregunta: '¿Hay que cerrar para instalarlo?', respuesta: 'Lo hacemos fuera del horario de consulta.' }
            ],
            apartados: [
                {
                    titulo: 'Cámaras en una clínica: lo que pide la ley',
                    parrafos: [
                        'La ley no admite cámaras en vestuarios, aseos ni zonas de descanso del personal, exige informar antes a los trabajadores y obliga a colocar un cartel visible. Las imágenes se borran en un mes como máximo, salvo que sirvan para probar un delito o un daño.'
                    ],
                    fuentes: [BOE_LOPD]
                }
            ],
            relacionados: [
                { texto: 'Control de acceso con código o tarjeta', ruta: '/empresas/control-acceso' },
                { texto: 'Cámaras de seguridad para negocios', ruta: '/empresas/alarmas-camaras' },
                { texto: 'Naves, talleres y oficinas', ruta: '/empresas/oficinas' }
            ],
            waTexto: 'la domótica para una clínica'
        },
        {
            slug: 'oficinas',
            nombre: 'Naves, talleres y oficinas',
            seoTitle: 'Domótica para naves, talleres y oficinas en Zaragoza',
            icon: 'fa-industry',
            colorClass: 'gris',
            heroSubtitulo: 'Cada persona entra con su tarjeta, las cámaras se ven desde el móvil y la alarma se arma sola al cerrar.',
            introParrafo: 'En una nave o en un taller entra y sale mucha gente, y el último que cierra no siempre se acuerda de todo. Dejamos el acceso, las cámaras y la alarma en un mismo sistema, como en el taller industrial que enseñamos más abajo.',
            painPoints: [
                { icon: 'fa-key', titulo: 'Demasiadas llaves repartidas', desc: 'Nadie sabe ya cuántas copias hay ni quién las tiene.' },
                { icon: 'fa-bell-slash', titulo: 'La alarma que nadie conecta', desc: 'Si armarla depende de que el último se acuerde, hay noches que se queda sin poner.' },
                { icon: 'fa-warehouse', titulo: 'Una nave grande y rincones sin ver', desc: 'Con cámaras fijas siempre queda una zona fuera de la imagen.' }
            ],
            solucionIntro: 'Vemos la nave, las puertas y el cuadro. La entrada con tarjeta, las cámaras y la alarma ya las tenemos montadas en un taller industrial.',
            dispositivos: [
                { icon: 'fa-id-card', nombre: 'Tarjeta para entrar', desc: 'Una por persona. Si se pierde o alguien se va, se da de baja y deja de abrir.' },
                { icon: 'fa-video', nombre: 'Cámaras motorizadas', desc: 'Se mueven desde el móvil para mirar donde haga falta.' },
                { icon: 'fa-shield-halved', nombre: 'Alarma que se arma sola', desc: 'Se conecta por horario, sin depender de que alguien se acuerde. El aviso te llega al móvil; no va a una central.' },
                { icon: 'fa-clock', nombre: 'Luces y clima por horario', desc: 'Si los quieres, también se añaden: se apagan solos al terminar la jornada.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Vemos la nave', desc: 'Puertas, cuadro eléctrico y zonas que quieres ver.' },
                { paso: 2, titulo: 'Presupuesto cerrado', desc: 'Por escrito y por partidas.' },
                { paso: 3, titulo: 'Instalamos sin parar el trabajo', desc: 'Acordamos los días y las zonas.' },
                { paso: 4, titulo: 'Te quedas con las claves y el manual', desc: 'Y te enseñamos a dar y quitar tarjetas.' }
            ],
            beneficios: [
                { numero: 'Tarjeta', label: 'Una por persona' },
                { numero: 'Sola', label: 'La alarma se arma por horario' },
                { numero: 'Móvil', label: 'Mueves y miras las cámaras' },
                { numero: 'Por horario', label: 'Luces y clima' }
            ],
            seo: {
                title: 'Domótica para naves, talleres y oficinas en Zaragoza | Civitec Domótica',
                description: 'Tarjeta para entrar, cámaras que se mueven desde el móvil y una alarma que se arma sola al cerrar. Para naves, talleres y oficinas en Zaragoza.',
                keywords: 'domótica naves industriales, alarma para nave industrial, cámaras para taller, control de acceso oficina, domótica oficinas zaragoza, cámaras nave industrial zaragoza'
            },
            faqs: [
                { pregunta: '¿La alarma está conectada a una central?', respuesta: 'No. Te avisa a ti y a quien tú digas. Si tu seguro te exige una alarma conectada a central, eso lo contrata una empresa de seguridad.' },
                { pregunta: '¿La alarma se puede armar sola?', respuesta: 'Sí, por horario. Así la hemos dejado en un taller industrial.' },
                { pregunta: '¿Puedo poner cámaras donde trabaja la plantilla?', respuesta: 'Por seguridad, sí, informando antes a los trabajadores de forma expresa y clara y con un cartel visible. En vestuarios, aseos y comedores, no.' },
                { pregunta: '¿Podéis aprovechar las cámaras que ya tengo?', respuesta: 'A veces. Mándanos fotos de los equipos y de sus etiquetas y te decimos cuáles sirven.' },
                { pregunta: '¿Hay que parar el trabajo para instalarlo?', respuesta: 'No. Lo organizamos por zonas y por días.' }
            ],
            apartados: [
                {
                    titulo: 'Cámaras donde hay trabajadores',
                    parrafos: [
                        'La ley permite usar cámaras para la seguridad del centro de trabajo si antes se informa a los trabajadores de forma expresa, clara y concisa. No admite cámaras en vestuarios, aseos, comedores ni zonas de descanso.'
                    ],
                    fuentes: [BOE_LOPD]
                }
            ],
            caso: { titulo: 'Accesos, cámaras y alarma en un taller industrial', ancla: 'taller-ia-carga-zaragoza' },
            relacionados: [
                { texto: 'Control de acceso con código o tarjeta', ruta: '/empresas/control-acceso' },
                { texto: 'Cámaras de seguridad para negocios', ruta: '/empresas/alarmas-camaras' },
                { texto: 'Instalación KNX para edificios', ruta: '/knx-zaragoza' }
            ],
            waTexto: 'la domótica para una nave, un taller o una oficina'
        }
    ];

    getAll(): EmpresaSegmento[] {
        return this.segmentos;
    }

    getBySlug(slug: string): EmpresaSegmento | undefined {
        return this.segmentos.find(s => s.slug === slug);
    }
}
