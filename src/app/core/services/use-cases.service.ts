import { Injectable } from '@angular/core';
import { UseCase } from '../models/use-case.model';

/**
 * Páginas de /domotica/<slug>. Una página por intención de búsqueda, no por palabra clave.
 * Regla de contenido: solo se afirma lo que está instalado y comprobado. Lo que no hemos hecho
 * se dice que no lo hemos hecho. Sin cifras de ahorro, sin plazos y sin garantías sin respaldo.
 */
const BOE_LOPD = { texto: 'Ley Orgánica 3/2018 de Protección de Datos, artículo 22 (BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673' };
const NUKI_COMPAT = { texto: 'Guía de compatibilidad de una cerradura motorizada (Nuki, fabricante)', url: 'https://nuki.io/es-es/productos/detalles-del-producto/smart-lock-pro-guia-de-compatibilidad' };
const AEPD_VIDEO = { texto: 'Guía sobre el uso de videocámaras para seguridad (Agencia Española de Protección de Datos)', url: 'https://www.aepd.es/guias/guia-videovigilancia.pdf' };

@Injectable({
    providedIn: 'root'
})
export class UseCasesService {

    private useCases: UseCase[] = [
        {
            id: '6',
            slug: 'persianas-automaticas',
            titulo: 'Persianas automáticas',
            h1: 'Persianas motorizadas y automáticas, desde el móvil',
            subtitulo: 'Si tus persianas ya tienen motor, les añadimos el control: por horario, desde el móvil o todas a la vez.',
            seoTitle: 'Persianas motorizadas y automáticas en Zaragoza | Civitec Domótica',
            metaDescription: 'Automatizamos persianas con motor en Zaragoza: por horario, desde el móvil o todas a la vez. ¿Aún son de cinta? Te decimos qué motor pedir para no pagar dos veces.',
            seoKeywords: 'motorizar persianas, motor persiana, persianas motorizadas zaragoza, automatizar persianas, persianas automáticas zaragoza, domotizar persianas eléctricas, persianas con el móvil, módulo para persianas, persianas inteligentes',
            descripcion: 'Las persianas que ya tienen motor suben y bajan por horario, desde el móvil o todas a la vez.',
            descripcionDetallada: 'Una persiana eléctrica se maneja con su pulsador y nada más. Con un módulo en la caja de ese pulsador, la misma persiana pasa a obedecer también a un horario, al móvil y a un botón que las baja todas. El pulsador de la pared sigue funcionando igual.',
            imagen: '/assets/images/usecase-blinds.webp',
            icono: 'fa-window-maximize',
            categoria: 'Confort',
            beneficios: [
                { texto: 'Suben y bajan solas a la hora que marques', icono: 'fa-clock' },
                { texto: 'Todas a la vez con un botón, al salir o al acostarte', icono: 'fa-layer-group' },
                { texto: 'Desde el móvil, también cuando no estás en casa', icono: 'fa-mobile-screen' },
                { texto: 'El pulsador de la pared sigue funcionando', icono: 'fa-hand-pointer' }
            ],
            apartados: [
                {
                    titulo: 'Domotizar persianas que ya tienen motor',
                    parrafos: [
                        'Es el caso sencillo y el que tenemos hecho en varias viviendas. Se coloca un módulo en la caja del pulsador y la persiana queda conectada. Que quepa depende del hueco de la caja: lo vemos en una foto antes de darte precio.'
                    ]
                },
                {
                    titulo: 'Si tu persiana es de cinta o de manivela',
                    parrafos: [
                        'Primero hay que ponerle motor. Eso lo hace un persianista de confianza con el que trabajamos, y después nosotros le añadimos el control.',
                        'Si nos escribes antes de encargar el motor, te decimos qué pedir para que después se pueda automatizar sin volver a abrir la pared.'
                    ]
                },
                {
                    titulo: 'Qué motor de persiana pedir si luego la quieres automatizar',
                    parrafos: [
                        'Para nuestro módulo, el caso sencillo es un motor con cable y pulsador en la pared, con un hilo para subir y otro para bajar. Pide también que llegue el neutro a la caja del pulsador y que la caja sea honda, para que quepa el módulo.',
                        'Un motor que solo va con su mando, o con el wifi de su propia marca, depende de lo que esa marca deje conectar. Antes de comprarlo, mándanos el modelo.'
                    ]
                },
                {
                    titulo: 'Persianas con mando, como las de Somfy',
                    parrafos: [
                        'Las persianas que van por radio con su propio mando dependen de la marca. Con Somfy se hace a través de su central TaHoma, que estamos probando en una instalación. Dinos marca y modelo y te decimos qué se puede hacer.'
                    ]
                },
                {
                    titulo: 'Lo que no prometemos',
                    parrafos: [
                        'Que las persianas sigan solas al sol a lo largo del día no lo tenemos instalado. Horarios, escenas y control desde el móvil, sí.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Se puede automatizar una persiana que ya es eléctrica?', respuesta: 'Sí. Se le añade un módulo en la caja del pulsador y queda por horario y en el móvil.' },
                { pregunta: '¿Y una persiana manual, de cinta?', respuesta: 'Primero hay que motorizarla, y eso lo hace un persianista de confianza con el que trabajamos. Después le añadimos el control.' },
                { pregunta: '¿Ponéis vosotros el motor?', respuesta: 'Lo pone un persianista de confianza con el que trabajamos. Si ya tienes el tuyo, te decimos qué motor pedir. Después ponemos nosotros el control.' },
                { pregunta: '¿Se pueden mover con la voz o con Alexa?', respuesta: 'Sí, una vez que la persiana tiene motor y control. Dinos qué altavoz tienes y lo miramos.' },
                { pregunta: '¿Hay que hacer obra?', respuesta: 'El módulo va dentro de la caja del pulsador. Depende del hueco que haya: lo vemos en una foto.' },
                { pregunta: '¿Puedo bajarlas todas a la vez?', respuesta: 'Sí, con un botón en el móvil o en la pared, o a una hora fija.' },
                { pregunta: '¿Siguen funcionando si se va internet?', respuesta: 'El pulsador de la pared sigue subiendo y bajando la persiana. Lo que no puedes hacer hasta que vuelva es moverlas desde fuera de casa.' },
                { pregunta: '¿Cuánto cuesta por persiana?', respuesta: 'Depende del número de persianas y de cómo estén las cajas. Te damos un presupuesto cerrado después de ver fotos.' }
            ],
            caso: { titulo: 'Persianas y suelo radiante en una sola central Yubii', slug: 'persianas-y-suelo-radiante' },
            relacionados: [
                { texto: 'Calefacción desde el móvil', ruta: '/domotica/climatizacion-inteligente' },
                { texto: 'Luces, escenas y voz', ruta: '/domotica/confort' },
                { texto: 'Yubii Home', ruta: '/domotica/yubii-home' },
                { texto: 'La persiana de tu tienda o local', ruta: '/empresas/comercio' }
            ],
            waTexto: 'automatizar las persianas'
        },
        {
            id: '5',
            slug: 'climatizacion-inteligente',
            titulo: 'Calefacción desde el móvil',
            h1: 'Termostato wifi: controla la calefacción desde el móvil',
            subtitulo: 'Un termostato conectado y un cabezal en cada radiador: cada habitación con su temperatura.',
            seoTitle: 'Termostato wifi en Zaragoza: calefacción desde el móvil | Civitec',
            metaDescription: 'Instalamos tu termostato wifi en Zaragoza: controla la caldera desde el móvil y pon una temperatura en cada habitación. Antes comprobamos que sirve para tu caldera.',
            seoKeywords: 'termostato wifi, termostato wifi caldera, termostato inteligente zaragoza, controlar calefacción desde el móvil, calefacción por zonas, cabezales termostáticos inteligentes, encender calefacción a distancia, domótica calefacción',
            descripcion: 'La caldera y los radiadores se manejan desde el móvil, con una temperatura en cada habitación.',
            descripcionDetallada: 'Si en tu casa la calefacción es todo o nada, estás calentando habitaciones que no usas. Con un termostato conectado y un cabezal en cada radiador, cada habitación tiene su temperatura.',
            imagen: '/assets/images/usecase-climate.webp',
            icono: 'fa-temperature-high',
            categoria: 'Ahorro',
            beneficios: [
                { texto: 'Ves y cambias la temperatura desde el móvil', icono: 'fa-mobile-screen' },
                { texto: 'Cada habitación con su temperatura y su horario', icono: 'fa-door-open' },
                { texto: 'Un botón para cuando te vas de casa', icono: 'fa-power-off' },
                { texto: 'El termostato de la pared sigue mandando a mano', icono: 'fa-hand-pointer' }
            ],
            apartados: [
                {
                    titulo: 'Qué termostato wifi sirve para tu caldera',
                    parrafos: [
                        'No todos sirven para todas. Depende de cómo le pide calor el termostato a la caldera: por cable, sin cables con un receptor, o con el sistema propio de la marca.',
                        'Haz una foto del termostato que tienes, otra de los cables que lleva detrás si ya está suelto, y otra de la placa de la caldera. Con eso te decimos cuál va antes de que compres nada. No hace falta que abras la caldera.'
                    ]
                },
                {
                    titulo: '¿Basta con el termostato o hacen falta cabezales?',
                    parrafos: [
                        'Con solo el termostato enciendes, apagas y pones horarios desde el móvil, pero toda la casa va a la vez. Si quieres los dormitorios a una temperatura y el salón a otra, hace falta además un cabezal en cada radiador. Se puede empezar por el termostato y añadir los cabezales después, si eliges un sistema que los tenga.'
                    ]
                },
                {
                    titulo: 'Enciende la calefacción antes de llegar',
                    parrafos: [
                        'Ves la temperatura de casa y la cambias desde el móvil, y tienes un botón para cuando te vas. En una casa de pueblo también, siempre que allí haya internet.'
                    ]
                },
                {
                    titulo: 'Una temperatura en cada habitación',
                    parrafos: [
                        'El termostato manda sobre la caldera y cada cabezal abre o cierra su radiador. Los horarios los pones tú y los cambias cuando quieras.'
                    ]
                },
                {
                    titulo: 'Qué miramos antes de darte precio',
                    parrafos: [
                        'La caldera, el termostato que tienes y la llave de cada radiador. Si la llave es manual, un fontanero tiene que cambiarla antes, y esa partida va aparte. Con una foto de cada cosa sabemos qué hace falta.'
                    ]
                },
                {
                    titulo: 'Si se va internet, la casa sigue calentando',
                    parrafos: [
                        'El programa queda guardado en casa. Y el termostato de la pared se sigue pudiendo manejar a mano.'
                    ]
                },
                {
                    titulo: 'Suelo radiante, aire y aerotermia',
                    parrafos: [
                        'Depende de la marca y del modelo. No instalamos la máquina: instalamos el control. Dinos qué equipo tienes y te contestamos con su documentación delante.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Y si mi calefacción es central o comunitaria?', respuesta: 'Ahí no mandas sobre la caldera, así que un termostato de caldera no sirve. Según la instalación se puede actuar en los radiadores de tu piso. Mándanos una foto de uno.' },
                { pregunta: '¿Sirve con una caldera de gasóleo o de gas?', respuesta: 'Lo hemos montado con una de gasóleo. Para decirte si sirve la tuya necesitamos marca, modelo y una foto del termostato que tienes.' },
                { pregunta: '¿Sirven mis radiadores?', respuesta: 'Depende de la llave. Si es termostática, el cabezal se cambia sin más. Si es manual, un fontanero tiene que cambiar la llave antes.' },
                { pregunta: '¿Qué pasa si se va internet?', respuesta: 'La casa sigue calentando con el programa que tenía. Lo que no puedes hacer hasta que vuelva es cambiarlo desde fuera.' },
                { pregunta: 'Tengo una habitación que no calienta, ¿esto lo arregla?', respuesta: 'No siempre. Si el radiador no recibe agua caliente, el problema es de la instalación y un cabezal no lo resuelve.' },
                { pregunta: '¿Podéis controlar mi aerotermia?', respuesta: 'Depende del modelo: unas se integran por la red, otras necesitan cable y un conversor, y otras no se pueden integrar. Lo miramos con el modelo exacto.' },
                { pregunta: '¿Cuánto cuesta?', respuesta: 'Depende del número de radiadores y de lo que haya que cambiar. Te damos un presupuesto cerrado después de verlo.' }
            ],
            caso: { titulo: 'Calefacción por habitaciones en una casa con radiadores', slug: 'calefaccion-por-habitaciones' },
            relacionados: [
                { texto: 'Caso: los horarios no saltaban, y era el reloj', ruta: '/proyectos/calefaccion-que-no-saltaba' },
                { texto: 'Delta Dore Tydom', ruta: '/domotica/delta-dore-tydom' },
                { texto: 'Aprovechar los excedentes de las placas', ruta: '/domotica/optimizacion-solar' },
                { texto: 'Persianas automáticas', ruta: '/domotica/persianas-automaticas' },
                { texto: 'Instalación KNX', ruta: '/knx-zaragoza' }
            ],
            waTexto: 'controlar la calefacción desde el móvil'
        },
        {
            id: '2',
            slug: 'seguridad-inteligente',
            titulo: 'Alarma y cámaras para casa',
            h1: 'Alarmas para casa en Zaragoza, con el aviso en tu móvil',
            subtitulo: 'Sensores, sirena y cámaras que te avisan a ti. Sin permanencia y el equipo es tuyo.',
            seoTitle: 'Alarmas para casa en Zaragoza sin permanencia | Civitec Domótica',
            metaDescription: 'Alarma para casa en Zaragoza: sensores, sirena y cámaras que te avisan al móvil. Sin permanencia y el equipo es tuyo. No va conectada a una central receptora.',
            seoKeywords: 'alarma para casa sin permanencia, cámaras de seguridad para casa zaragoza, alarma con aviso al móvil, instalar cámaras en casa, alarma sin contrato, cámaras vigilancia vivienda',
            descripcion: 'Sensores, sirena y cámaras que te avisan al móvil. Sin permanencia: el equipo es tuyo.',
            descripcionDetallada: 'Una alarma no tiene por qué venir con un contrato. Instalamos los sensores, la sirena y las cámaras en tu casa, y el aviso te llega a ti y a quien tú digas. Tú decides qué hacer con él.',
            imagen: '/assets/images/usecase_security_chalet.png',
            icono: 'fa-shield-halved',
            categoria: 'Seguridad',
            beneficios: [
                { texto: 'Aviso al móvil si se abre una puerta o hay movimiento con la alarma puesta', icono: 'fa-bell' },
                { texto: 'Cámaras que ves desde el móvil', icono: 'fa-video' },
                { texto: 'Se arma y se desarma desde el móvil o desde la pantalla de casa', icono: 'fa-mobile-screen' },
                { texto: 'Puede aprovechar sensores que ya tengas, si son compatibles', icono: 'fa-recycle' }
            ],
            apartados: [
                {
                    titulo: 'Qué es y qué no es',
                    parrafos: [
                        'Es una alarma que te avisa a ti. No está conectada a una central receptora y no avisa a la policía: cuando salta, decides tú si llamas al 091 o al 112.',
                        'Si tu seguro te exige una alarma conectada a central, esta no te sirve para eso. Ese servicio lo prestan las empresas de seguridad, y te lo diremos antes de venderte nada.'
                    ]
                },
                {
                    titulo: 'Sin permanencia, y con mantenimiento si lo quieres',
                    parrafos: [
                        'El equipo es tuyo desde que se instala y no firmas un contrato que te ate. Aparte, y solo si lo quieres, hay un mantenimiento con el que vigilamos que todo siga funcionando.'
                    ]
                },
                {
                    titulo: 'Cámaras en casa: qué se puede grabar',
                    parrafos: [
                        'La ley de protección de datos no se aplica a las cámaras que solo captan el interior de tu propia casa. Si la cámara mira hacia fuera, de la calle solo se puede captar lo imprescindible, y las zonas comunes de una comunidad necesitan el acuerdo de la junta de propietarios.'
                    ],
                    fuentes: [BOE_LOPD, AEPD_VIDEO]
                }
            ],
            faqs: [
                { pregunta: '¿La alarma avisa a la policía?', respuesta: 'No. Te avisa a ti y a quien tú digas, y tú decides si llamas. La alarma conectada a una central receptora es otro servicio, que prestan las empresas de seguridad.' },
                { pregunta: '¿Tiene permanencia o cuota obligatoria?', respuesta: 'No tiene permanencia y el equipo es tuyo. El mantenimiento es aparte y opcional.' },
                { pregunta: '¿Funciona si se va internet?', respuesta: 'El aviso al móvil necesita internet: si se corta, no te llega hasta que vuelve. Cómo se comporta el resto lo vemos con tu instalación delante.' },
                { pregunta: '¿Sirven los sensores de mi alarma antigua?', respuesta: 'A veces. Mándanos fotos de los sensores y de sus etiquetas y te decimos cuáles se pueden aprovechar.' },
                { pregunta: '¿Puedo poner una cámara que enfoque a la calle?', respuesta: 'De la calle solo se puede captar lo imprescindible para vigilar tu entrada. Lo tenemos en cuenta al decidir dónde va cada cámara.' },
                { pregunta: '¿Cuánto cuesta?', respuesta: 'Depende de la casa y del número de sensores y cámaras. El presupuesto es gratuito y cerrado.' }
            ],
            caso: { titulo: 'Una alarma que se entiende de un vistazo', slug: 'alarma-en-el-movil', etiqueta: 'Nuestro panel' },
            relacionados: [
                { texto: '¿Es para un negocio? Cámaras de seguridad y CCTV para locales', ruta: '/empresas/alarmas-camaras' },
                { texto: 'Alarmas para negocios y tiendas', ruta: '/empresas/comercio' },
                { texto: 'Cámaras para comunidades y garajes', ruta: '/empresas/comunidades' },
                { texto: 'Cerradura inteligente para tu puerta', ruta: '/domotica/cerradura-inteligente' },
                { texto: 'Aviso de fugas de agua', ruta: '/domotica/control-fugas' },
                { texto: 'Abrir el garaje con el móvil', ruta: '/domotica/abrir-garaje-movil' }
            ],
            waTexto: 'una alarma o cámaras para mi casa'
        },
        {
            id: '16',
            slug: 'cerradura-inteligente',
            titulo: 'Cerradura inteligente',
            h1: 'Cerradura inteligente para abrir tu puerta sin llaves',
            subtitulo: 'Abres con el móvil o con un código. Primero miramos tu puerta, porque no todas sirven.',
            seoTitle: 'Cerradura inteligente en Zaragoza: instalación | Civitec Domótica',
            metaDescription: 'Cerradura inteligente en Zaragoza para abrir con el móvil o con código. Con unas fotos de tu puerta y del bombín te decimos si sirve, antes de darte precio.',
            seoKeywords: 'cerradura inteligente zaragoza, cerradura inteligente, cerradura electrónica puerta, cerradura con código, cerradura con móvil, cerradura inteligente puerta blindada',
            descripcion: 'Abres la puerta de casa con el móvil o con un código, y sabes si está cerrada.',
            descripcionDetallada: 'Muchas cerraduras inteligentes son un motor que se coloca por dentro de la puerta y gira la llave por ti. Por fuera la puerta se queda igual. Lo que decide si se puede poner es tu bombín, así que empezamos por ahí.',
            imagen: '/assets/images/video-cerradura-codigo.jpg',
            imagenCard: '/assets/images/usecase-lock-teclado.webp',
            icono: 'fa-key',
            categoria: 'Seguridad',
            beneficios: [
                { texto: 'Abres y cierras desde el móvil', icono: 'fa-mobile-screen' },
                { texto: 'Un código para quien tú digas, si pones teclado', icono: 'fa-keyboard' },
                { texto: 'Ves si la puerta está cerrada sin volver a casa', icono: 'fa-lock' },
                { texto: 'En la misma app que la alarma y las cámaras', icono: 'fa-layer-group' }
            ],
            apartados: [
                {
                    titulo: '¿Sirve para mi puerta?',
                    parrafos: [
                        'Depende del bombín, de la llave y del espacio que haya hasta el marco y la manilla. En algunos modelos el bombín tiene que poder abrirse desde fuera aunque haya una llave puesta por dentro. Si el tuyo no lo permite, se busca otro modelo o se cambia el bombín.',
                        'Mándanos una foto de la puerta por dentro, otra del bombín de lado y otra de la llave. Con eso te decimos si sirve.'
                    ],
                    fuentes: [NUKI_COMPAT]
                },
                {
                    titulo: 'Qué hacemos nosotros: instalar, configurar e integrar',
                    parrafos: [
                        'Instalamos la cerradura, la dejamos configurada con tus usuarios y tus códigos, y la conectamos con el resto de la casa.',
                        'Si ya tienes otra plataforma o una cerradura puesta, dinos marca y modelo. Miramos si se puede integrar antes de darte precio.'
                    ]
                },
                {
                    titulo: 'Puertas blindadas, acorazadas y de varios puntos',
                    parrafos: [
                        'Hay modelos con fuerza para mover cerraduras de varios puntos, pero no lo damos por hecho en ninguna puerta blindada o acorazada. Lo confirmamos con la puerta delante antes de que compres nada.'
                    ]
                },
                {
                    titulo: 'Si se acaba la pila o se va internet',
                    parrafos: [
                        'Cada modelo se comporta de una forma, y te lo explicamos antes de elegir. Nuestra norma es que siempre quede otra manera de entrar, y la más sencilla es una llave.'
                    ]
                },
                {
                    titulo: 'La puerta del portal es otra cosa',
                    parrafos: [
                        'La cerradura abre la puerta de tu casa. La del portal depende del telefonillo del edificio: algunos se pueden abrir desde el móvil y otros no.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Hay que cambiar la cerradura que tengo?', respuesta: 'Muchas veces no: el motor se coloca por dentro, sobre el bombín. En algunos casos hay que cambiar el bombín antes. Lo vemos en las fotos.' },
                { pregunta: '¿Puedo seguir usando la llave?', respuesta: 'Depende del modelo y del bombín. Elegimos uno que te deje abrir también con llave.' },
                { pregunta: '¿Puedo dar un código a la persona que limpia o a un familiar?', respuesta: 'Sí, con un modelo que lleve teclado. Cuando ya no haga falta, ese código se quita y deja de abrir.' },
                { pregunta: '¿Se puede abrir con la huella?', respuesta: 'Hay modelos con lector de huella para casa. Para un negocio no lo recomendamos: la huella es un dato biométrico y hay alternativas con menos riesgo.' },
                { pregunta: '¿Sirve para un piso turístico?', respuesta: 'Sí, y ahí conviene mirar también el telefonillo y el clima. Lo contamos en la página de apartamentos turísticos.' },
                { pregunta: '¿Cuánto cuesta?', respuesta: 'Depende del modelo, de si llevas teclado y de si hay que cambiar el bombín. Te damos un presupuesto cerrado después de ver las fotos.' }
            ],
            relacionados: [
                { texto: 'Cerraduras para apartamentos turísticos', ruta: '/empresas/apartamentos' },
                { texto: 'Control de acceso para negocios', ruta: '/empresas/control-acceso' },
                { texto: 'Alarmas para casa', ruta: '/domotica/seguridad-inteligente' },
                { texto: 'Abrir el garaje con el móvil', ruta: '/domotica/abrir-garaje-movil' }
            ],
            waTexto: 'una cerradura inteligente'
        },
        {
            id: '3',
            slug: 'confort',
            titulo: 'Luces, escenas y voz',
            h1: 'Luces, escenas y voz: la casa en un gesto',
            subtitulo: 'Los interruptores de siempre, y además el móvil, los horarios y un botón de apagar todo.',
            seoTitle: 'Luces inteligentes, escenas y control por voz | Civitec Domótica',
            metaDescription: 'Un módulo detrás del interruptor y la luz se maneja también desde el móvil, por horario o con la voz. Un botón apaga toda la casa al salir.',
            seoKeywords: 'luces inteligentes casa, domotizar luces sin cambiar interruptores, apagar todas las luces con un botón, control por voz casa, escenas de iluminación, interruptores inteligentes',
            descripcion: 'Las luces de siempre, también desde el móvil, por horario o con la voz. Y un botón que lo apaga todo al salir.',
            descripcionDetallada: 'No hace falta cambiar las lámparas ni los interruptores. Con un módulo detrás del interruptor, la luz se sigue encendiendo como siempre y además responde al móvil, a un horario, a la voz y a un botón que apaga toda la casa.',
            imagen: '/assets/images/usecase-lighting.webp',
            icono: 'fa-couch',
            categoria: 'Bienestar',
            beneficios: [
                { texto: 'Los interruptores de la pared siguen funcionando igual', icono: 'fa-toggle-on' },
                { texto: 'Un botón de apagar todo al salir de casa', icono: 'fa-power-off' },
                { texto: 'Modo viaje: la casa queda como tú decidas cuando te vas unos días', icono: 'fa-suitcase' },
                { texto: 'Enciendes y apagas con la voz', icono: 'fa-microphone' }
            ],
            apartados: [
                {
                    titulo: 'Cómo se hace sin cambiar los interruptores',
                    parrafos: [
                        'Se coloca un módulo detrás del interruptor que ya tienes. Lo hemos hecho sin tirar cable nuevo, pero que se pueda en tu casa depende del hueco de la caja y de cómo esté cableada, y eso se mira antes de dar precio.',
                        'Para un aparato suelto, como una lámpara de pie, basta un enchufe conectado.'
                    ]
                },
                {
                    titulo: 'La voz necesita internet',
                    parrafos: [
                        'El control por voz pasa por un servicio en la nube. Si se va internet, la voz no responde, pero los interruptores de la pared siguen encendiendo y apagando.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Tengo que cambiar los interruptores?', respuesta: 'No. El módulo va detrás del interruptor que ya tienes, y sigue funcionando igual.' },
                { pregunta: '¿Hay que hacer obra?', respuesta: 'Depende de la caja del interruptor y del cableado. Lo vemos en fotos antes de darte precio.' },
                { pregunta: '¿Qué pasa si se va internet?', respuesta: 'Los interruptores de la pared siguen funcionando. La voz y el control desde fuera de casa no, hasta que vuelva.' },
                { pregunta: '¿Puedo apagar toda la casa de una vez?', respuesta: 'Sí. Se deja un botón, en el móvil o en la pared, que apaga lo que tú decidas.' }
            ],
            relacionados: [
                { texto: 'Persianas automáticas', ruta: '/domotica/persianas-automaticas' },
                { texto: 'Calefacción desde el móvil', ruta: '/domotica/climatizacion-inteligente' },
                { texto: 'Civitec Home, toda la casa en una app', ruta: '/civitec-home' }
            ],
            waTexto: 'las luces y las escenas de mi casa'
        },
        {
            id: '4',
            slug: 'optimizacion-solar',
            titulo: 'Excedentes de las placas solares',
            h1: 'Que el termo y el aire usen lo que les sobra a tus placas',
            subtitulo: 'La app del inversor te enseña cuánto te sobra. Nosotros hacemos que la casa lo use.',
            seoTitle: 'Aprovecha los excedentes de tus placas solares | Civitec Domótica',
            metaDescription: 'Cuando a tus placas les sobra sol, el termo o el aire se encienden solos. Miramos tu inversor y tus aparatos antes de darte precio. Civitec Domótica, Zaragoza.',
            seoKeywords: 'aprovechar excedentes placas solares, gestor de excedentes solares, domótica placas solares, encender termo con excedentes, autoconsumo domótica, excedentes fotovoltaicos',
            descripcion: 'Cuando a las placas les sobra sol, el termo o el aire se encienden solos.',
            descripcionDetallada: 'Con placas en el tejado, a mediodía sobra energía y por la noche se compra. Leemos el inversor y, cuando sobra, la casa enciende lo que más gasta: el termo eléctrico o el aire acondicionado.',
            imagen: '/assets/images/solar-dashboard.webp',
            video: 'assets/videos/excedente-solar.mp4',
            icono: 'fa-solar-panel',
            categoria: 'Ahorro',
            beneficios: [
                { texto: 'El termo o el aire se encienden cuando sobra sol', icono: 'fa-sun' },
                { texto: 'Se apagan cuando deja de sobrar', icono: 'fa-power-off' },
                { texto: 'Tú pones los límites', icono: 'fa-sliders' },
                { texto: 'El mando y el interruptor siguen mandando a mano', icono: 'fa-hand-pointer' }
            ],
            apartados: [
                {
                    titulo: 'Qué pasa cuando sobra sol',
                    parrafos: [
                        'El sistema lee el inversor. Cuando las placas dan más de lo que gasta la casa, enciende el termo o el aire. Cuando deja de sobrar, los apaga.'
                    ]
                },
                {
                    titulo: 'Tú pones los límites',
                    parrafos: [
                        'Decides cuánto tiene que sobrar para que se encienda cada aparato y a qué temperatura entra el aire. Y si lo apagas tú a mano, no se vuelve a encender solo.'
                    ]
                },
                {
                    titulo: 'Qué hace falta',
                    parrafos: [
                        'Placas ya instaladas, un inversor que se deje leer y aparatos que se puedan controlar. Con la etiqueta del inversor sabemos si el tuyo sirve.'
                    ]
                },
                {
                    titulo: 'Cuándo no te lo recomendamos',
                    parrafos: [
                        'Si el inversor no da sus datos, o si el aire solo se puede manejar con el mando de infrarrojos, el resultado no compensa y te lo diremos.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Sirve con mi inversor?', respuesta: 'Depende de la marca y del modelo. Mándanos una foto de la etiqueta y te lo decimos.' },
                { pregunta: '¿Instaláis placas solares?', respuesta: 'No. Trabajamos sobre placas que ya están instaladas.' },
                { pregunta: '¿Qué aparatos se pueden encender con los excedentes?', respuesta: 'Lo tenemos funcionando con un termo eléctrico y con el aire acondicionado. Otros aparatos se estudian uno a uno.' },
                { pregunta: '¿Puedo encender el aire cuando no hay sol?', respuesta: 'Sí. El automático no te quita el mando.' },
                { pregunta: '¿Cuánto se ahorra?', respuesta: 'No damos un porcentaje sin ver tus datos de producción y de consumo.' }
            ],
            caso: { titulo: 'El aire se enciende cuando sobra sol', slug: 'vivienda-con-placas' },
            relacionados: [
                { texto: 'Medir el consumo de la casa', ruta: '/domotica/energia-inteligente' },
                { texto: 'Calefacción desde el móvil', ruta: '/domotica/climatizacion-inteligente' },
                { texto: 'Cargador de coche eléctrico', ruta: '/domotica/carga-vehiculo-electrico' }
            ],
            waTexto: 'aprovechar los excedentes de mis placas'
        },
        {
            id: '1',
            slug: 'energia-inteligente',
            titulo: 'Medir el consumo de la casa',
            h1: 'Saber cuánto gasta tu casa y qué lo gasta',
            subtitulo: 'Un medidor en el cuadro eléctrico y el consumo de la casa en el móvil.',
            seoTitle: 'Medidor de consumo eléctrico para casa | Civitec Domótica',
            metaDescription: 'Un medidor en el cuadro eléctrico te enseña en el móvil cuánto gasta la casa, y un enchufe que mide te dice qué gasta un aparato. Sin cifras de ahorro inventadas.',
            seoKeywords: 'medidor de consumo eléctrico casa, medir consumo eléctrico vivienda, monitor de energía hogar, saber qué gasta cada aparato, consumo eléctrico en el móvil',
            descripcion: 'Un medidor en el cuadro te enseña en el móvil cuánto gasta la casa y qué lo gasta.',
            descripcionDetallada: 'La factura dice cuánto has gastado, pero no en qué. Con un medidor en el cuadro eléctrico ves el consumo de la casa al momento y por días, y con un enchufe que mide sabes lo que gasta un aparato concreto.',
            imagen: '/assets/casos/knx-cuadro.webp',
            icono: 'fa-chart-line',
            categoria: 'Ahorro',
            beneficios: [
                { texto: 'El consumo de la casa, al momento y por días', icono: 'fa-chart-line' },
                { texto: 'Enchufes que miden lo que gasta un aparato', icono: 'fa-plug' },
                { texto: 'En instalaciones monofásicas y trifásicas', icono: 'fa-bolt' },
                { texto: 'En la misma pantalla que el resto de la casa', icono: 'fa-mobile-screen' }
            ],
            tecnologias: [
                { nombre: 'Shelly', logo: 'assets/logos/shelly.png' }
            ],
            apartados: [
                {
                    titulo: 'Qué se instala',
                    parrafos: [
                        'Un medidor dentro de tu cuadro eléctrico. No se toca el contador de la compañía. Lo hemos instalado en viviendas monofásicas y en una trifásica.',
                        'Para un aparato concreto, un enchufe que mide. Así hemos visto, por ejemplo, lo que gasta una nevera.'
                    ]
                },
                {
                    titulo: 'Lo que no hace',
                    parrafos: [
                        'Medir no baja la factura por sí solo: te dice dónde mirar. No damos porcentajes de ahorro, porque dependen de tu casa y de lo que hagas con el dato.'
                    ]
                },
                {
                    titulo: 'Si tienes placas solares',
                    parrafos: [
                        'Entonces lo interesante es usar lo que sobra. Eso lo contamos en la página de excedentes.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Hay que tocar el contador de la compañía?', respuesta: 'No. El medidor va dentro de tu cuadro eléctrico.' },
                { pregunta: '¿Puedo saber cuánto gasta un aparato concreto?', respuesta: 'Sí, con un enchufe que mide. Lo hemos hecho con una nevera.' },
                { pregunta: '¿Sirve si tengo instalación trifásica?', respuesta: 'Sí. Hemos instalado un medidor trifásico.' },
                { pregunta: '¿Cuánto voy a ahorrar?', respuesta: 'No lo sabemos sin ver tus datos, y no damos una cifra de memoria. Lo que tendrás es el dato real de tu casa.' }
            ],
            relacionados: [
                { texto: 'Aprovechar los excedentes de las placas', ruta: '/domotica/optimizacion-solar' },
                { texto: 'Calefacción desde el móvil', ruta: '/domotica/climatizacion-inteligente' }
            ],
            waTexto: 'medir el consumo de mi casa'
        },
        {
            id: '14',
            slug: 'yubii-home',
            titulo: 'Yubii Home',
            h1: 'Instalación de Yubii Home en Zaragoza',
            subtitulo: 'La central de Nice para persianas, clima y más, instalada y puesta en marcha por nosotros.',
            seoTitle: 'Yubii Home de Nice: instalación en Zaragoza | Civitec Domótica',
            metaDescription: 'Hemos puesto en marcha una vivienda con Yubii Home: seis persianas y suelo radiante en cinco zonas desde una sola central. Te decimos cuándo encaja.',
            seoKeywords: 'yubii home, yubii home instalador, nice yubii home, yubii home zaragoza, central yubii home, domótica nice',
            descripcion: 'La central de Nice. La tenemos funcionando en una vivienda con persianas y suelo radiante.',
            descripcionDetallada: 'Yubii Home es la central de domótica de Nice. La tenemos funcionando en una vivienda con seis persianas y suelo radiante en cinco zonas, todo desde la misma central y la misma app.',
            imagen: '/assets/images/persianas-control.webp',
            icono: 'fa-house-signal',
            categoria: 'Sistema',
            apartados: [
                {
                    titulo: 'Lo que tenemos funcionando',
                    parrafos: [
                        'Una vivienda con seis persianas y suelo radiante en cinco zonas, manejados desde una sola central. Está contado paso a paso en el caso enlazado más abajo.'
                    ]
                },
                {
                    titulo: 'Si la casa está en obra',
                    parrafos: [
                        'Que un inversor, una aerotermia o un cargador se conecten a la central por la red o por cable depende de la marca y del modelo. Lo comprobamos en el catálogo de integraciones de Nice antes de que el electricista cierre las rozas, porque después ya no hay remedio barato.'
                    ]
                },
                {
                    titulo: '¿Yubii Home o Civitec Home?',
                    parrafos: [
                        'Yubii Home es el sistema de un fabricante, con su central y su app. Civitec Home es el nuestro: junta más marcas y el panel se hace a la medida de tu casa. Instalamos los dos y te decimos cuál encaja según lo que ya tengas.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Tenéis experiencia con Yubii Home?', respuesta: 'Sí: una vivienda con seis persianas y suelo radiante en cinco zonas, puesta en marcha por nosotros.' },
                { pregunta: '¿Qué se puede controlar con Yubii Home?', respuesta: 'En la vivienda que hemos hecho, persianas y suelo radiante. Lo demás depende de lo que admita el catálogo de Nice para tu marca y tu modelo, y lo miramos antes de contestarte.' },
                { pregunta: '¿Mi aerotermia o mi inversor se pueden conectar?', respuesta: 'Depende de la marca y del modelo. Algunos van por la red y otros necesitan cable. Lo comprobamos con el modelo exacto.' },
                { pregunta: '¿Podéis terminar una instalación de Yubii que empezó otro?', respuesta: 'La miramos primero y te decimos qué falta y si podemos hacernos cargo.' }
            ],
            caso: { titulo: 'Persianas y suelo radiante en una sola central Yubii', slug: 'persianas-y-suelo-radiante' },
            relacionados: [
                { texto: 'Civitec Home, toda la casa en una app', ruta: '/civitec-home' },
                { texto: 'Persianas automáticas', ruta: '/domotica/persianas-automaticas' },
                { texto: 'Instalación KNX', ruta: '/knx-zaragoza' }
            ],
            waTexto: 'una instalación con Yubii Home'
        },
        {
            id: '15',
            slug: 'delta-dore-tydom',
            titulo: 'Delta Dore Tydom',
            h1: 'Instalación de Delta Dore Tydom en Zaragoza',
            subtitulo: 'Persianas, luces, calefacción y alarma por radio, desde la app Tydom. Lo instalamos, y si ya lo tienes y falla, lo miramos.',
            seoTitle: 'Delta Dore Tydom: instalación y averías | Civitec Domótica',
            metaDescription: 'Instalador Partner de Delta Dore en Zaragoza: persianas, luces, calefacción y alarma desde la app Tydom. Y si no conecta o falla, buscamos la causa.',
            seoKeywords: 'delta dore zaragoza, instalador delta dore, delta dore tydom, delta dore servicio técnico, termostato delta dore, tydom no conecta, tydom horarios no funcionan, pasarela tydom',
            descripcion: 'Persianas, luces, calefacción y alarma por radio, desde la app Tydom.',
            descripcionDetallada: 'Delta Dore es un sistema de marca que funciona por radio: una pasarela Tydom conectada a tu router habla con las persianas, las luces y la calefacción, y tú lo manejas todo desde su app. No necesita cable de bus ni un ordenador en casa.',
            imagen: '/assets/casos/casa-dia.webp',
            icono: 'fa-tower-broadcast',
            categoria: 'Sistema',
            // Prueba: Acuerdo de colaboración «Instalador Partner de Delta Dore» 2026, firmado por Civitec el 27-mar-2026,
            // y correo de Delta Dore del 31-mar-2026 (formación y atención técnica preferentes). El anexo 2 autoriza logo
            // y fotos de producto en nuestra web si se cita su titularidad y se dice que somos independientes.
            partner: {
                logo: 'assets/partners/deltadore-logo.webp', ancho: 480, alto: 128, marca: 'Delta Dore',
                titulo: 'Somos Instalador Partner de Delta Dore',
                parrafos: [
                    'Formamos parte de su programa de instaladores: recibimos su formación de producto y tenemos atención preferente en su servicio técnico. Si algo se complica en tu casa, sabemos a quién llamar.',
                    'Civitec es una empresa independiente de Delta Dore. El presupuesto, la instalación y el mantenimiento los hacemos nosotros, y respondemos nosotros.'
                ],
                fotos: [
                    { src: 'assets/partners/deltadore-app.webp', ancho: 1000, alto: 526, alt: 'Móvil con la app de Delta Dore abierta y sus botones de luces, persianas, alarma y calefacción', pie: 'La casa entera desde su app' },
                    { src: 'assets/partners/deltadore-termostato.webp', ancho: 1000, alto: 526, alt: 'Termostato inalámbrico Tybox de Delta Dore sobre una mesa de madera', pie: 'Termostato por radio, sin rozas' },
                    { src: 'assets/partners/deltadore-alarma.webp', ancho: 1000, alto: 526, alt: 'Central de alarma Tyxal+ de Delta Dore en la pared de un salón', pie: 'Central de alarma Tyxal+' }
                ],
                credito: 'Fotos y logotipo: Delta Dore. Son imágenes de su catálogo, no de una instalación nuestra.'
            },
            apartados: [
                {
                    titulo: 'Cuándo encaja Delta Dore',
                    parrafos: [
                        'Cuando quieres un sistema de un solo fabricante para persianas, luces, clima o alarma, sin más aparatos que la pasarela. Si además quieres juntar cámaras, música o placas solares de otras marcas, lo normal es que te convenga Civitec Home. Te lo decimos antes de presupuestar.'
                    ]
                },
                {
                    titulo: 'Los horarios de tu Tydom no saltan: qué mirar primero',
                    parrafos: [
                        'La fecha y la hora que tiene la pasarela, y cómo sale a internet la casa. Con una conexión 4G o con un router que filtra, puede que la pasarela no consiga ponerse en hora, y entonces los horarios no coinciden con el reloj de verdad.',
                        'Nos pasó en una casa: los horarios estaban bien puestos, pero la pasarela creía estar en 2014. Encontramos la causa y la dejamos con la hora correcta. Está contado en el caso enlazado más abajo.'
                    ]
                },
                {
                    titulo: 'La app Tydom no conecta',
                    parrafos: [
                        'Comprueba que la app está actualizada, que la pasarela tiene corriente y conexión con el router, y que el móvil está en la misma wifi si la estás dando de alta por primera vez. Si has cambiado de router hace poco, empieza por ahí. Y si no sale, nos mandas una foto de la pasarela y lo miramos.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Instaláis Delta Dore en Zaragoza?', respuesta: 'Sí. Lo instalamos y lo ponemos en marcha, y también miramos instalaciones que ya existen y han dejado de funcionar.' },
                { pregunta: '¿Sois instaladores oficiales de Delta Dore?', respuesta: 'Somos Instalador Partner de Delta Dore, dentro de su programa de instaladores. Somos una empresa independiente: te instalamos y te atendemos nosotros.' },
                { pregunta: '¿Qué se puede manejar con la app Tydom?', respuesta: 'Persianas, luces, calefacción y alarma de Delta Dore. El modelo exacto de cada receptor depende de tu instalación eléctrica y de tu calefacción.' },
                { pregunta: '¿Hace falta obra o cable?', respuesta: 'Los aparatos se hablan por radio, así que no hay que tender un cable de bus. Lo que sí miramos antes es la distancia y las paredes, porque el hormigón resta alcance.' },
                { pregunta: '¿Por qué no saltan los horarios de mi Tydom?', respuesta: 'En el caso que diagnosticamos, porque la pasarela tenía mal la fecha y la conexión de la casa no le dejaba corregirla. No es la única causa posible.' },
                { pregunta: '¿Se puede juntar Tydom con otra domótica?', respuesta: 'Depende del modelo de pasarela y de lo que quieras juntar. Lo miramos con tu instalación delante.' }
            ],
            caso: { titulo: 'Los horarios de la calefacción no saltaban, y era el reloj', slug: 'calefaccion-que-no-saltaba' },
            relacionados: [
                { texto: 'Calefacción desde el móvil', ruta: '/domotica/climatizacion-inteligente' },
                { texto: 'Civitec Home, toda la casa en una app', ruta: '/civitec-home' },
                { texto: 'La red de casa, antes de la domótica', ruta: '/domotica/gestion-red-wifi' }
            ],
            waTexto: 'una instalación Delta Dore Tydom'
        },
        {
            id: '7',
            slug: 'control-fugas',
            titulo: 'Aviso de fugas de agua',
            h1: 'Un aviso en el móvil si hay una fuga de agua',
            subtitulo: 'Sensores en el suelo, donde puede salir el agua, que te avisan estés donde estés.',
            seoTitle: 'Detector de fugas de agua con aviso al móvil | Civitec Domótica',
            metaDescription: 'Sensores en el suelo de la cocina, el baño o junto al termo que te avisan al móvil cuando detectan agua. No cortan el agua: te avisan a tiempo.',
            seoKeywords: 'detector de fugas de agua, sensor de inundación wifi, aviso fuga de agua móvil, detector de agua casa, sensor fugas segunda residencia',
            descripcion: 'Sensores en el suelo que te avisan al móvil cuando detectan agua.',
            descripcionDetallada: 'Una fuga pequeña debajo del fregadero puede pasar días sin verse. Un sensor en el suelo detecta el agua y te manda un aviso al móvil, a ti y a quien tú digas.',
            imagen: '/assets/images/usecase-leak-suelo.webp',
            icono: 'fa-droplet-slash',
            categoria: 'Seguridad',
            beneficios: [
                { texto: 'Sensores en el suelo, donde puede salir el agua', icono: 'fa-droplet' },
                { texto: 'Aviso al móvil, a ti y a quien tú digas', icono: 'fa-bell' },
                { texto: 'Sirve para una casa en la que no vives, si tiene internet', icono: 'fa-house' }
            ],
            apartados: [
                {
                    titulo: 'Dónde se ponen',
                    parrafos: [
                        'Debajo del fregadero, junto a la lavadora y el lavavajillas, al lado del termo o de la caldera y en el baño. Lo decidimos contigo sobre el plano de la casa.'
                    ]
                },
                {
                    titulo: 'Lo que no hace',
                    parrafos: [
                        'No corta el agua. La válvula de corte automática no la hemos instalado todavía, así que no la ofrecemos como algo hecho. Si la quieres, la estudiamos contigo y con tu fontanero.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Corta el agua solo cuando hay una fuga?', respuesta: 'No. Te avisa. La válvula de corte automática no la tenemos instalada todavía en ninguna casa.' },
                { pregunta: '¿Sirve para una segunda residencia?', respuesta: 'Sí, siempre que en esa casa haya internet para que el aviso pueda salir.' },
                { pregunta: '¿A quién avisa?', respuesta: 'A los móviles que tú digas: el tuyo, el de un familiar o el de un vecino.' }
            ],
            relacionados: [
                { texto: 'Alarma y cámaras para casa', ruta: '/domotica/seguridad-inteligente' },
                { texto: 'Apartamentos turísticos', ruta: '/empresas/apartamentos' }
            ],
            waTexto: 'un aviso de fugas de agua'
        },
        {
            id: '8',
            slug: 'carga-vehiculo-electrico',
            titulo: 'Cargador de coche eléctrico',
            h1: 'Cargador de coche eléctrico: lo que hacemos y lo que no',
            subtitulo: 'No instalamos el punto de recarga. Damos soporte a cargadores y miramos cómo encajarlo con la casa.',
            seoTitle: 'Cargador de coche eléctrico y domótica: qué hacemos | Civitec Domótica',
            metaDescription: 'No instalamos el punto de recarga: eso lo hace un electricista autorizado. Damos soporte en remoto a cargadores Circutor y vemos si el tuyo se integra en casa.',
            seoKeywords: 'cargador coche eléctrico domótica, integrar cargador coche eléctrico, cargar coche con excedentes solares, soporte cargador circutor',
            descripcion: 'No instalamos el punto de recarga. Damos soporte a cargadores y miramos cómo encajarlo con la casa.',
            descripcionDetallada: 'Preferimos decirlo al principio: la instalación del punto de recarga la hace un electricista autorizado, no nosotros. Lo que sí hacemos es dar soporte en remoto a cargadores Circutor y estudiar si tu cargador se puede leer y manejar desde el sistema de la casa.',
            imagen: '/assets/images/usecase-ev-charging.webp',
            icono: 'fa-charging-station',
            categoria: 'Ahorro',
            apartados: [
                {
                    titulo: 'Lo que hacemos',
                    parrafos: [
                        'Soporte y reparación en remoto de cargadores Circutor. Y, si tienes domótica en casa, mirar si tu cargador se puede integrar en ella.'
                    ]
                },
                {
                    titulo: 'Lo que no hacemos',
                    parrafos: [
                        'Instalar el punto de recarga ni tramitar su legalización. Eso es trabajo de un electricista autorizado.'
                    ]
                },
                {
                    titulo: 'Cargar el coche con el sol que sobra',
                    parrafos: [
                        'Encender aparatos con los excedentes de las placas lo tenemos funcionando con un termo y con un aire acondicionado. Con un cargador depende del modelo, y todavía no lo tenemos instalado.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Instaláis el cargador del coche?', respuesta: 'No. La instalación la hace un electricista autorizado.' },
                { pregunta: '¿Mi cargador se puede integrar con la domótica de casa?', respuesta: 'Depende del modelo. Dinos marca y modelo y te contestamos con su documentación delante.' },
                { pregunta: '¿Se puede cargar solo con los excedentes de las placas?', respuesta: 'Depende del cargador. No lo tenemos instalado todavía, así que no lo prometemos sin estudiarlo.' },
                { pregunta: '¿Dais soporte a cargadores Circutor?', respuesta: 'Sí, en remoto.' }
            ],
            relacionados: [
                { texto: 'Aprovechar los excedentes de las placas', ruta: '/domotica/optimizacion-solar' },
                { texto: 'Medir el consumo de la casa', ruta: '/domotica/energia-inteligente' }
            ],
            waTexto: 'el cargador del coche eléctrico'
        },
        {
            id: '11',
            slug: 'gestion-red-wifi',
            titulo: 'La red de casa, antes de la domótica',
            h1: 'La wifi y la red de casa: lo primero que miramos',
            subtitulo: 'Sin una red que aguante, la domótica falla. Por eso se mira antes de instalar nada.',
            seoTitle: 'La red y la wifi de casa antes de la domótica | Civitec Domótica',
            metaDescription: 'Antes de instalar nada hacemos inventario de la red de casa: qué router hay, qué hay conectado y dónde no llega la wifi. Es el paso cero de cualquier domótica.',
            seoKeywords: 'wifi para domótica, red para casa domótica, domótica wifi o cable, router para domótica, cobertura wifi casa domótica',
            descripcion: 'El paso cero: qué router hay, qué hay conectado y dónde no llega la wifi.',
            descripcionDetallada: 'Muchos fallos que parecen de la domótica son de la red: un aparato que se desconecta, una cámara que se corta, un mando que tarda. Por eso, antes de instalar nada, hacemos inventario de la red de la casa.',
            imagen: '/assets/images/usecase-wifi.webp',
            icono: 'fa-wifi',
            categoria: 'Infraestructura',
            apartados: [
                {
                    titulo: 'Qué miramos',
                    parrafos: [
                        'Qué router hay y de quién es, qué aparatos hay conectados y en qué puntos de la casa no llega bien la wifi.'
                    ]
                },
                {
                    titulo: 'Wifi o cable',
                    parrafos: [
                        'Depende del aparato: unos van por wifi, otros por cable y otros por su propia radio. Si la casa está en obra, lo que se pueda cablear es mejor dejarlo cableado.'
                    ]
                },
                {
                    titulo: 'Si la red no da para lo que quieres',
                    parrafos: [
                        'Te lo decimos antes de empezar y vemos contigo cómo resolverlo. No instalamos domótica encima de una red que sabemos que va a fallar.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Tengo que cambiar el router?', respuesta: 'Depende del que tengas y de cuántos aparatos vayas a conectar. Lo vemos en el inventario.' },
                { pregunta: '¿La domótica va por wifi o por cable?', respuesta: 'Depende del aparato. Lo que se pueda cablear, mejor cableado.' },
                { pregunta: '¿Qué pasa si se va internet?', respuesta: 'Los interruptores y pulsadores de la pared siguen funcionando. Lo que no puedes hacer hasta que vuelva es manejar la casa desde fuera.' }
            ],
            relacionados: [
                { texto: 'Civitec Home, toda la casa en una app', ruta: '/civitec-home' },
                { texto: 'Caso: una pasarela que no se ponía en hora por la conexión 4G', ruta: '/proyectos/calefaccion-que-no-saltaba' }
            ],
            waTexto: 'la red de mi casa para la domótica'
        },
        {
            id: '9',
            slug: 'abrir-garaje-movil',
            titulo: 'Abrir el garaje con el móvil',
            h1: 'Abrir la puerta del garaje con el móvil',
            subtitulo: 'Aprovechamos el motor que ya tienes. Tu mando sigue funcionando.',
            seoTitle: 'Abrir el garaje con el móvil en Zaragoza | Civitec Domótica',
            metaDescription: 'Abre la puerta del garaje con el móvil sin cambiar el motor. El mando de siempre sigue funcionando. Mándanos una foto del motor y te decimos si se puede.',
            seoKeywords: 'abrir garaje con el móvil, abrir puerta garaje con el móvil, abrir garaje desde el móvil, abrir puerta garaje wifi, abrir garaje comunitario con el móvil, mando garaje en el móvil',
            descripcion: 'La puerta motorizada que ya tienes, también desde el móvil. El mando sigue funcionando.',
            descripcionDetallada: 'Si tu puerta de garaje ya tiene motor, le añadimos un módulo que hace lo mismo que el pulsador de la pared. Tocas el móvil, la puerta se mueve, y el mando de siempre sigue sirviendo. No hay que cambiar la puerta ni el motor si el motor admite un pulsador.',
            imagen: '/assets/casos/garaje-movil-3d.webp',
            icono: 'fa-warehouse',
            categoria: 'Accesos',
            beneficios: [
                { texto: 'Abres desde el móvil, estés donde estés', icono: 'fa-mobile-screen' },
                { texto: 'El mando que ya tienes sigue funcionando', icono: 'fa-key' },
                { texto: 'Ves si la puerta se ha quedado abierta', icono: 'fa-eye' },
                { texto: 'Puede ir en la misma aplicación que tu alarma y tus luces', icono: 'fa-layer-group' }
            ],
            apartados: [
                {
                    titulo: 'Cómo se hace',
                    parrafos: [
                        'Muchos motores tienen una entrada para un pulsador. Conectamos ahí un módulo pequeño que da la misma orden que ese pulsador, y el móvil habla con el módulo. Con un sensor en la puerta, además, ves si está abierta o cerrada.',
                        'Las fotocélulas y las demás protecciones de la puerta no se tocan.'
                    ]
                },
                {
                    titulo: 'Qué necesitamos ver',
                    parrafos: [
                        'Una foto del motor, otra de su placa de conexiones y saber si llega el wifi hasta allí. Con eso te decimos si se puede y cuánto cuesta. Si no llega, te decimos cómo llevarlo.'
                    ]
                },
                {
                    titulo: 'Si el garaje es de la comunidad',
                    parrafos: [
                        'El motor es de todos, así que el módulo no se puede poner por cuenta de un solo vecino: lo tiene que autorizar la comunidad. Si os interesa, os preparamos el presupuesto para la junta.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Hay que cambiar el motor de la puerta?', respuesta: 'No, si admite un pulsador. Mándanos una foto del motor y de su placa y te lo decimos.' },
                { pregunta: '¿Sigue funcionando el mando?', respuesta: 'Sí. El móvil se añade, no sustituye a nada.' },
                { pregunta: '¿Funciona si se va internet?', respuesta: 'El mando, sí. Desde fuera de casa el móvil necesita internet para dar la orden.' },
                { pregunta: '¿Y si mi puerta es manual?', respuesta: 'Primero hay que ponerle motor, y eso lo hace una empresa de puertas. Después le añadimos el móvil.' },
                { pregunta: '¿Puedo dejar que abra otra persona?', respuesta: 'Sí. Se da acceso a los móviles que tú digas y se quita cuando quieras.' },
                { pregunta: '¿Cuánto cuesta?', respuesta: 'Depende del motor y de si hay wifi en el garaje. Te damos un presupuesto cerrado después de ver las fotos.' }
            ],
            relacionados: [
                { texto: 'Alarma y cámaras para casa', ruta: '/domotica/seguridad-inteligente' },
                { texto: 'Cámaras para comunidades y garajes', ruta: '/empresas/comunidades' },
                { texto: 'Persianas automáticas', ruta: '/domotica/persianas-automaticas' }
            ],
            waTexto: 'abrir el garaje con el móvil'
        }
    ];

    constructor() { }

    getUseCases(): UseCase[] {
        return this.useCases;
    }

    getUseCaseBySlug(slug: string): UseCase | undefined {
        return this.useCases.find(uc => uc.slug === slug);
    }

    getUseCaseById(id: string): UseCase | undefined {
        return this.useCases.find(uc => uc.id === id);
    }
}
