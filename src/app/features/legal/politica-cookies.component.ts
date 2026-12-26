import { Component } from '@angular/core';

@Component({
    selector: 'app-politica-cookies',
    template: `
    <div class="legal-page">
      <div class="container">
        <h1 class="page-title">Política de Cookies</h1>
        <div class="legal-content">
          <p class="last-updated">Última actualización: diciembre de 2026</p>

          <section>
            <h2>1. ¿Qué son las cookies?</h2>
            <p>Una cookie es un pequeño fichero de texto que se almacena en su navegador cuando visita casi cualquier página web. Su utilidad es que la web sea capaz de recordar su visita cuando vuelva a navegar por esa página.</p>
          </section>

          <section>
            <h2>2. Lo que usamos, y cuándo</h2>
            <p><strong>Siempre, porque hace falta para recordar su elección:</strong></p>
            <ul>
              <li><strong>civitec_cookies</strong> (almacenamiento del navegador, de esta web): guarda si aceptó o rechazó las cookies.</li>
            </ul>
            <p><strong>Solo si pulsa «Aceptar»:</strong></p>
            <ul>
              <li><strong>_ga</strong> y <strong>_ga_45C2R9F4RE</strong> (Google Analytics): distinguen una visita de otra y nos dicen qué páginas se ven. Duran hasta 2 años.</li>
              <li><strong>civitec_origen</strong> (almacenamiento del navegador, de esta web): recuerda 30 días desde dónde llegó, por ejemplo un buscador o una red social. Si nos envía el formulario, ese dato viaja con él.</li>
            </ul>
            <p><strong>Solo si pone en marcha un vídeo:</strong> se carga el reproductor de YouTube, de Google, que puede guardar datos en su navegador.</p>
          </section>

          <section>
            <h2>3. Aceptar, rechazar y cambiar de opinión</h2>
            <p>Hasta que no pulsa «Aceptar» no se carga Google Analytics. Si pulsa «Rechazar», la web funciona igual.</p>
            <p>Puede cambiar su elección cuando quiera con el enlace «Cambiar mis cookies», al pie de todas las páginas. También puede borrar las cookies desde la configuración de su navegador.</p>
          </section>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .legal-page { padding: 120px 0 80px; background: #f9fafb; min-height: 100vh; }
    .container { max-width: 900px; margin: 0 auto; padding: 0 20px; }
    .page-title { font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 2.5rem; margin-bottom: 2rem; color: #1a1a1a; text-align: center; }
    .legal-content { background: white; padding: 3rem; border-radius: 16px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
    .last-updated { color: #666; font-style: italic; margin-bottom: 2rem; border-bottom: 1px solid #eee; padding-bottom: 1rem; }
    h2 { font-size: 1.5rem; color: #2d3748; margin-top: 2rem; margin-bottom: 1rem; font-weight: 700; }
    p, li { color: #4a5568; line-height: 1.7; margin-bottom: 1rem; font-size: 1rem; }
    ul { padding-left: 1.5rem; margin-bottom: 1.5rem; }
    @media (max-width: 768px) { .legal-content { padding: 1.5rem; } .page-title { font-size: 2rem; } }
  `]
})
export class PoliticaCookiesComponent { }
