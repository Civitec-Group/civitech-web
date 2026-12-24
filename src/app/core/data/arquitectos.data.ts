/**
 * Página para arquitectos e interioristas (/arquitectos-interioristas/), 24-dic-2026.
 * Fuentes: cómo trabajamos con KNX y KNX Partner → knx.data.ts · el chalet → proyectos.service.ts (chalet-con-knx) ·
 * módulos en las cajas y Civitec Home → civitec-home.data.ts. No se habla de comisiones ni de proyectos firmados con
 * estudios: no hay ninguno documentado.
 */
export const ARQUITECTOS_FAQS = [
    { pregunta: '¿En qué momento del proyecto conviene llamaros?', respuesta: 'Antes de cerrar el proyecto eléctrico. Si va a ser KNX, el cable del bus tiene que estar previsto antes de cerrar las paredes. Si la obra ya está avanzada, también se puede, con otro sistema.' },
    { pregunta: '¿Trabajáis con el electricista de la obra?', respuesta: 'Sí. Podemos hacer la instalación completa o encargarnos solo de la domótica y trabajar con vuestro electricista sobre un mapa de circuitos compartido.' },
    { pregunta: '¿Tiene que ser KNX?', respuesta: 'No. KNX encaja en obra nueva y en reformas integrales. En una casa terminada solemos proponer Civitec Home, Delta Dore o Yubii Home. Os decimos cuál y por qué.' },
    { pregunta: '¿Podemos elegir los mecanismos y los acabados?', respuesta: 'Nos decís la serie que queréis y comprobamos si es compatible antes de pedir nada. Con módulos, el interruptor que elijáis se queda: van detrás, si la caja tiene hueco.' },
    { pregunta: '¿Qué documentación queda al final?', respuesta: 'La relación de lo instalado, cómo se usa y, si es KNX, una copia del proyecto de programación, que es del propietario.' }
];

export const ARQUITECTOS_WHATSAPP = 'https://wa.me/34624074920?text=' +
    encodeURIComponent('Hola, os escribo desde la web: tengo un proyecto de arquitectura o interiorismo y quiero incluir domótica.');
