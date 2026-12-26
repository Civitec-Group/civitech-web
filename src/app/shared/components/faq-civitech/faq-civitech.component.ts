import { Component, OnDestroy, OnInit } from '@angular/core';
import { SeoService } from '../../../core/services/seo.service';

interface FaqItem {
  question: string;
  answer: string;
  enlace?: { texto: string; ruta: string };
}

/** Preguntas de la portada. El FAQPage sale de aquí, así que solo existe donde se ven las preguntas. */
@Component({
  selector: 'app-faq-civitech',
  templateUrl: './faq-civitech.component.html',
  styleUrls: ['./faq-civitech.component.scss']
})
export class FaqCivitechComponent implements OnInit, OnDestroy {

  // Mismas respuestas que /civitec-home y /precios-domotica: si cambia una, cambian las dos.
  readonly faqs: FaqItem[] = [
    {
      question: '¿Hace falta obra?',
      answer: 'Normalmente no. Los módulos van en las cajas de los interruptores que ya tienes. Depende del hueco de la caja y del cableado: lo vemos en unas fotos antes de darte precio.'
    },
    {
      question: '¿Cuánto cuesta?',
      answer: 'Depende de lo que quieras controlar. Tenemos publicados precios orientativos, y el tuyo va por escrito.',
      enlace: { texto: 'Mira cuánto cuesta', ruta: '/precios-domotica' }
    },
    {
      question: '¿Qué pasa si se va internet?',
      answer: 'El equipo está dentro de tu casa, así que las automatizaciones locales y los interruptores siguen funcionando. Lo que necesita internet es entrar desde fuera, la voz y los aparatos que dependan de la nube de su fabricante.'
    },
    {
      question: '¿Funciona con Alexa, Google Home o Apple Home?',
      answer: 'Sí. Dinos qué aparatos tienes y te confirmamos cuáles sirven.'
    },
    {
      question: '¿Cuánto tiempo tarda la instalación?',
      answer: 'Depende de lo que lleve tu casa. Te lo decimos por escrito con el presupuesto. Lo configuramos todo y te enseñamos a usarlo antes de irnos.'
    },
    {
      question: '¿Y después de instalarlo?',
      answer: 'Te lo dejamos funcionando y con tu manual, y hablas con quien lo instaló. El mantenimiento es opcional.'
    },
    {
      question: '¿Trabajáis fuera de Zaragoza?',
      answer: 'Estamos en Zaragoza y trabajamos en todo Aragón. Para otras zonas, pregúntanos.'
    }
  ];

  constructor(private seo: SeoService) { }

  ngOnInit(): void {
    this.seo.addStructuredData({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: this.faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } }))
    }, 'schema-FAQPage');
  }

  ngOnDestroy(): void {
    this.seo.removeStructuredData('schema-FAQPage');
  }
}
