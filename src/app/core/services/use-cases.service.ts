import { Injectable } from '@angular/core';
import { UseCase } from '../models/use-case.model';

/**
 * Páginas de /domotica/<slug>. Una página por intención de búsqueda, no por palabra clave.
 * Regla de contenido: solo se afirma lo que está instalado y comprobado. Lo que no hemos hecho
 * se dice que no lo hemos hecho. Sin cifras de ahorro, sin plazos y sin garantías sin respaldo.
 */
const BOE_LOPD = { texto: 'Ley Orgánica 3/2018 de Protección de Datos, artículo 22 (BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673' };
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
            h1: 'Automatizar las persianas que ya tienes',
            subtitulo: 'Si tus persianas ya tienen motor, les añadimos el control: por horario, desde el móvil o todas a la vez.',
            seoTitle: 'Automatizar persianas eléctricas en Zaragoza | Civitec Domótica',
            metaDescription: 'Si tus persianas ya tienen motor, les añadimos el control: suben y bajan por horario, desde el móvil o todas a la vez. Lo miramos antes de darte precio.',
            seoKeywords: 'automatizar persianas, persianas automáticas zaragoza, domotizar persianas eléctricas, persianas con el móvil, módulo para persianas, persianas inteligentes',
            descripcion: 'Las persianas que ya tienen motor suben y bajan por horario, desde el móvil o todas a la vez.',
            descripcionDetallada: 'Una persiana eléctrica se maneja con su pulsador y nada más. Con un módulo en la caja de ese pulsador, la misma persiana pasa a obedecer también a un horario, al móvil y a un botón que las baja todas. El pulsador de la pared sigue funcionando igual.',
            imagen: '/assets/images/usecase-blinds.png',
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
                    titulo: 'Si tu persiana ya tiene motor',
                    parrafos: [
                        'Es el caso sencillo y el que tenemos hecho en varias viviendas. Se coloca un módulo en la caja del pulsador y la persiana queda conectada. Que quepa depende del hueco de la caja: lo vemos en una foto antes de darte precio.'
                    ]
                },
                {
                    titulo: 'Si tu persiana es de cinta o de manivela',
                    parrafos: [
                        'Primero hay que ponerle motor, y ese es un trabajo de persianista que nosotros no hacemos. Una vez motorizada, le añadimos el control.'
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
                { pregunta: '¿Y una persiana manual, de cinta?', respuesta: 'Primero hay que motorizarla, y eso lo hace un persianista. Después le añadimos el control.' },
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
            h1: 'Controla la calefacción de tu casa desde el móvil',
            subtitulo: 'Un termostato conectado y un cabezal en cada radiador: cada habitación con su temperatura.',
            seoTitle: 'Calefacción desde el móvil en Zaragoza | Civitec Domótica',
            metaDescription: 'Controla la caldera y los radiadores desde el móvil, con una temperatura en cada habitación. Miramos tu caldera y tus radiadores antes de darte precio. Zaragoza.',
            seoKeywords: 'controlar calefacción desde el móvil, termostato inteligente zaragoza, calefacción por zonas, cabezales termostáticos inteligentes, encender calefacción a distancia, domótica calefacción',
            descripcion: 'La caldera y los radiadores se manejan desde el móvil, con una temperatura en cada habitación.',
            descripcionDetallada: 'Si en tu casa la calefacción es todo o nada, estás calentando habitaciones que no usas. Con un termostato conectado y un cabezal en cada radiador, cada habitación tiene su temperatura.',
            imagen: '/assets/images/usecase-climate.png',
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
            h1: 'Alarma y cámaras para tu casa, con el aviso en tu móvil',
            subtitulo: 'Sensores, sirena y cámaras que te avisan a ti. Sin permanencia y el equipo es tuyo.',
            seoTitle: 'Alarma y cámaras para casa en Zaragoza, sin permanencia | Civitec Domótica',
            metaDescription: 'Sensores, sirena y cámaras que te avisan al móvil. Sin permanencia y el equipo es tuyo. No es una alarma con central receptora. Instalación en Zaragoza.',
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
            caso: { titulo: 'Una alarma que se entiende de un vistazo', slug: 'alarma-en-el-movil' },
            relacionados: [
                { texto: '¿Es para un negocio? Cámaras y alarma para locales', ruta: '/empresas/alarmas-camaras' },
                { texto: 'Cámaras para comunidades y garajes', ruta: '/empresas/comunidades' },
                { texto: 'Aviso de fugas de agua', ruta: '/domotica/control-fugas' },
                { texto: 'Casa de una persona mayor', ruta: '/domotica/cuidado-mayores' }
            ],
            waTexto: 'una alarma o cámaras para mi casa'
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
            imagen: '/assets/images/usecase-lighting.png',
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
                { texto: 'Home Assistant instalado y mantenido', ruta: '/domotica/instalador-home-assistant' }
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
            imagen: '/assets/images/solar-dashboard.png',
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
            imagen: '/assets/images/usecase-solar.png',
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
            id: '13',
            slug: 'instalador-home-assistant',
            titulo: 'Home Assistant instalado y mantenido',
            h1: 'Instalador de Home Assistant en Zaragoza',
            subtitulo: 'Home Assistant funcionando en tu casa, con un panel hecho para usarse y un manual con tus pantallas.',
            seoTitle: 'Instalador de Home Assistant en Zaragoza | Civitec Domótica',
            metaDescription: 'Te dejamos Home Assistant funcionando en un mini PC preparado, con su panel, acceso desde fuera de casa y un manual con capturas de tu instalación.',
            seoKeywords: 'instalador home assistant, home assistant zaragoza, instalación home assistant, empresa home assistant, home assistant llave en mano, soporte home assistant',
            descripcion: 'Home Assistant funcionando en un mini PC preparado, con su panel, acceso desde fuera y manual.',
            descripcionDetallada: 'Home Assistant junta en una sola pantalla aparatos de marcas distintas, y se instala en un equipo dentro de tu casa. Montarlo bien lleva muchas horas. Nosotros lo entregamos funcionando: el equipo, el panel, el acceso desde fuera y un manual hecho con capturas de tu propia instalación.',
            imagen: '/assets/images/home_assistant_dashboard.png',
            icono: 'fa-house-signal',
            categoria: 'Sistema',
            beneficios: [
                { texto: 'Un mini PC en tu casa con Home Assistant ya configurado', icono: 'fa-server' },
                { texto: 'Un panel hecho para usarse, no para programar', icono: 'fa-table-columns' },
                { texto: 'Acceso desde fuera de casa', icono: 'fa-mobile-screen' },
                { texto: 'Manual con capturas de tu propia instalación', icono: 'fa-book-open' }
            ],
            apartados: [
                {
                    titulo: 'Para quién es',
                    parrafos: [
                        'Para quien quiere lo que hace Home Assistant sin dedicarle sus fines de semana. Y para quien lo empezó a montar, vio lo que daba de sí y prefiere que alguien lo deje terminado.'
                    ]
                },
                {
                    titulo: 'Si ya tienes un Home Assistant montado por ti',
                    parrafos: [
                        'Lo miramos. No prometemos arreglar cualquier instalación a ciegas: primero revisamos qué hay y te decimos si conviene seguir sobre ella o empezar de limpio.'
                    ]
                },
                {
                    titulo: 'Qué necesita internet y qué no',
                    parrafos: [
                        'El sistema está dentro de tu casa, no en un servidor ajeno. Lo que necesita internet es entrar desde fuera y el control por voz.'
                    ]
                },
                {
                    titulo: 'Mantenimiento',
                    parrafos: [
                        'La instalación se paga una vez y es tuya, con sus claves. El mantenimiento, con el que vigilamos que siga funcionando, es aparte y opcional.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Qué es Home Assistant?', respuesta: 'Un programa que junta en una sola pantalla aparatos de marcas distintas: luces, persianas, calefacción, cámaras o placas. Se instala en un equipo dentro de tu casa.' },
                { pregunta: '¿Lo instaláis en mi ordenador o en mi Raspberry?', respuesta: 'Lo entregamos en un mini PC nuestro ya preparado. Así sabemos qué hay dentro y podemos mantenerlo.' },
                { pregunta: '¿Puedo tocarlo yo después?', respuesta: 'Sí. Es tu instalación y tienes las claves.' },
                { pregunta: '¿Dais soporte a un Home Assistant que ya tengo?', respuesta: 'Depende de cómo esté montado. Lo revisamos y te decimos si seguimos sobre él o conviene rehacerlo.' },
                { pregunta: '¿Hay que pagar una cuota?', respuesta: 'La instalación se paga una vez. El mantenimiento es opcional.' }
            ],
            relacionados: [
                { texto: 'Instalación KNX', ruta: '/knx-zaragoza' },
                { texto: 'Yubii Home', ruta: '/domotica/yubii-home' },
                { texto: 'Delta Dore Tydom', ruta: '/domotica/delta-dore-tydom' },
                { texto: 'Luces, escenas y voz', ruta: '/domotica/confort' },
                { texto: 'Casos reales', ruta: '/proyectos' }
            ],
            waTexto: 'una instalación de Home Assistant'
        },
        {
            id: '14',
            slug: 'yubii-home',
            titulo: 'Yubii Home',
            h1: 'Instalación de Yubii Home en Zaragoza',
            subtitulo: 'La central de Nice para persianas, clima y más. Te decimos cuándo encaja y cuándo no.',
            seoTitle: 'Yubii Home de Nice: instalación en Zaragoza | Civitec Domótica',
            metaDescription: 'Hemos puesto en marcha una vivienda con Yubii Home: seis persianas y suelo radiante en cinco zonas desde una sola central. Te decimos cuándo encaja.',
            seoKeywords: 'yubii home, yubii home instalador, nice yubii home, yubii home zaragoza, central yubii home, domótica nice',
            descripcion: 'La central de Nice. La tenemos funcionando en una vivienda con persianas y suelo radiante.',
            descripcionDetallada: 'Yubii Home es la central de domótica de Nice. La tenemos funcionando en una vivienda con seis persianas y suelo radiante en cinco zonas, todo desde la misma central y la misma app.',
            imagen: '/assets/images/persianas-control.png',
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
                    titulo: '¿Yubii o Home Assistant?',
                    parrafos: [
                        'Yubii es el sistema de un fabricante, con su central y su app. Home Assistant es abierto y junta más marcas, pero pide más puesta a punto. Trabajamos con los dos y te decimos cuál encaja según lo que ya tengas en casa.'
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
                { texto: 'Home Assistant instalado y mantenido', ruta: '/domotica/instalador-home-assistant' },
                { texto: 'Persianas automáticas', ruta: '/domotica/persianas-automaticas' },
                { texto: 'Instalación KNX', ruta: '/knx-zaragoza' }
            ],
            waTexto: 'una instalación con Yubii Home'
        },
        {
            id: '15',
            slug: 'delta-dore-tydom',
            titulo: 'Delta Dore Tydom',
            h1: 'Delta Dore Tydom: los horarios no saltan',
            subtitulo: 'Diagnosticamos una pasarela Tydom que no ejecutaba los horarios. Era la hora.',
            seoTitle: 'Delta Dore Tydom: los horarios no saltan | Civitec Domótica',
            metaDescription: 'Si los horarios de tu Tydom no saltan, puede ser la fecha de la pasarela. Diagnosticamos una instalación así en una casa con conexión 4G. Qué mirar primero.',
            seoKeywords: 'delta dore tydom, tydom no funciona, tydom horarios no funcionan, tydom home problemas, delta dore tydom zaragoza, pasarela tydom',
            descripcion: 'Una pasarela Tydom que no ejecutaba los horarios: qué era y qué mirar primero.',
            descripcionDetallada: 'Los horarios de la calefacción estaban bien programados y no saltaban. La pasarela Tydom tenía la fecha mal: creía estar en 2014, porque la conexión 4G de la casa no le dejaba ponerse en hora.',
            imagen: '/assets/images/clima-zones.png',
            icono: 'fa-clock',
            categoria: 'Sistema',
            apartados: [
                {
                    titulo: 'Qué mirar primero si te pasa a ti',
                    parrafos: [
                        'La fecha y la hora que tiene la pasarela, y cómo sale a internet la casa. Con una conexión 4G o con un router que filtra, puede que la pasarela no consiga ponerse en hora, y entonces los horarios no coinciden con el reloj de verdad.'
                    ]
                },
                {
                    titulo: 'Lo que hicimos',
                    parrafos: [
                        'Encontrar la causa y dejar la pasarela con la hora correcta. Está contado en el caso enlazado más abajo.'
                    ]
                },
                {
                    titulo: 'Lo que no te vamos a decir',
                    parrafos: [
                        'Que todas las averías de Tydom sean esta. Tenemos un caso diagnosticado, no un catálogo. Si tu avería es otra, la miramos y te decimos si sabemos arreglarla.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Por qué no saltan los horarios de mi Tydom?', respuesta: 'En el caso que diagnosticamos, porque la pasarela tenía mal la fecha y la conexión de la casa no le dejaba corregirla. No es la única causa posible.' },
                { pregunta: '¿Trabajáis con Delta Dore?', respuesta: 'Hemos diagnosticado una instalación con pasarela Tydom y la dejamos en hora.' },
                { pregunta: '¿Se puede juntar Tydom con otra domótica?', respuesta: 'Depende del modelo de pasarela y de lo que quieras juntar. Lo miramos con tu instalación delante.' },
                { pregunta: '¿Podéis mirarlo sin venir a casa?', respuesta: 'Empezamos por lo que se puede ver a distancia: fotos, la app y cómo está conectada la pasarela. Si hace falta ir, te lo decimos.' }
            ],
            caso: { titulo: 'Los horarios de la calefacción no saltaban, y era el reloj', slug: 'calefaccion-que-no-saltaba' },
            relacionados: [
                { texto: 'Calefacción desde el móvil', ruta: '/domotica/climatizacion-inteligente' },
                { texto: 'Home Assistant instalado y mantenido', ruta: '/domotica/instalador-home-assistant' },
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
            imagen: '/assets/images/usecase-leak.png',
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
                { texto: 'Casa de una persona mayor', ruta: '/domotica/cuidado-mayores' },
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
            seoKeywords: 'cargador coche eléctrico domótica, integrar cargador coche eléctrico, cargar coche con excedentes solares, soporte cargador circutor, cargador coche eléctrico home assistant',
            descripcion: 'No instalamos el punto de recarga. Damos soporte a cargadores y miramos cómo encajarlo con la casa.',
            descripcionDetallada: 'Preferimos decirlo al principio: la instalación del punto de recarga la hace un electricista autorizado, no nosotros. Lo que sí hacemos es dar soporte en remoto a cargadores Circutor y estudiar si tu cargador se puede leer y manejar desde el sistema de la casa.',
            imagen: '/assets/images/usecase-ev-charging.png',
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
            imagen: '/assets/images/usecase-wifi.png',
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
                { texto: 'Home Assistant instalado y mantenido', ruta: '/domotica/instalador-home-assistant' },
                { texto: 'Caso: una pasarela que no se ponía en hora por la conexión 4G', ruta: '/proyectos/calefaccion-que-no-saltaba' }
            ],
            waTexto: 'la red de mi casa para la domótica'
        },
        {
            id: '9',
            slug: 'riego-inteligente',
            titulo: 'Riego desde el móvil',
            h1: 'Riego desde el móvil: cómo lo planteamos',
            subtitulo: 'Todavía no tenemos un riego instalado que enseñarte. Te contamos qué miraríamos en el tuyo.',
            seoTitle: 'Riego automático desde el móvil: cómo lo planteamos | Civitec Domótica',
            metaDescription: 'Todavía no tenemos una instalación de riego que enseñar, y lo decimos. Qué miramos en tu programador y en tus electroválvulas antes de decirte si se puede.',
            seoKeywords: 'riego automático desde el móvil, riego inteligente, domotizar riego jardín, programador de riego wifi, riego automático zaragoza',
            descripcion: 'Aún no tenemos un riego instalado que enseñar. Qué miraríamos en el tuyo.',
            descripcionDetallada: 'Preferimos decirlo antes de que nos llames: no tenemos todavía un riego instalado por nosotros que podamos enseñarte. Si quieres que el riego esté en el mismo sistema que el resto de la casa, esto es lo que miramos primero.',
            imagen: '/assets/images/usecase-garden.png',
            icono: 'fa-faucet-drip',
            categoria: 'Jardín',
            apartados: [
                {
                    titulo: 'Qué miramos',
                    parrafos: [
                        'El programador que tienes, las electroválvulas y si hay corriente y cobertura donde está el programador. Con una foto de cada cosa te decimos si se puede y cómo.'
                    ]
                },
                {
                    titulo: 'Con las cartas boca arriba',
                    parrafos: [
                        'Si te encaja que el tuyo sea el primero, te lo presupuestamos sabiendo los dos que lo es.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Se puede regar desde el móvil?', respuesta: 'Depende del programador y de las electroválvulas que tengas. Mándanos una foto y te decimos si se puede y cómo.' },
                { pregunta: '¿Tenéis algún riego instalado?', respuesta: 'Todavía no. Por eso no enseñamos ningún caso en esta página.' }
            ],
            relacionados: [
                { texto: 'Qué se puede automatizar en una casa', ruta: '/domotica-informacion' },
                { texto: 'Casos reales', ruta: '/proyectos' }
            ],
            waTexto: 'el riego del jardín'
        },
        {
            id: '12',
            slug: 'cuidado-mayores',
            titulo: 'Casa de una persona mayor',
            h1: 'Avisos en casa de una persona mayor: qué se puede montar',
            subtitulo: 'Avisos al móvil de la familia, sin cámaras si no las queréis. No es teleasistencia.',
            seoTitle: 'Domótica para personas mayores: avisos a la familia | Civitec Domótica',
            metaDescription: 'Avisos al móvil de la familia si hay una fuga de agua o se abre una puerta. No es teleasistencia ni un servicio de emergencias, y aún no tenemos caso que enseñar.',
            seoKeywords: 'domótica personas mayores, sensores para personas mayores que viven solas, avisos familiares casa mayores, domótica asistencial, casa segura para mayores',
            descripcion: 'Avisos al móvil de la familia. No es teleasistencia, y lo decimos claro.',
            descripcionDetallada: 'Con las mismas piezas que usamos en otras casas se pueden montar avisos para la familia de una persona mayor que vive sola: una fuga de agua, una puerta que se abre a deshoras. Te contamos qué es y qué no es.',
            imagen: '/assets/images/usecase-seniors.png',
            icono: 'fa-heart-pulse',
            categoria: 'Seguridad',
            apartados: [
                {
                    titulo: 'Con qué se monta',
                    parrafos: [
                        'Con sensores de puerta y de movimiento, aviso de fuga de agua y avisos al móvil de quien vosotros digáis. No hacen falta cámaras si no las queréis.'
                    ]
                },
                {
                    titulo: 'Lo que no es',
                    parrafos: [
                        'No es teleasistencia ni un servicio de emergencias: nadie atiende los avisos por vosotros. Y todavía no tenemos una casa montada con este fin que podamos enseñar.'
                    ]
                }
            ],
            faqs: [
                { pregunta: '¿Es un botón de emergencia?', respuesta: 'No. No sustituye a la teleasistencia ni a un servicio de emergencias.' },
                { pregunta: '¿Hacen falta cámaras?', respuesta: 'No. Se puede montar solo con sensores.' },
                { pregunta: '¿Quién recibe los avisos?', respuesta: 'Los móviles de la familia que vosotros digáis.' }
            ],
            relacionados: [
                { texto: 'Aviso de fugas de agua', ruta: '/domotica/control-fugas' },
                { texto: 'Alarma y cámaras para casa', ruta: '/domotica/seguridad-inteligente' }
            ],
            waTexto: 'avisos en casa de una persona mayor'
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
