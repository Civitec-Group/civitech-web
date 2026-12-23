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
    caso?: { titulo: string; ancla: string };
    /** Texto de la oferta en el JSON-LD Service. Por defecto, «Presupuesto gratuito en 24 horas desde que tenemos todos los datos.» (plazo confirmado por Xim el 30-nov-2026) */
    ofertaSchema?: string;
}

@Injectable({ providedIn: 'root' })
export class EmpresaSegmentosService {

    private segmentos: EmpresaSegmento[] = [
        {
            slug: 'lavanderias',
            nombre: 'Lavanderías',
            seoTitle: 'Domótica para Lavanderías Autoservicio en Zaragoza',
            icon: 'fa-soap',
            colorClass: 'azul',
            heroSubtitulo: 'Gestiona tu lavandería desde el móvil. Sin desplazamientos. Sin sorpresas.',
            introParrafo: 'Las lavanderías son negocios con mucha autonomía pero también muchos problemas operativos: hay que estar presente para abrir y cerrar, las máquinas consumen aunque no haya nadie, y cualquier incidencia obliga a desplazarse. Con domótica cambia todo eso.',
            painPoints: [
                { icon: 'fa-car', titulo: 'Desplazamientos innecesarios', desc: 'Aperturas y cierres, incidencias con máquinas, revisiones... Si vives lejos, cada visita cuesta tiempo y dinero.' },
                { icon: 'fa-bolt', titulo: 'Consumo aunque nadie esté', desc: 'Las máquinas en standby, la iluminación permanente y la calefacción mal gestionada disparan la factura.' },
                { icon: 'fa-eye-slash', titulo: 'Sin visibilidad remota', desc: 'No sabes si hay clientes, si alguna máquina falla o si alguien accede fuera de horario.' }
            ],
            solucionIntro: 'Instalamos un sistema que te permite controlar todo desde el móvil: apertura remota, medición de consumo y videovigilancia con la grabación en el propio local. Tú decides cuándo abrir.',
            dispositivos: [
                { icon: 'fa-plug', nombre: 'Shelly Pro', desc: 'Relé inteligente para encender/apagar circuitos de máquinas y luces remotamente. Mide el consumo real en tiempo real.' },
                { icon: 'fa-video', nombre: 'Cámaras con detección de personas', desc: 'Distinguen personas de movimientos sin importancia. Grabación en el local, sin depender de la nube. Alerta al móvil en segundos.' },
                { icon: 'fa-door-open', nombre: 'Cerradura inteligente', desc: 'Abre y cierra el local desde cualquier lugar. Puedes programar horarios automáticos o abrir puntualmente.' },
                { icon: 'fa-mobile-screen', nombre: 'App de control central', desc: 'Un panel desde el que ver cámaras, gestionar el acceso y consultar el consumo.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Instalación sin obras', desc: 'Visitamos el local, instalamos los dispositivos sin obras, integramos todo en la plataforma de control.' },
                { paso: 2, titulo: 'Configuras tus horarios', desc: 'Decides a qué hora se encienden las luces, cuándo se activa la cerradura, qué circuitos se apagan a las 22h.' },
                { paso: 3, titulo: 'Gestionas desde el móvil', desc: 'Desde cualquier lugar, ves si hay alguien en el local, abres si un cliente te llama, recibes alertas si algo falla.' },
                { paso: 4, titulo: 'Gastas menos', desc: 'Lo que no se usa se apaga solo y ya no tienes que ir al local para abrir o mirar qué pasa.' }
            ],
            beneficios: [
                { numero: 'Local', label: 'Grabación de las cámaras dentro del local' },
                { numero: 'Móvil', label: 'Abres, cierras y miras las cámaras desde él' },
                { numero: 'Sin obras', label: 'Instalación en el local' },
                { numero: '24/7', label: 'Acceso y monitorización' }
            ],
            seo: {
                title: 'Domótica para Lavanderías Autoservicio en Zaragoza | Civitec Domótica',
                description: 'Abre, cierra y vigila tu lavandería autoservicio desde el móvil: cámaras con aviso, luces y persianas por horario y consumo de cada máquina. En Zaragoza.',
                keywords: 'domótica lavanderías zaragoza, lavandería autoservicio zaragoza, control remoto lavandería, apertura remota lavandería, cámaras vigilancia lavandería, consumo máquinas lavandería'
            },
            faqs: [
                { pregunta: '¿Puedo abrir y cerrar la lavandería desde el móvil?', respuesta: 'Sí. La apertura, las luces y las persianas se programan por horario, y también las puedes mover a mano desde la app cuando lo necesites.' },
                { pregunta: '¿Dónde se guardan las grabaciones de las cámaras?', respuesta: 'En un grabador dentro del propio local. Las ves en directo y repasas lo grabado desde el móvil.' },
                { pregunta: '¿Tengo que cerrar para que lo instaléis?', respuesta: 'Lo hablamos en la visita: organizamos la instalación para que afecte lo menos posible a tu horario.' },
                { pregunta: '¿Podéis poner taquillas inteligentes para dejar y recoger la ropa?', respuesta: 'Sí, como proyecto a medida: taquillas con cerradura electrónica y código, controladas desde el mismo sistema que el resto de la lavandería. Lo estudiamos contigo en la visita.' }
            ],
            caso: { titulo: 'Lavandería autoservicio: luces, puerta y alarma de noche', ancla: 'lavanderia-autoservicio' }
        },
        {
            slug: 'hosteleria',
            nombre: 'Hostelería',
            seoTitle: 'Domótica para Bares y Restaurantes en Zaragoza',
            icon: 'fa-utensils',
            colorClass: 'naranja',
            heroSubtitulo: 'El ambiente perfecto, en el momento justo, sin que nadie tenga que recordarlo.',
            introParrafo: 'La hostelería vive de la experiencia. La iluminación, la temperatura y el ambiente son tan importantes como la carta. Con domótica creas la atmósfera perfecta de forma automática, ahorras en climatización y proteges el local fuera de horario.',
            painPoints: [
                { icon: 'fa-thermometer-half', titulo: 'Climatización que nadie apaga', desc: 'El aire o la calefacción funcionan horas después del cierre porque alguien se olvida. O recalientas un local vacío.' },
                { icon: 'fa-lightbulb', titulo: 'Iluminación rígida sin ambiente', desc: 'Las mismas luces en el servicio del mediodía que a las 10 de la noche. Sin escenas, sin personalidad.' },
                { icon: 'fa-shield', titulo: 'Sin seguridad fuera de horario', desc: 'El local se queda vacío de noche sin vigilancia real, y las alarmas tradicionales te atan a pagar una central externa.' }
            ],
            solucionIntro: 'Automatizamos la iluminación por escenas, la climatización por horario real y añadimos cámaras que graban en el propio local. Tu local se gestiona solo.',
            dispositivos: [
                { icon: 'fa-sun', nombre: 'Iluminación inteligente', desc: 'Escenas programadas por momento: apertura tranquila, servicio animado, cierre tenue. Philips Hue o Shelly según la instalación.' },
                { icon: 'fa-temperature-half', nombre: 'Termostato inteligente', desc: 'Se apaga automáticamente al cierre y se pre-calienta antes de abrir. Nunca climatizas de más.' },
                { icon: 'fa-video', nombre: 'Cámaras con detección de personas', desc: 'Vigilancia interior y exterior con detección de personas. Grabación en el local, sin pagar nube por las cámaras. Alertas instantáneas.' },
                { icon: 'fa-mobile-screen', nombre: 'Panel de control único', desc: 'Enciendes todo con un tap al abrir y lo apagas todo al cerrar. O lo automatizas por completo.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Diseñamos tus escenas', desc: 'Definimos contigo las escenas de luz y temperatura para cada momento del día y día de la semana.' },
                { paso: 2, titulo: 'Instalamos sin cerrar', desc: 'Trabajamos fuera del horario de servicio. No interrumpimos la operativa del local.' },
                { paso: 3, titulo: 'Desde el día 1 funciona solo', desc: 'Al abrir, se activa la escena de apertura. Al cerrar, todo se apaga. También puedes intervenir manualmente.' },
                { paso: 4, titulo: 'Recibes alertas si algo falla', desc: 'Si hay movimiento fuera de horario o un dispositivo da error, te avisamos al instante.' }
            ],
            beneficios: [
                { numero: 'Auto', label: 'Clima según el horario real' },
                { numero: 'Local', label: 'Grabación dentro del local' },
                { numero: '3', label: 'Escenas de luz configurables' },
                { numero: 'Sin cerrar', label: 'Instalamos con el local abierto' }
            ],
            seo: {
                title: 'Domótica para Bares y Restaurantes Zaragoza | Civitec Domótica',
                description: 'Automatiza la iluminación, climatización y seguridad de tu bar o restaurante en Zaragoza. Escenas de luz automáticas, termostato inteligente y cámaras con grabación en el local.',
                keywords: 'domótica hostelería zaragoza, automatización restaurantes, iluminación inteligente bar, climatización automática restaurante, cámaras grabación local hostelería'
            }
        },
        {
            slug: 'apartamentos',
            nombre: 'Apartamentos Turísticos',
            seoTitle: 'Domótica para Apartamentos Turísticos en Zaragoza',
            icon: 'fa-bed',
            colorClass: 'morado',
            heroSubtitulo: 'Check-in autónomo 24h, sin llaves físicas, sin coordinación a distancia.',
            introParrafo: 'Gestionar apartamentos turísticos a distancia es un reto constante: coordinar llaves, atender incidencias, controlar si el piso consume cuando está vacío. La domótica elimina todos esos problemas y mejora la valoración del huésped.',
            painPoints: [
                { icon: 'fa-key', titulo: 'La logística de las llaves', desc: 'Coordinar entrega y recogida de llaves con huéspedes que llegan a cualquier hora es un quebradero de cabeza.' },
                { icon: 'fa-bolt', titulo: 'Consumo entre estancias', desc: 'El AC o la calefacción funcionando entre huéspedes, luces encendidas, dispositivos en standby.' },
                { icon: 'fa-phone-slash', titulo: 'Incidencias sin respuesta rápida', desc: 'El huésped llama por un problema de acceso a las 2 de la mañana y no hay manera de resolverlo rápido.' }
            ],
            solucionIntro: 'Eliminamos las llaves físicas, gestionamos el consumo por estancia y damos al huésped una experiencia autónoma que se refleja en las reseñas.',
            dispositivos: [
                { icon: 'fa-lock', nombre: 'Cerradura Nuki / smart lock', desc: 'Código único por huésped que se genera y expira automáticamente. Sin duplicar llaves, sin riesgo de acceso no autorizado.' },
                { icon: 'fa-temperature-half', nombre: 'Termostato inteligente', desc: 'Se apaga cuando la estancia está vacía y se pre-acondiciona antes de la llegada del siguiente huésped.' },
                { icon: 'fa-plug', nombre: 'Shelly para circuitos', desc: 'Corta la corriente de todo (luces, TV, etc.) cuando el huésped hace check-out. Ahorro inmediato y automático.' },
                { icon: 'fa-video', nombre: 'Cámara de acceso exterior', desc: 'Monitoriza el acceso al edificio o puerta principal. Sin grabar el interior del piso.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Configuras cada reserva', desc: 'Defines el código de acceso válido para las fechas de la reserva. Se envía automáticamente al huésped.' },
                { paso: 2, titulo: 'El huésped entra solo', desc: 'Sin esperar, sin coordinación de horarios. El código abre la puerta y tiene todo el apartamento disponible.' },
                { paso: 3, titulo: 'Al check-out todo se apaga', desc: 'El código deja de funcionar y el sistema apaga los circuitos no esenciales automáticamente.' },
                { paso: 4, titulo: 'Tú gestionas todo a distancia', desc: 'Desde el móvil controlas quién tiene acceso, qué consume y puedes abrir manualmente si hay alguna incidencia.' }
            ],
            beneficios: [
                { numero: '0', label: 'Llaves físicas' },
                { numero: '24h', label: 'Check-in autónomo' },
                { numero: 'Auto', label: 'Todo apagado entre estancias' },
                { numero: 'Móvil', label: 'Accesos y consumo, desde el móvil' }
            ],
            seo: {
                title: 'Domótica Apartamentos Turísticos Zaragoza | Civitec Domótica',
                description: 'Gestiona tus apartamentos turísticos en Zaragoza de forma autónoma: cerraduras inteligentes, códigos temporales, control de consumo entre estancias. Todo desde el móvil.',
                keywords: 'domótica apartamentos turísticos zaragoza, check-in sin llaves, cerradura inteligente apartamento, gestión remota apartamento, Nuki zaragoza'
            }
        },
        {
            slug: 'gimnasios',
            nombre: 'Gimnasios',
            seoTitle: 'Domótica para Gimnasios en Zaragoza',
            icon: 'fa-dumbbell',
            colorClass: 'verde',
            heroSubtitulo: 'Acceso automatizado, climatización inteligente y menos personal de recepción.',
            introParrafo: 'Los gimnasios tienen retos únicos: gestionar el acceso de cientos de abonados, climatizar grandes espacios por zonas y controlar el consumo en horarios de baja ocupación. La domótica resuelve todo esto sin aumentar personal.',
            painPoints: [
                { icon: 'fa-users', titulo: 'Control de acceso manual', desc: 'Necesitar personal en recepción solo para controlar quién entra encarece mucho la operativa.' },
                { icon: 'fa-temperature-high', titulo: 'Climatización sobredimensionada', desc: 'Climatizar la sala completa cuando solo hay 3 personas a las 7 de la mañana es un gasto innecesario.' },
                { icon: 'fa-door-open', titulo: 'Acceso no autorizado', desc: 'Sin control digital, es imposible saber si alguien presta su tarjeta o accede fuera de su horario contratado.' }
            ],
            solucionIntro: 'Instalamos tornos o lectores de acceso inteligente, climatización por zonas y aforo, y un sistema de gestión completo sin hardware caro.',
            dispositivos: [
                { icon: 'fa-id-card', nombre: 'Lector RFID / NFC', desc: 'Cada abonado tiene su tarjeta o usa el móvil. El sistema registra entradas y salidas con timestamp.' },
                { icon: 'fa-temperature-half', nombre: 'Termostatos por zona', desc: 'Sala de máquinas, vestuarios, sala de clases: cada zona tiene su temperatura según la ocupación real.' },
                { icon: 'fa-gauge', nombre: 'Sensor de aforo', desc: 'Sabe cuántas personas hay en tiempo real. Activa la ventilación extra cuando se supera el umbral.' },
                { icon: 'fa-video', nombre: 'Cámaras de seguridad IA', desc: 'Cobertura total del local con grabación local. Detecta accesos fuera de horario automáticamente.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Alta de abonados en el sistema', desc: 'Cada abonado recibe una credencial (tarjeta o código en el móvil) asociada a su tipo de tarifa.' },
                { paso: 2, titulo: 'Acceso autónomo 24/7', desc: 'El abonado llega, pasa la tarjeta y entra. El sistema verifica si tiene acceso en ese horario.' },
                { paso: 3, titulo: 'La climatización se adapta sola', desc: 'Según el aforo detectado y la hora, el sistema activa o desactiva zonas de climatización.' },
                { paso: 4, titulo: 'Informes de uso', desc: 'Sabes qué horas son las más concurridas, qué zonas y puedes optimizar horarios de personal.' }
            ],
            beneficios: [
                { numero: '24/7', label: 'Acceso sin recepcionista' },
                { numero: 'Por zonas', label: 'Climatización según el uso' },
                { numero: 'Local', label: 'Grabación de las cámaras en el propio gimnasio' },
                { numero: '100%', label: 'Trazabilidad de accesos' }
            ],
            seo: {
                title: 'Domótica para Gimnasios Zaragoza | Control de Acceso | Civitec Domótica',
                description: 'Automatiza el acceso de abonados, climatización por zonas y seguridad en tu gimnasio en Zaragoza. Control total desde el móvil.',
                keywords: 'domótica gimnasios zaragoza, control acceso gimnasio, lector RFID gimnasio, climatización inteligente gimnasio, seguridad gimnasio zaragoza'
            }
        },
        {
            slug: 'clinicas',
            nombre: 'Clínicas y Consultas',
            seoTitle: 'Domótica para Clínicas y Consultas en Zaragoza',
            icon: 'fa-stethoscope',
            colorClass: 'cian',
            heroSubtitulo: 'Control de acceso por zonas, cámaras sin cloud y climatización sala a sala.',
            introParrafo: 'Las clínicas y consultas tienen zonas de acceso restringido, necesitan discreción en las grabaciones y un ambiente controlado sala por sala. Todo sin depender de la nube de un tercero.',
            painPoints: [
                { icon: 'fa-lock-open', titulo: 'Zonas sin control de acceso', desc: 'El almacén de medicamentos, el archivo de historiales o el área de diagnóstico accesibles para cualquiera.' },
                { icon: 'fa-cloud', titulo: 'Cámaras con datos en la nube', desc: 'Los sistemas de vigilancia cloud almacenan vídeo fuera de tu clínica. Problema de privacidad y coste mensual.' },
                { icon: 'fa-temperature-arrow-up', titulo: 'Temperatura igual en todas las salas', desc: 'La sala de espera y la de consulta necesitan temperaturas distintas, pero el termostato es el mismo para todo.' }
            ],
            solucionIntro: 'Implementamos acceso por zona con tarjeta NFC, grabación local de cámaras (el vídeo no sale de la clínica) y termostatos independientes por sala.',
            dispositivos: [
                { icon: 'fa-shield-halved', nombre: 'Control de acceso NFC por zona', desc: 'Cada puerta tiene su lector. El personal solo accede a las zonas asignadas. Registro completo de movimientos.' },
                { icon: 'fa-video', nombre: 'Cámaras con grabación local', desc: 'Todo el vídeo se almacena en tu servidor local. Sin depender de la nube y sin datos fuera de la clínica.' },
                { icon: 'fa-temperature-half', nombre: 'Termostatos por habitación', desc: 'Consulta 1, Consulta 2, sala de espera: cada espacio con su temperatura, programada por horario de uso.' },
                { icon: 'fa-tablet-screen-button', nombre: 'Panel de gestión', desc: 'El director médico o responsable ve en tiempo real qué puertas están abiertas y qué temperaturas hay.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Mapeamos las zonas', desc: 'Identificamos qué zonas requieren acceso restringido y qué personal accede a cada una.' },
                { paso: 2, titulo: 'Instalamos sin interrumpir', desc: 'Trabajamos por fases para no interrumpir la actividad. La clínica no cierra durante la instalación.' },
                { paso: 3, titulo: 'Alta del personal', desc: 'Cada empleado recibe su credencial con los permisos correspondientes a su puesto.' },
                { paso: 4, titulo: 'Monitorización continua', desc: 'Sabes en tiempo real quién está en cada zona, qué temperatura tiene cada sala y recibes alertas de accesos extraños.' }
            ],
            beneficios: [
                { numero: 'Por sala', label: 'Temperatura propia en cada consulta' },
                { numero: '100%', label: 'Datos dentro de la clínica' },
                { numero: 'Por zona', label: 'Control de acceso granular' },
                { numero: '3 años', label: 'Garantía de equipamiento' }
            ],
            seo: {
                title: 'Domótica para Clínicas y Consultas Zaragoza | Control Acceso | Civitec Domótica',
                description: 'Seguridad y control para clínicas en Zaragoza: acceso por zonas con NFC, cámaras con grabación local y climatización por sala.',
                keywords: 'domótica clínicas zaragoza, control acceso consulta médica, cámaras sin cloud clínica, seguridad clínica zaragoza, termostato por sala consulta'
            }
        },
        {
            slug: 'oficinas',
            nombre: 'Oficinas y Talleres',
            seoTitle: 'Domótica para Oficinas y Talleres en Zaragoza',
            icon: 'fa-briefcase',
            colorClass: 'gris',
            heroSubtitulo: 'Nadie se olvida de apagar las luces. Porque ya no depende de nadie.',
            introParrafo: 'En oficinas y talleres el gasto energético y el control de acceso son los grandes problemas. Con domótica consigues apagado automático al salir, climatización programada y control de quién entra y cuándo, sin complicaciones.',
            painPoints: [
                { icon: 'fa-lightbulb', titulo: 'Luces y AC que nadie apaga', desc: 'El último en salir apaga (o no). Los viernes por la tarde, el AC funciona hasta el lunes sin que nadie lo sepa.' },
                { icon: 'fa-key', titulo: 'Acceso sin trazabilidad', desc: 'Llaves físicas que se pierden, copias sin control, no sabes quién entró ni cuándo.' },
                { icon: 'fa-bolt', titulo: 'Facturas altas fuera de horario', desc: 'El consumo de viernes noche a lunes mañana equivale a varios días de trabajo. Un coste evitable.' }
            ],
            solucionIntro: 'Automatizamos el apagado completo al detectar que no hay nadie, gestionamos el acceso con tarjeta registrada y programamos la climatización por horario laboral.',
            dispositivos: [
                { icon: 'fa-plug', nombre: 'Shelly para circuitos', desc: 'Corta la corriente de luces, pantallas y equipos no esenciales cuando no hay nadie. Apagado total en un tap.' },
                { icon: 'fa-id-card', nombre: 'Control de acceso con tarjeta', desc: 'Cada empleado tiene su tarjeta. Registro de entradas/salidas. Sin copias de llaves, sin acceso no controlado.' },
                { icon: 'fa-temperature-half', nombre: 'Termostato programado', desc: 'Se activa 30 minutos antes de que llegue el primer trabajador y se apaga automáticamente al cierre.' },
                { icon: 'fa-video', nombre: 'Cámaras de seguridad', desc: 'Interior y exterior. Detección de personas fuera de horario, alertas inmediatas, grabación local.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Definimos el horario laboral', desc: 'Configuramos cuándo debe encenderse y apagarse cada sistema según los horarios reales de la empresa.' },
                { paso: 2, titulo: 'Alta de empleados', desc: 'Cada persona recibe su tarjeta de acceso. Podemos crear grupos (contabilidad, taller, dirección) con permisos distintos.' },
                { paso: 3, titulo: 'El sistema trabaja solo', desc: 'Llega el primero y la calefacción ya está encendida. Sale el último y se apaga todo solo.' },
                { paso: 4, titulo: 'Control desde dirección', desc: 'El responsable ve en el móvil consumo, accesos y puede abrir/cerrar puertas a distancia.' }
            ],
            beneficios: [
                { numero: 'Móvil', label: 'La oficina, controlada desde el móvil' },
                { numero: '0', label: 'Llaves físicas' },
                { numero: 'Auto', label: 'Apagado al salir la oficina' },
                { numero: '100%', label: 'Trazabilidad de accesos' }
            ],
            seo: {
                title: 'Domótica para Oficinas y Talleres Zaragoza | Civitec Domótica',
                description: 'Automatiza tu oficina o taller en Zaragoza: apagado automático al cierre, control de acceso con tarjeta y climatización programada. Presupuesto gratis.',
                keywords: 'domótica oficinas zaragoza, control acceso empresas, apagado automático oficina, ahorro energético taller, domótica pymes zaragoza'
            }
        },
        {
            slug: 'comercio',
            nombre: 'Comercio y Retail',
            seoTitle: 'Domótica para Comercios y Tiendas en Zaragoza',
            icon: 'fa-store',
            colorClass: 'rojo',
            heroSubtitulo: 'Alarma con IA sin central externa, apertura automatizada y apagado total al cerrar.',
            introParrafo: 'El comercio tiene dos grandes necesidades: seguridad (sin pagar una central de alarmas) y ahorro energético (el local consume de noche aunque nadie esté). La domótica resuelve ambas con una sola instalación.',
            painPoints: [
                { icon: 'fa-sack-xmark', titulo: 'Pagar una central de alarmas', desc: 'Las empresas de seguridad tradicionales te cobran cada mes la conexión a su central, por un servicio que a veces falla o da falsas alarmas.' },
                { icon: 'fa-moon', titulo: 'Consumo nocturno innecesario', desc: 'Escaparates, refrigeración comercial mal gestionada, iluminación de fondo encendida toda la noche.' },
                { icon: 'fa-triangle-exclamation', titulo: 'Falsas alarmas constantes', desc: 'Los sistemas tradicionales disparan la alarma por gatos, coches pasando o cambios de luz. Nadie los toma en serio.' }
            ],
            solucionIntro: 'Instalamos un sistema de seguridad con IA que distingue personas reales, apagado automático nocturno y apertura programada. Sin central externa y con menos falsas alarmas.',
            dispositivos: [
                { icon: 'fa-video', nombre: 'Cámaras con detección de personas', desc: 'Detectan personas e ignoran coches, animales y cambios de luz, así que hay muchas menos falsas alarmas. Alerta al móvil.' },
                { icon: 'fa-shield-halved', nombre: 'Alarma perimetral local', desc: 'Sensores en puertas y ventanas conectados al sistema. Grabación de todo evento. Sin dependencia de central externa.' },
                { icon: 'fa-plug', nombre: 'Shelly para circuitos nocturnos', desc: 'Al cierre, corta automáticamente iluminación interior, rótulos y cualquier circuito no esencial.' },
                { icon: 'fa-mobile-screen', nombre: 'Alertas instantáneas', desc: 'Si la cámara detecta una persona en el local fuera de horario, recibes notificación con clip de vídeo en segundos.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Mapeamos el local', desc: 'Identificamos puntos de acceso, zonas de mayor riesgo y circuitos que deben apagarse al cierre.' },
                { paso: 2, titulo: 'Instalamos sin cerrar', desc: 'La instalación es rápida y no requiere que el comercio cierre. Trabajamos en horas de menor afluencia.' },
                { paso: 3, titulo: 'Defines el horario de protección', desc: 'A partir de X hora, el sistema activa la alarma y monitoriza. Las cámaras solo alertan fuera de horario comercial.' },
                { paso: 4, titulo: 'Olvídate de la alarma', desc: 'El sistema funciona solo y te avisa cuando detecta a una persona, no por cualquier movimiento.' }
            ],
            beneficios: [
                { numero: 'Local', label: 'Alarma y grabación sin central externa' },
                { numero: 'IA', label: 'Distingue personas de coches y animales' },
                { numero: 'Auto', label: 'Apagado total al cerrar' },
                { numero: '3 años', label: 'Garantía completa' }
            ],
            seo: {
                title: 'Domótica Comercios y Tiendas Zaragoza | Alarma con IA | Civitec Domótica',
                description: 'Protege tu comercio en Zaragoza con alarma IA sin central externa, apagado automático nocturno y control total desde el móvil. Presupuesto gratis en 24h.',
                keywords: 'alarma comercio zaragoza, domótica tiendas zaragoza, seguridad retail grabación local, cámaras IA comercio, ahorro energético tienda zaragoza'
            }
        },
        {
            slug: 'hoteles',
            nombre: 'Hoteles',
            seoTitle: 'Domótica para Hoteles en Zaragoza | Control por Habitación y Eficiencia Energética',
            icon: 'fa-bed',
            colorClass: 'morado',
            heroSubtitulo: 'Control de temperatura por habitación, monitorización de consumo real y un panel único para el gestor.',
            introParrafo: 'En un hotel, buena parte de la climatización se pierde: huéspedes que dejan la ventana abierta con el aire al máximo, habitaciones vacías climatizando y ninguna visibilidad del consumo real por zona. Con nuestros sistemas instalados por Civitec Domótica, cada habitación tiene control independiente y el gestor ve en tiempo real dónde se va la energía.',
            painPoints: [
                { icon: 'fa-temperature-arrow-up', titulo: 'Consumo incontrolado por habitación', desc: 'Sin TRV individual, el sistema climatiza igual una habitación ocupada que una vacía, o una con la ventana abierta. No hay manera de detectarlo ni corregirlo.' },
                { icon: 'fa-eye-slash', titulo: 'Sin visibilidad de eficiencia', desc: 'El gestor del hotel recibe una factura eléctrica global. No sabe qué planta, qué zona o qué habitación consume más. Imposible tomar decisiones de mejora.' },
                { icon: 'fa-wrench', titulo: 'Sistemas cerrados', desc: 'Los sistemas de hotel tradicionales (Honeywell, Siemens) son cerrados: cualquier cambio o avería depende del técnico del fabricante.' }
            ],
            solucionIntro: 'Instalamos válvulas termostáticas inteligentes por habitación, monitorización de consumo eléctrico por zonas y un panel de gestión centralizado que no requiere plataforma open source. El gestor del hotel tiene control real sin necesitar un técnico de IT.',
            dispositivos: [
                { icon: 'fa-temperature-half', nombre: 'Válvula termostática inteligente por habitación', desc: 'Control individual de temperatura en cada habitación. Detecta ventana abierta y para la calefacción automáticamente. Ahorro inmediato sin obras.' },
                { icon: 'fa-gauge-high', nombre: 'Medidor de consumo por zonas', desc: 'Mide consumo eléctrico y de agua por planta o ala del hotel en tiempo real. El gestor ve en el dashboard dónde se va la energía y actúa antes de recibir la factura.' },
                { icon: 'fa-tablet-screen-button', nombre: 'Panel de gestión centralizado', desc: 'Interfaz simple y profesional. Sin Home Assistant ni configuración técnica. El recepcionista puede cambiar la temperatura de cualquier habitación, ver el estado de todas y detectar anomalías.' },
                { icon: 'fa-mobile-screen', nombre: 'Control remoto para el director', desc: 'El gerente puede ver el consumo en tiempo real, programar temperaturas por tipo de habitación y recibir alertas si una zona supera el umbral de consumo.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Auditoría inicial del hotel', desc: 'Analizamos la instalación existente, el número de habitaciones, el sistema de climatización actual (fancoil, radiadores, splits) y diseñamos la solución óptima para el hotel.' },
                { paso: 2, titulo: 'Instalación por fases, sin cerrar el hotel', desc: 'Instalamos habitación a habitación o planta a planta. El hotel no interrumpe su actividad. Cada válvula inteligente se instala en 15-20 minutos por habitación.' },
                { paso: 3, titulo: 'Configuración del panel centralizado', desc: 'Programamos las temperaturas por tipo de habitación, horarios de limpieza, gestión de check-in/check-out y alertas de consumo anómalo.' },
                { paso: 4, titulo: 'Gastas solo lo que se usa', desc: 'Con la presencia detectada y las ventanas vigiladas, el clima solo trabaja cuando hace falta, y ves el consumo real de cada zona.' }
            ],
            beneficios: [
                { numero: 'Real', label: 'Consumo medido por zona' },
                { numero: 'Panel', label: 'Todas las habitaciones en una pantalla' },
                { numero: 'Por hab.', label: 'Control de temperatura individual' },
                { numero: 'Ventana', label: 'El clima se apaga si se abre' }
            ],
            seo: {
                title: 'Domótica para Hoteles Zaragoza | Control por Habitación | Civitec Domótica',
                description: 'Climatización inteligente por habitación para hoteles en Zaragoza. Monitorización de consumo real y panel de gestión centralizado.',
                keywords: 'domótica hoteles zaragoza, control temperatura habitación hotel, monitorización consumo hotel, ahorro energético hotel, gestión hotel inteligente zaragoza, válvula termostata hotel, climatización hotel por zonas'
            }
        },
        {
            slug: 'trasteros',
            nombre: 'Trasteros',
            seoTitle: 'Control de Acceso y Vigilancia para Trasteros en Zaragoza',
            icon: 'fa-warehouse',
            colorClass: 'azul',
            heroSubtitulo: 'Tus inquilinos entran con su PIN a cualquier hora. Tú das y quitas accesos desde el móvil, sin ir.',
            introParrafo: 'Un centro de trasteros funciona sin nadie dentro, pero alguien tiene que entregar llaves, saber quién entra y actuar cuando un inquilino deja de pagar. Con un control de acceso conectado, cada inquilino tiene su PIN, todo queda registrado y las cámaras avisan si pasa algo. Ya lo estamos instalando en un centro de trasteros de Zaragoza.',
            painPoints: [
                { icon: 'fa-key', titulo: 'Llaves y códigos sin control', desc: 'Entregar llaves, cambiar cilindros cuando alguien se va, códigos compartidos que acaban en manos de cualquiera.' },
                { icon: 'fa-user-clock', titulo: 'No sabes quién entra ni cuándo', desc: 'Sin registro, si falta algo o hay un problema no hay forma de saber qué pasó ni a qué hora.' },
                { icon: 'fa-ban', titulo: 'Cortar un acceso obliga a ir', desc: 'Cuando un inquilino deja de pagar o termina el contrato, hay que desplazarse para impedirle la entrada.' }
            ],
            solucionIntro: 'Instalamos un teclado de acceso con un PIN para cada inquilino, cámaras que avisan y luces que se encienden solas al entrar. Lo gestionas desde el móvil, y nosotros lo vigilamos y lo mantenemos con una cuota mensual.',
            dispositivos: [
                { icon: 'fa-keyboard', nombre: 'Teclado de acceso con PIN', desc: 'Cada inquilino tiene su código. Lo das de alta o de baja en remoto, sin tocar cerraduras ni hacer copias de llaves.' },
                { icon: 'fa-list-check', nombre: 'Registro de entradas', desc: 'Cada apertura queda apuntada: quién ha entrado y a qué hora.' },
                { icon: 'fa-video', nombre: 'Cámaras con aviso', desc: 'Graban la entrada y los pasillos, y te avisan si hay movimiento fuera del horario que tú marques.' },
                { icon: 'fa-lightbulb', nombre: 'Luces por presencia', desc: 'Se encienden al entrar y se apagan solas. Nadie se deja encendida la luz del pasillo.' }
            ],
            comoFunciona: [
                { paso: 1, titulo: 'Visitamos el centro', desc: 'Vemos las puertas, los pasillos y dónde va cada cámara, y te decimos qué hace falta antes de empezar.' },
                { paso: 2, titulo: 'Instalamos y damos de alta a tus inquilinos', desc: 'Cada inquilino recibe su PIN. Tú decides a qué horas puede entrar cada uno.' },
                { paso: 3, titulo: 'Lo gestionas desde el móvil', desc: 'Das y quitas accesos, ves quién ha entrado y miras las cámaras desde cualquier sitio.' },
                { paso: 4, titulo: 'Nosotros lo vigilamos', desc: 'Si el teclado o una cámara dejan de responder, nos avisa nuestro sistema de vigilancia y nos ponemos a arreglarlo.' }
            ],
            beneficios: [
                { numero: 'PIN', label: 'Uno por inquilino, se da y se quita en remoto' },
                { numero: '24 h', label: 'Acceso sin nadie en el local' },
                { numero: 'Aviso', label: 'Si alguien entra fuera de horario' },
                { numero: 'Cuota', label: 'Vigilancia y mantenimiento incluidos' }
            ],
            seo: {
                title: 'Control de Acceso para Trasteros en Zaragoza | Civitec Domótica',
                description: 'Control de acceso para trasteros en Zaragoza: PIN por inquilino que das y quitas en remoto, registro de entradas y cámaras con aviso. Mantenimiento incluido.',
                keywords: 'control de acceso trasteros, trasteros zaragoza, acceso con pin trasteros, videovigilancia trasteros, trasteros sin personal, automatizar trasteros'
            },
            caso: { titulo: 'Trasteros con código de acceso para cada inquilino', ancla: 'trasteros-con-codigo' },
            faqs: [
                { pregunta: '¿Hace falta cambiar la cerradura de la puerta?', respuesta: 'Depende de la puerta. En la visita vemos si la cerradura actual sirve o hace falta una eléctrica, y te lo decimos antes de empezar.' },
                { pregunta: '¿Puedo quitarle el acceso a un inquilino desde casa?', respuesta: 'Sí. Su PIN se da de baja desde el móvil y deja de abrir.' },
                { pregunta: '¿Qué pasa si se va internet?', respuesta: 'El teclado guarda los PIN y sigue abriendo sin internet. Lo que no puedes hacer hasta que vuelva es dar o quitar accesos en remoto.' },
                { pregunta: '¿Qué incluye la cuota mensual?', respuesta: 'La vigilancia del sistema, el mantenimiento, las actualizaciones y el soporte cuando lo necesitas. Te la detallamos en el presupuesto.' }
            ],
            ofertaSchema: 'Presupuesto gratuito. Instalación más cuota mensual de vigilancia y mantenimiento.'
        }
    ];

    getAll(): EmpresaSegmento[] {
        return this.segmentos;
    }

    getBySlug(slug: string): EmpresaSegmento | undefined {
        return this.segmentos.find(s => s.slug === slug);
    }
}
