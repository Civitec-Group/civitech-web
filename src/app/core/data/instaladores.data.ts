/**
 * Página para instaladores y reformistas (/instaladores/), rehecha el 29-dic-2026 con la plantilla de
 * /arquitectos-interioristas/. Fuentes: el reparto del trabajo y las respuestas vienen de la página anterior ·
 * el caso del cuadro → proyectos.service.ts (chalet-con-knx) · KNX Partner → knx.data.ts.
 * Sin comisión ni mantenimiento revendible: son dos compromisos que Xim no ha confirmado (decisión 6 de la revisión).
 */
export const INSTALADORES_FAQS = [
    { pregunta: '¿Tengo que saber de domótica?', respuesta: 'No. Tú haces la instalación eléctrica de siempre. El diseño, la configuración y la programación son cosa nuestra.' },
    { pregunta: '¿Quién trata con el cliente?', respuesta: 'Lo decidimos antes de empezar: puedes llevar tú el contacto o ir los dos. En los dos casos, su instalador eres tú.' },
    { pregunta: '¿Cómo se reparte el dinero?', respuesta: 'Queda escrito en el acuerdo de colaboración, antes del primer proyecto. Tu instalación y tu montaje los cobras tú.' },
    { pregunta: '¿Qué tengo que dejar preparado en la obra?', respuesta: 'El cableado y una red estable. Antes de cerrar paredes te decimos qué hace falta en cada punto.' },
    { pregunta: '¿Quién configura los aparatos?', respuesta: 'Nosotros. Tú los montas y los conectas. La configuración y las pruebas las hacemos en la obra o en remoto.' },
    { pregunta: '¿Y si el cliente tiene un problema después?', respuesta: 'La domótica la atendemos nosotros. Si hay que tocar la instalación, lo hablamos contigo.' },
    { pregunta: '¿También proyectos KNX?', respuesta: 'Sí. Tú cableas y montas el cuadro; nosotros proyectamos, programamos con ETS y lo ponemos en marcha. También podemos hacer la instalación entera.' }
];

export const INSTALADORES_WHATSAPP = 'https://wa.me/34624074920?text=' +
    encodeURIComponent('Hola, os escribo desde la web: soy instalador y quiero colaborar con Civitec.');
