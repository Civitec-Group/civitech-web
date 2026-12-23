import { Injectable } from '@angular/core';
import { LugarCaso, Proyecto, UsoCaso } from '../models/proyecto.model';

export const LUGARES: { id: LugarCaso; nombre: string }[] = [
    { id: 'vivienda', nombre: 'En casa' },
    { id: 'negocio', nombre: 'En un negocio' },
    { id: 'comunidad', nombre: 'En una comunidad' }
];

export const USOS: { id: UsoCaso; nombre: string }[] = [
    { id: 'clima', nombre: 'Calefacción y clima' },
    { id: 'seguridad', nombre: 'Alarma y cámaras' },
    { id: 'accesos', nombre: 'Puertas y accesos' },
    { id: 'luces', nombre: 'Luces y persianas' },
    { id: 'energia', nombre: 'Placas solares' }
];

// Casos comprobados el 23-dic-2026. La evidencia y los límites de cada uno están en el asistente:
// projects/civitec-domotica-web-fotos/enjambre/. No añadir nada que no esté allí.
@Injectable({ providedIn: 'root' })
export class ProyectosService {

    private proyectos: Proyecto[] = [
        {
            slug: 'calefaccion-por-habitaciones',
            nombre: 'Calefacción por habitaciones',
            resumen: 'Una casa con radiadores donde la calefacción era todo o nada. Ahora cada habitación pide el calor que necesita.',
            lugar: 'vivienda',
            sector: 'Vivienda con radiadores',
            usos: ['clima'],
            tecnologias: ['Netatmo', 'Matter', 'Home Assistant'],
            problema: 'La caldera calentaba toda la casa a la vez. No había forma de tener el salón a gusto sin calentar también las habitaciones vacías.',
            instalado: [
                'Un termostato que enciende y apaga la caldera.',
                'Cinco cabezales en los radiadores, que abren o cierran el paso del agua de cada uno.',
                'Un panel en el móvil con la temperatura de cada habitación y su gráfica.',
                'Un botón «Me voy de casa» que baja todas a la vez.'
            ],
            resultado: [
                'Cada habitación tiene su temperatura, y el salón responde a lo que se le pide.',
                'Se ve en el móvil qué radiador está pidiendo calor en cada momento.',
                'Se maneja igual desde el sofá que desde fuera de casa.'
            ],
            saber: [
                'Sirve para calefacción de radiadores con agua. El cabezal se enrosca en la válvula: antes de nada miramos si la tuya es compatible.',
                'Si un radiador ya calienta mal por su llave, el cabezal no lo arregla. Lo revisamos en la visita.',
                'No damos una cifra de ahorro: depende de la casa, de la caldera y de cómo se use.'
            ],
            medios: [
                { tipo: 'foto', src: 'assets/casos/calefaccion-cabezal.webp', alt: 'Cabezal termostático en la válvula de un radiador, marcando 23 grados', pie: 'Uno de los cinco cabezales, ya puesto en su radiador.', ancho: 788, alto: 1400 },
                { tipo: 'pantalla', src: 'assets/casos/calefaccion-panel.webp', video: 'assets/casos/calefaccion-panel.mp4', alt: 'Panel en el móvil con la temperatura del salón y los radiadores que piden calor', pie: 'El panel real, en el móvil: el salón pide calor y sus dos radiadores abren.', ancho: 780, alto: 1380 }
            ],
            enlace: { texto: 'Cómo hacemos la climatización por zonas', ruta: '/domotica/climatizacion-inteligente' },
            ficha: {
                titulo: 'Calefacción por habitaciones en una casa con radiadores',
                seoTitle: 'Calefacción por habitaciones en Zaragoza: caso real | Civitec Domótica',
                seoDescription: 'Cómo pasamos una casa con radiadores de calentarlo todo a la vez a controlar cada habitación desde el móvil: termostato, cinco cabezales y un panel.',
                publicado: '2026-12-23',
                actualizado: '2026-12-23'
            }
        },
        {
            slug: 'alarma-en-el-movil',
            nombre: 'Nuestro panel de alarma',
            resumen: 'Azul si la casa está protegida, amarillo si alguien entra y rojo si ha saltado. Y el aviso, en tu móvil.',
            lugar: 'vivienda',
            sector: 'Nuestro panel',
            usos: ['seguridad'],
            tecnologias: ['Home Assistant'],
            problema: 'En muchas casas ya hay sensores de puerta, detectores de movimiento o una sirena, pero cada uno va por su lado y ninguno hace de alarma. Y el panel que viene de serie cuesta entenderlo.',
            instalado: [
                'Sensores de puertas, ventanas y movimiento. Si ya los tienes y son compatibles, usamos los tuyos.',
                'Tres modos: Ausente, Noche y En casa. Cada sensor vigila solo en los que tú digas.',
                'Sirenas, luces y altavoces que saltan a la vez.',
                'Un panel propio en el móvil, en claro y en oscuro.'
            ],
            resultado: [
                'Un color para cada estado: azul si está protegida, amarillo mientras hay tiempo de desarmar y rojo si ha saltado.',
                'Si te dejas una ventana abierta, lo ves antes de armar.',
                'La alarma avisa en tu móvil y no lleva cuota de central.'
            ],
            saber: [
                'No está conectada a una central receptora: el aviso te llega a ti, no a un vigilante ni a la policía.',
                'Para que el aviso te llegue fuera de casa hace falta internet en la vivienda.',
                'Si buscas una alarma con central y acuda, te diremos que eso no es lo nuestro.'
            ],
            medios: [
                { tipo: 'pantalla', src: 'assets/casos/alarma-protegida.webp', video: 'assets/casos/alarma-panel.mp4', alt: 'Panel de alarma en el móvil: protegida, entrada detectada y ha saltado', pie: 'Nuestro panel, con los tres momentos: protegida, entrada detectada y ha saltado.', ancho: 702, alto: 798 },
                { tipo: 'pantalla', src: 'assets/casos/alarma-ha-saltado.webp', alt: 'Panel de alarma en rojo con el botón de desarmar y parar', pie: 'Cuando salta, dice por dónde y deja un solo botón grande.', ancho: 702, alto: 798 }
            ],
            enlace: { texto: 'Todo sobre seguridad inteligente', ruta: '/domotica/seguridad-inteligente' },
            ficha: {
                titulo: 'Una alarma que se entiende de un vistazo',
                seoTitle: 'Alarma en el móvil sin cuota de central en Zaragoza | Civitec Domótica',
                seoDescription: 'Nuestro panel de alarma para casa: tres modos, sirenas y luces a la vez y aviso en el móvil, sin cuota de central. Míralo funcionando.',
                publicado: '2026-12-23',
                actualizado: '2026-12-23'
            }
        },
        {
            slug: 'lavanderia-autoservicio',
            nombre: 'Lavandería autoservicio',
            resumen: 'Un local sin personal que su dueño maneja a distancia: luces, puerta, cámaras y alarma de noche.',
            lugar: 'negocio',
            sector: 'Lavandería autoservicio',
            usos: ['seguridad', 'accesos', 'luces'],
            tecnologias: ['Home Assistant'],
            problema: 'El local está abierto sin nadie detrás del mostrador. Encender las luces o mirar qué pasa de noche obligaba a acercarse.',
            instalado: [
                'Las luces se encienden al atardecer y se apagan al amanecer.',
                'La puerta se abre desde el móvil.',
                'Cámaras y una alarma que vigila de 00:00 a 06:00.'
            ],
            resultado: [
                'Si de noche una cámara ve a una persona, se enciende un foco, suenan las sirenas y llega una foto al móvil.',
                'Las luces y la puerta se manejan sin ir al local.'
            ],
            enlace: { texto: 'Domótica para lavanderías', ruta: '/empresas/lavanderias' }
        },
        {
            slug: 'trasteros-con-codigo',
            nombre: 'Trasteros con código de acceso',
            resumen: 'El dueño da y quita códigos desde su móvil y ve quién ha entrado, sin repartir llaves.',
            lugar: 'negocio',
            sector: 'Trasteros de alquiler',
            usos: ['accesos', 'seguridad'],
            tecnologias: ['Hikvision', 'Hik-Connect'],
            problema: 'Dar acceso a cada inquilino sin repartir llaves y poder ver los pasillos a distancia.',
            instalado: [
                'Un teclado en la puerta, con un código para cada inquilino.',
                'Tres cámaras y un grabador en el propio edificio.',
                'Una sola app para los códigos, las cámaras y el registro.'
            ],
            resultado: [
                'El dueño crea los códigos él mismo y abren la puerta.',
                'Cada entrada queda apuntada en el registro de accesos.'
            ],
            saber: ['Aquí nos encargamos de configurarlo y entregarlo. El montaje lo hizo una empresa colaboradora.'],
            enlace: { texto: 'Control de acceso para trasteros', ruta: '/empresas/trasteros' }
        },
        {
            slug: 'taller-ia-carga-zaragoza',
            nombre: 'Taller con control de accesos',
            resumen: 'Tarjeta para entrar, cámaras motorizadas y una alarma que se arma sola por la noche.',
            lugar: 'negocio',
            sector: 'Taller industrial',
            usos: ['accesos', 'seguridad'],
            tecnologias: ['Reolink', 'Frigate', 'Home Assistant'],
            problema: 'Hacía falta saber quién entra al taller y cuándo, y que la alarma no dependiera de que el último se acordara de ponerla.',
            instalado: [
                'Un lector en la entrada, con una tarjeta para cada persona.',
                'Tres cámaras motorizadas que se mueven desde el móvil.',
                'Una alarma que se arma sola de 21:00 a 06:00.',
                'Un panel que junta los accesos, las cámaras y la alarma.'
            ],
            resultado: [
                'Cada entrada queda registrada con su hora.',
                'La alarma se pone sola todas las noches a la misma hora.',
                'Accesos, cámaras y alarma se miran en la misma pantalla.'
            ],
            saber: [
                'El vídeo se guarda en un equipo dentro del taller, no en la nube.',
                'Las cámaras y el registro de accesos obligan a informar a la plantilla y a poner los carteles. Conviene hablarlo con tu asesoría antes de instalar.'
            ],
            enlace: { texto: 'Domótica para oficinas y talleres', ruta: '/empresas/oficinas' },
            ficha: {
                titulo: 'Accesos, cámaras y alarma en un taller industrial',
                seoTitle: 'Control de accesos y cámaras en un taller de Zaragoza | Civitec Domótica',
                seoDescription: 'Un taller industrial con entrada por tarjeta, cámaras motorizadas y una alarma que se arma sola por la noche, todo en un mismo panel.',
                publicado: '2026-02-01',
                actualizado: '2026-12-23'
            }
        },
        {
            slug: 'garaje-comunitario',
            nombre: 'Garaje de una comunidad',
            resumen: 'Ocho cámaras que se ven desde el móvil, con el sistema a nombre de la comunidad.',
            lugar: 'comunidad',
            sector: 'Garaje comunitario',
            usos: ['seguridad'],
            tecnologias: ['Hikvision', 'Hik-Connect'],
            problema: 'La comunidad quería ver el garaje a distancia, y su conexión a internet no permite entrar desde fuera de la forma habitual.',
            instalado: [
                'Un grabador en el garaje que guarda el vídeo de ocho cámaras.',
                'Acceso desde el móvil sin abrir puertos en el router.'
            ],
            resultado: [
                'Las ocho cámaras se ven en directo desde el móvil.',
                'El sistema está a nombre de la comunidad, no del instalador: si un día cambian de empresa, sigue siendo suyo.'
            ]
        },
        {
            slug: 'vivienda-con-placas',
            nombre: 'Aire acondicionado con el sol que sobra',
            resumen: 'Una casa con placas donde el aire se pone en marcha cuando sobra energía.',
            lugar: 'vivienda',
            sector: 'Vivienda con placas solares',
            usos: ['energia', 'clima', 'luces'],
            tecnologias: ['Home Assistant'],
            problema: 'Las placas producían de más a mediodía y esa energía se iba a la red mientras la casa se calentaba.',
            instalado: [
                'Una regla que mira cuánta energía sobra y qué temperatura hace antes de encender el clima.',
                'Luces y siete persianas en el mismo panel, también por voz.',
                'Un modo vacaciones que enciende y apaga luces como si hubiera gente.'
            ],
            resultado: [
                'El aire se enciende cuando hay sol de sobra y la casa lo necesita, no a una hora fija.',
                'Luces, persianas, clima y placas se manejan desde un solo sitio.'
            ],
            enlace: { texto: 'Cómo aprovechar los excedentes solares', ruta: '/domotica/optimizacion-solar' }
        },
        {
            slug: 'persianas-y-suelo-radiante',
            nombre: 'Persianas y suelo radiante',
            resumen: 'Seis persianas y cinco zonas de suelo radiante en una sola central.',
            lugar: 'vivienda',
            sector: 'Vivienda con suelo radiante',
            usos: ['luces', 'clima'],
            tecnologias: ['Yubii Home (Nice)', 'Z-Wave'],
            problema: 'Había que ir persiana por persiana y termostato por termostato.',
            instalado: [
                'Un módulo en cada una de las seis persianas.',
                'Cinco termostatos, uno por zona de suelo radiante.',
                'Una central Yubii que los reúne en el móvil.'
            ],
            resultado: [
                'Las seis persianas se mueven desde el móvil.',
                'Cada zona del suelo radiante se enciende y se apaga a distancia.'
            ],
            enlace: { texto: 'Persianas automáticas', ruta: '/domotica/persianas-automaticas' }
        }
    ];

    getProyectos(): Proyecto[] { return this.proyectos; }

    /** «Netatmo, Matter y Home Assistant» */
    enLlano(t: string[]): string {
        return t.length < 2 ? t.join('') : t.slice(0, -1).join(', ') + ' y ' + t[t.length - 1];
    }

    getFichas(): Proyecto[] { return this.proyectos.filter(p => p.ficha); }

    /** Solo devuelve los que tienen página propia: los demás no existen como URL. */
    getProyectoBySlug(slug: string): Proyecto | undefined {
        return this.proyectos.find(p => p.slug === slug && p.ficha);
    }
}
