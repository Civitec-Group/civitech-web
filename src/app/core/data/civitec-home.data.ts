/**
 * Página del producto: /civitec-home/ (Xim, 24-dic-2026: «en ningún caso tenemos que mencionar a Home
 * Assistant, nosotros ponemos Civitec Home» y «tiene que ser marketing»).
 * - No se nombra el programa que hay debajo. Si preguntan, se dice la verdad: software y estándares abiertos.
 * - No decir que el programa lo hemos escrito nosotros. Nuestro es el panel, la configuración y el soporte.
 * - Sin cifras de ahorro, plazos ni número de casas: no hay prueba publicada.
 */
export const HOME_WHATSAPP = 'https://wa.me/34624074920?text=' + encodeURIComponent('Hola, os escribo desde la web: me interesa Civitec Home.');

export const HOME_FAQS: { pregunta: string; respuesta: string }[] = [
    { pregunta: '¿Qué es Civitec Home?', respuesta: 'Es nuestro sistema de domótica para casas y negocios. Junta en una sola app luces, persianas, calefacción, alarma, cámaras y energía, aunque los aparatos sean de marcas distintas. Lo instalamos, lo configuramos y lo mantenemos nosotros.' },
    { pregunta: '¿Tengo que cambiar los aparatos que ya tengo?', respuesta: 'No siempre. Muchos aparatos se pueden conectar tal cual. Nos dices la marca y el modelo y te confirmamos cuáles sirven antes de darte precio.' },
    { pregunta: '¿Hace falta obra?', respuesta: 'Normalmente no: en luces y persianas el módulo va en la caja que ya tienes. Depende de la caja y del cableado, y lo vemos en fotos antes de presupuestar.' },
    { pregunta: '¿Qué pasa si se va internet?', respuesta: 'El equipo está dentro de tu casa, así que las automatizaciones locales y los interruptores siguen funcionando. Lo que necesita internet es entrar desde fuera, la voz y los aparatos que dependan de la nube de su fabricante.' },
    { pregunta: '¿Hay que pagar una cuota?', respuesta: 'La instalación se paga una vez y es tuya, con sus claves. El mantenimiento, con el que vigilamos que todo siga funcionando, es aparte y opcional.' },
    { pregunta: '¿Dependo de una sola marca?', respuesta: 'No. Civitec Home se apoya en software y estándares abiertos, como Zigbee y Matter, y puedes ir añadiendo aparatos de fabricantes distintos.' },
    { pregunta: '¿Os hacéis cargo de una domótica que ya está montada?', respuesta: 'Primero la revisamos. Después te decimos si conviene seguir sobre ella o empezar de limpio.' }
];
