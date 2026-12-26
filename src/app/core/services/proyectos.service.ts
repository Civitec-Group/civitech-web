import { Injectable } from '@angular/core';
import { LugarCaso, MedioCaso, Proyecto, SistemaCaso, UsoCaso } from '../models/proyecto.model';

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

export const SISTEMAS: { id: SistemaCaso; nombre: string }[] = [
    { id: 'ha', nombre: 'Civitec Home' },
    { id: 'knx', nombre: 'KNX' },
    { id: 'yubii', nombre: 'Yubii Home' },
    { id: 'deltadore', nombre: 'Delta Dore' },
    { id: 'hikvision', nombre: 'Hikvision' }
];

const movil = { tipo: 'movil' as const, ancho: 780, alto: 1688 };

/** Paneles de nuestras demostraciones. Datos simulados; las imágenes de cámara son vistas de la casa 3D. */
export const PANELES: MedioCaso[] = [
    { ...movil, demo: true, src: 'assets/casos/panel-puerta.webp', video: 'assets/casos/panel-puerta.mp4', alt: 'Panel en el móvil: alguien llama al timbre, llega el aviso, se le ve en la cámara de la entrada y se le abre la puerta con el botón Abrir', pie: 'Cámaras, cerradura y alarma' },
    { ...movil, demo: true, src: 'assets/casos/panel-energia.webp', video: 'assets/casos/panel-energia.mp4', alt: 'Panel en el móvil con la energía que va del sol, la red y la batería a la casa y al coche', pie: 'Placas, batería y coche' },
    { ...movil, demo: true, src: 'assets/casos/panel-lavanderia.webp', alt: 'Panel en el móvil de una lavandería: la cámara de la entrada y la de las máquinas, sin nadie, con las luces y la puerta', pie: 'Lavandería' },
    { ...movil, demo: true, src: 'assets/casos/panel-turistico.webp', alt: 'Panel en el móvil de un piso turístico con la reserva, el código del huésped, la cerradura y el clima', pie: 'Piso turístico' },
    { ...movil, demo: true, src: 'assets/casos/panel-comunidad.webp', alt: 'Panel en el móvil con el consumo del ascensor, la piscina, el garaje y el alumbrado de una comunidad', pie: 'Comunidad de vecinos' },
    { ...movil, demo: true, src: 'assets/casos/panel-oficina.webp', alt: 'Panel en el móvil con el consumo del clima, los servidores y los puestos de una oficina', pie: 'Oficina' }
];

// Medios que comparten su caso y su página de solución o de sector (core/data/medios-paginas.data.ts).
export const ALARMA_3D: MedioCaso = {
    tipo: 'escena', src: 'assets/casos/alarma-3d.webp', video: 'assets/casos/alarma-3d.mp4',
    alt: 'Recreación en 3D de un recibidor de noche con un móvil delante: la luz pasa de azul a ámbar cuando se abre la puerta y a rojo cuando salta la alarma, y el móvil enseña cada estado',
    pie: 'Recreación en 3D, no es la casa de ningún cliente. Lo que se ve en el móvil sí es nuestro panel: protegida, entrada detectada y ha saltado.',
    ancho: 960, alto: 720
};
export const GARAJE_3D: MedioCaso = {
    tipo: 'tableta', src: 'assets/casos/garaje-3d.webp', video: 'assets/casos/garaje-3d.mp4',
    alt: 'Recreación en 3D de las ocho cámaras de un garaje en una tableta: una en grande, por la que entra un coche con las luces puestas, y las otras siete debajo',
    pie: 'Recreación en 3D, no son las cámaras del garaje del cliente: las de verdad no se enseñan. Una cámara en grande y las otras siete debajo.',
    ancho: 1280, alto: 800
};
export const GARAJE_MOVIL_3D: MedioCaso = { tipo: 'escena', src: 'assets/casos/garaje-movil-3d.webp', video: 'assets/casos/garaje-movil-3d.mp4', alt: 'Recreación en 3D: un coche espera en la rampa, se toca el botón Abrir en el móvil, la puerta del garaje sube y el coche entra', pie: 'Recreación en 3D. Tocas el móvil, la puerta sube y el coche entra.', ancho: 960, alto: 720 };
export const PERSIANAS_3D: MedioCaso = { tipo: 'escena', src: 'assets/casos/persianas-3d.webp', video: 'assets/casos/persianas-3d.mp4', alt: 'Recreación en 3D de un salón: las persianas suben, entra el sol, y bajo la tarima se ve el tubo del suelo radiante calentando por zonas', pie: 'Recreación en 3D, no es la casa del cliente. Las persianas suben y bajan, y bajo la tarima se ve el tubo del suelo radiante, que calienta zona a zona.', ancho: 960, alto: 720 };
export const PANEL_CALEFACCION: MedioCaso = { tipo: 'movil', src: 'assets/casos/calefaccion-panel.webp', video: 'assets/casos/calefaccion-panel.mp4', alt: 'Panel en el móvil con la temperatura del salón y los radiadores que piden calor', pie: 'El panel real, en el móvil: el salón pide calor y sus dos radiadores abren.', ancho: 780, alto: 1688 };

// Casos comprobados el 23-dic-2026. La evidencia y los límites de cada uno están en el asistente:
// projects/civitec-domotica-web-fotos/enjambre/. No añadir nada que no esté allí.
@Injectable({ providedIn: 'root' })
export class ProyectosService {

    private proyectos: Proyecto[] = [
        {
            slug: 'chalet-con-knx',
            nombre: 'Un chalet entero con KNX',
            resumen: 'Luces, persianas, clima y portero en el mismo sistema, con una pantalla en la pared y escenas de un solo toque.',
            lugar: 'vivienda',
            sector: 'Chalet',
            usos: ['luces', 'clima', 'accesos'],
            sistemas: ['knx'],
            tecnologias: ['KNX', 'Gira', 'DALI'],
            problema: 'En una casa de varias plantas, cada cosa acaba con su mando: las luces por un lado, las persianas por otro, el clima y el portero aparte. Aquí todo tenía que ir en un solo sistema, y decidirse antes de cerrar las paredes.',
            instalado: [
                'Treinta y un aparatos KNX, programados y probados uno a uno en su estancia.',
                'Diez persianas, la iluminación, el clima y el portero.',
                'Pantallas de pared Gira, una por planta, con 63 funciones repartidas.',
                'Cuatro escenas: «Buenas noches», «Buenos días», «Llego» y «Me voy».'
            ],
            resultado: [
                'Con un toque, una escena mueve varias cosas a la vez.',
                'Desde la pantalla de la entrada se manejan las luces, los enchufes y las persianas.',
                'El sistema funciona por cable y sin depender de internet.'
            ],
            saber: [
                'KNX se decide en obra: el cable del bus se deja antes de cerrar las paredes. En una casa terminada solemos proponer otra cosa.',
                'Aquí el cuadro y el cableado los montó el electricista de la obra; nosotros hicimos la programación y la puesta en marcha. Hacemos las dos cosas: la instalación KNX completa o solo la programación.',
                'La casa ya está en marcha. Queda la última visita de obra, para dos de las pantallas.'
            ],
            comparador: {
                antes: { tipo: 'foto', src: 'assets/casos/knx-antes.webp', alt: 'Cuadro eléctrico vacío, con el cable verde del bus KNX enrollado', pie: 'Noviembre', ancho: 800, alto: 825 },
                despues: { tipo: 'foto', src: 'assets/casos/knx-cuadro.webp', alt: 'Cuadro con los aparatos KNX de Gira montados, cableados y encendidos', pie: 'Diciembre', ancho: 800, alto: 825 }
            },
            medios: [
                { tipo: 'foto', src: 'assets/casos/knx-pantalla-cerca.webp', video: 'assets/casos/knx-pantalla-cerca.mp4', alt: 'Pantalla Gira en la pared de la entrada, con las luces, los enchufes y las persianas', pie: 'La pantalla de la entrada, ya en su sitio y funcionando.', ancho: 460, alto: 680 }
            ],
            enlace: { texto: 'Cómo trabajamos con KNX', ruta: '/knx-zaragoza' },
            ficha: {
                titulo: 'Un chalet entero con KNX, del cable a la pantalla',
                seoTitle: 'Caso real de KNX en un chalet: del cuadro a la pantalla | Civitec Domótica',
                seoDescription: 'Un chalet con 31 aparatos KNX, diez persianas, pantallas Gira y cuatro escenas. Fotos del cuadro antes y después y la pantalla funcionando.',
                publicado: '2026-12-23',
                actualizado: '2026-12-23'
            }
        },
        {
            slug: 'calefaccion-por-habitaciones',
            nombre: 'Calefacción por habitaciones',
            resumen: 'Una casa con radiadores donde la calefacción era todo o nada. Ahora cada habitación pide el calor que necesita.',
            lugar: 'vivienda',
            sector: 'Vivienda con radiadores',
            usos: ['clima'],
            sistemas: ['ha'],
            tecnologias: ['Netatmo', 'Matter', 'Civitec Home'],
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
                PANEL_CALEFACCION
            ],
            enlace: { texto: 'Termostato wifi y calefacción por habitaciones', ruta: '/domotica/climatizacion-inteligente' },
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
            resumen: 'Azul si la casa está protegida, ámbar si alguien entra y rojo si ha saltado. Y el aviso, en tu móvil.',
            lugar: 'vivienda',
            sector: 'Nuestro panel',
            usos: ['seguridad'],
            sistemas: ['ha'],
            tecnologias: ['Civitec Home'],
            problema: 'En muchas casas ya hay sensores de puerta, detectores de movimiento o una sirena, pero cada uno va por su lado y ninguno hace de alarma. Y el panel que viene de serie cuesta entenderlo.',
            instalado: [
                'Sensores de puertas, ventanas y movimiento. Si ya los tienes y son compatibles, usamos los tuyos.',
                'Tres modos: Ausente, Noche y En casa. Cada sensor vigila solo en los que tú digas.',
                'Sirenas, luces y altavoces que saltan a la vez.',
                'Un panel propio en el móvil, en claro y en oscuro.'
            ],
            resultado: [
                'Un color para cada estado: azul si está protegida, ámbar mientras hay tiempo de desarmar y rojo si ha saltado.',
                'Si te dejas una ventana abierta, lo ves antes de armar.',
                'La alarma avisa en tu móvil. Sin permanencia y el equipo es tuyo.'
            ],
            saber: [
                'No está conectada a una central receptora: el aviso te llega a ti, no a un vigilante ni a la policía.',
                'Para que el aviso te llegue fuera de casa hace falta internet en la vivienda.',
                'Si buscas una alarma con central y acuda, te diremos que eso no es lo nuestro.'
            ],
            medios: [
                ALARMA_3D
            ],
            enlace: { texto: 'Alarma y cámaras para casa', ruta: '/domotica/seguridad-inteligente' },
            ficha: {
                titulo: 'Una alarma que se entiende de un vistazo',
                seoTitle: 'Alarma en el móvil sin permanencia en Zaragoza | Civitec Domótica',
                seoDescription: 'Nuestro panel de alarma para casa: tres modos, sirenas y luces a la vez y aviso en el móvil. Míralo funcionando.',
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
            sistemas: ['ha'],
            tecnologias: ['Civitec Home'],
            problema: 'El local está abierto sin nadie detrás del mostrador. Encender las luces o mirar qué pasa de noche obligaba a acercarse.',
            instalado: [
                'Las luces se encienden al atardecer y se apagan al amanecer.',
                'La puerta se abre desde el móvil.',
                'Cámaras y una alarma que vigila de noche.'
            ],
            resultado: [
                'Si de noche una cámara ve a una persona, se enciende un foco, suenan las sirenas y llega una foto al móvil.',
                'Las luces y la puerta se manejan sin ir al local.'
            ],
            enlace: { texto: 'Domótica para lavanderías', ruta: '/empresas/lavanderias' },
            medios: [{ ...PANELES[2], pie: 'Nuestro panel de demostración para lavanderías, con datos simulados. Las cámaras son públicas y de otros locales, no de este.' }],
            ficha: {
                titulo: 'Una lavandería sin personal que se maneja a distancia',
                seoTitle: 'Domótica en una lavandería autoservicio: caso real | Civitec Domótica',
                seoDescription: 'Una lavandería autoservicio con las luces, la puerta, las cámaras y la alarma de noche en el móvil del dueño. Qué lleva y qué cambió.',
                publicado: '2026-12-23',
                actualizado: '2026-12-23'
            }
        },
        {
            slug: 'trasteros-con-codigo',
            nombre: 'Trasteros con código de acceso',
            resumen: 'El dueño da y quita códigos desde su móvil y ve quién ha entrado, sin repartir llaves.',
            lugar: 'negocio',
            sector: 'Trasteros de alquiler',
            usos: ['accesos', 'seguridad'],
            sistemas: ['hikvision'],
            ilustracion: { src: 'assets/casos/trasteros-ilustracion.svg', alt: 'Dibujo de un teclado con código delante de un pasillo de trasteros' },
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
            enlace: { texto: 'Control de acceso para trasteros', ruta: '/empresas/trasteros' },
            ficha: {
                titulo: 'Trasteros de alquiler sin repartir llaves',
                seoTitle: 'Control de acceso con código en trasteros: caso real | Civitec Domótica',
                seoDescription: 'Trasteros con un código para cada inquilino, tres cámaras y registro de entradas. El dueño da y quita códigos desde su móvil.',
                publicado: '2026-12-23',
                actualizado: '2026-12-23'
            }
        },
        {
            slug: 'taller-ia-carga-zaragoza',
            nombre: 'Taller con control de accesos',
            resumen: 'Tarjeta para entrar, cámaras motorizadas y una alarma que se arma sola por la noche.',
            lugar: 'negocio',
            sector: 'Taller industrial',
            usos: ['accesos', 'seguridad'],
            sistemas: ['ha'],
            medios: [
                { ...movil, src: 'assets/casos/taller-alarma.webp', alt: 'Panel de alarma del taller en el móvil: protegida, todo cerrado, y debajo la cámara 1 con las furgonetas aparcadas dentro', pie: 'El panel real del taller. Hemos tapado los rótulos y las matrículas.' },
                { ...movil, src: 'assets/casos/taller-acceso.webp', alt: 'Panel de accesos del taller en el móvil: nadie dentro, botón para abrir la puerta, alarma armada y registro del día', pie: 'El de accesos, un día festivo: nadie dentro y la alarma puesta.' }
            ],
            tecnologias: ['Reolink', 'Frigate', 'Civitec Home'],
            problema: 'Hacía falta saber quién entra al taller y cuándo, y que la alarma no dependiera de que el último se acordara de ponerla.',
            instalado: [
                'Un lector en la entrada, con una tarjeta para cada persona.',
                'Tres cámaras motorizadas que se mueven desde el móvil.',
                'Una alarma que se arma sola por la noche.',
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
            enlace: { texto: 'Domótica para naves, talleres y oficinas', ruta: '/empresas/oficinas' },
            ficha: {
                titulo: 'Accesos, cámaras y alarma en un taller industrial',
                seoTitle: 'Control de accesos y cámaras en un taller de Zaragoza | Civitec Domótica',
                seoDescription: 'Un taller industrial con entrada por tarjeta, cámaras motorizadas y una alarma que se arma sola por la noche, todo en un mismo panel.',
                publicado: '2026-02-01',
                actualizado: '2026-12-23'
            }
        },
        {
            slug: 'calefaccion-que-no-saltaba',
            nombre: 'La calefacción que no saltaba',
            resumen: 'La casa se calentaba si lo pedías desde el móvil, pero ningún horario se cumplía. La avería estaba en el reloj.',
            lugar: 'vivienda',
            sector: 'Vivienda con Delta Dore',
            usos: ['clima'],
            sistemas: ['deltadore'],
            ilustracion: { src: 'assets/casos/reloj-ilustracion.svg', alt: 'Dibujo de un aparato que marca 2014 encima de un radiador' },
            tecnologias: ['Delta Dore Tydom'],
            problema: 'La calefacción obedecía a mano desde el móvil, pero las rutinas no saltaban nunca. Parecía cosa del termostato, y el termostato estaba bien.',
            instalado: [
                'Revisión del termostato y de las rutinas: todo correcto.',
                'Revisión de la pasarela, que marcaba una fecha de 2014. Con ese reloj, ningún horario puede cumplirse.',
                'La causa: la conexión 4G de la casa no dejaba pasar el servicio que pone en hora los aparatos.'
            ],
            resultado: [
                'La pasarela quedó en hora desde otra conexión, y lo comprobamos en el propio aparato.',
                'El termostato estaba bien: cambiarlo no habría arreglado nada.'
            ],
            saber: [
                'Si tu casa tira de internet 4G y tus horarios no se cumplen, mira primero la hora de la pasarela.',
                'Tras un corte de luz puede volver a perderla. Lo definitivo es una conexión que deje pasar el servicio de hora.'
            ],
            enlace: { texto: 'Delta Dore Tydom: revisión y arreglo', ruta: '/domotica/delta-dore-tydom' },
            ficha: {
                titulo: 'Los horarios de la calefacción no saltaban, y era el reloj',
                seoTitle: 'Delta Dore Tydom: los horarios no funcionan, caso real | Civitec Domótica',
                seoDescription: 'La calefacción Delta Dore obedecía desde el móvil, pero los horarios no saltaban. La pasarela creía estar en 2014 por culpa de la conexión 4G.',
                publicado: '2026-12-23',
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
            sistemas: ['hikvision'],
            medios: [GARAJE_3D],
            tecnologias: ['Hikvision', 'Hik-Connect'],
            problema: 'La comunidad quería ver el garaje a distancia, y su conexión a internet no permite entrar desde fuera de la forma habitual.',
            instalado: [
                'Un grabador en el garaje que guarda el vídeo de ocho cámaras.',
                'Acceso desde el móvil sin abrir puertos en el router.'
            ],
            resultado: [
                'Las ocho cámaras se ven en directo desde el móvil.',
                'El sistema está a nombre de la comunidad, no del instalador: si un día cambian de empresa, sigue siendo suyo.'
            ],
            enlace: { texto: 'Cámaras para comunidades y garajes', ruta: '/empresas/comunidades' },
            ficha: {
                titulo: 'Las cámaras de un garaje, a nombre de la comunidad',
                seoTitle: 'Cámaras en el garaje de una comunidad: caso real | Civitec Domótica',
                seoDescription: 'Ocho cámaras que se ven desde el móvil sin abrir puertos en el router, con el sistema a nombre de la comunidad de propietarios.',
                publicado: '2026-12-23',
                actualizado: '2026-12-23'
            }
        },
        {
            slug: 'vivienda-con-placas',
            nombre: 'Aire acondicionado con el sol que sobra',
            resumen: 'Una casa con placas donde el aire se pone en marcha cuando sobra energía.',
            lugar: 'vivienda',
            sector: 'Vivienda con placas solares',
            usos: ['energia', 'clima', 'luces'],
            sistemas: ['ha'],
            tecnologias: ['Civitec Home'],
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
            enlace: { texto: 'Cómo aprovechar los excedentes solares', ruta: '/domotica/optimizacion-solar' },
            medios: [{ ...PANELES[1], pie: 'Nuestro panel de demostración de energía, con datos simulados. Enseña más aparatos de los que lleva esta casa.' }],
            ficha: {
                titulo: 'El aire se enciende cuando sobra sol',
                seoTitle: 'Aprovechar excedentes solares con domótica: caso real | Civitec Domótica',
                seoDescription: 'Una casa con placas donde el aire acondicionado se pone en marcha con la energía que sobra, y luces y persianas van en el mismo panel.',
                publicado: '2026-12-23',
                actualizado: '2026-12-23'
            }
        },
        {
            slug: 'persianas-y-suelo-radiante',
            nombre: 'Persianas y suelo radiante',
            resumen: 'Seis persianas y cinco zonas de suelo radiante en una sola central.',
            lugar: 'vivienda',
            sector: 'Vivienda con suelo radiante',
            usos: ['luces', 'clima'],
            sistemas: ['yubii'],
            medios: [PERSIANAS_3D],
            tecnologias: ['Yubii Home (Nice)', 'Z-Wave'],
            problema: 'Había que ir persiana por persiana y termostato por termostato.',
            instalado: [
                'Un módulo en cada una de las seis persianas.',
                'Cinco termostatos, uno por zona de suelo radiante.',
                'Una central Yubii que lo reúne todo.'
            ],
            resultado: [
                'Las seis persianas se mueven desde el móvil.',
                'Cada zona del suelo radiante tiene su termostato, en la misma central que las persianas.'
            ],
            saber: [
                'La persiana tiene que tener ya motor. Si es de cinta, antes hay que ponérselo, y eso lo hace un persianista de confianza con el que trabajamos.'
            ],
            enlace: { texto: 'Persianas motorizadas y automáticas', ruta: '/domotica/persianas-automaticas' },
            ficha: {
                titulo: 'Persianas y suelo radiante en una sola central Yubii',
                seoTitle: 'Yubii Home en una vivienda: persianas y suelo radiante | Civitec Domótica',
                seoDescription: 'Seis persianas y cinco zonas de suelo radiante reunidas en una central Yubii Home de Nice. Las persianas se mueven desde el móvil.',
                publicado: '2026-12-23',
                actualizado: '2026-12-23'
            }
        }
    ];

    getProyectos(): Proyecto[] { return this.proyectos; }

    /** «Netatmo, Matter y Civitec Home» */
    enLlano(t: string[]): string {
        return t.length < 2 ? t.join('') : t.slice(0, -1).join(', ') + ' y ' + t[t.length - 1];
    }

    getProyectoBySlug(slug: string): Proyecto | undefined { return this.proyectos.find(p => p.slug === slug); }
}
