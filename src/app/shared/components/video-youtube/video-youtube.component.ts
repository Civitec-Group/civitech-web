import { Component, Input, OnChanges, OnDestroy } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SeoService } from '../../../core/services/seo.service';
import { SchemaService } from '../../../core/services/schema.service';
import { VIDEOS, VideoDato } from '../../../core/data/videos.data';

interface VideoVisto {
  dato: VideoDato;
  /** Título sin la coletilla «| Civitec Domótica Zaragoza» de YouTube. */
  titular: string;
  caratula: string;
  embedUrl: SafeResourceUrl;
  abierto: boolean;
}

/**
 * Vídeos públicos de YouTube de una página: carátula vertical (son Shorts) que carga el
 * reproductor al pulsar, descripción, transcripción visible si la hay y su VideoObject.
 * Un vídeo sin transcripción ([]) no pinta ese bloque ni lo declara.
 */
@Component({
  selector: 'app-video-youtube',
  templateUrl: './video-youtube.component.html',
  styleUrls: ['./video-youtube.component.scss']
})
export class VideoYoutubeComponent implements OnChanges, OnDestroy {
  /** Claves de VIDEOS, en el orden en que se pintan. */
  @Input() claves: string[] = [];
  /** URL canónica de la página, sin barra final. */
  @Input() pagina = '';

  videos: VideoVisto[] = [];
  private esquemas: string[] = [];

  constructor(
    private seo: SeoService,
    private schema: SchemaService,
    private sanitizer: DomSanitizer
  ) { }

  ngOnChanges(): void {
    this.quitarEsquemas();
    this.videos = (this.claves || [])
      .map(c => VIDEOS[c])
      .filter(Boolean)
      .map(dato => ({
        dato,
        titular: dato.titulo.split(' | ')[0],
        caratula: dato.caratula || `https://i.ytimg.com/vi/${dato.id}/oar2.jpg`,
        embedUrl: this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube-nocookie.com/embed/${dato.id}?autoplay=1&rel=0`),
        abierto: false
      }));
    this.videos.forEach(v => {
      const id = `schema-video-${v.dato.id}`;
      this.seo.addStructuredData(this.schema.getVideoSchema({
        id: v.dato.id,
        titulo: v.dato.titulo,
        descripcion: v.dato.descripcion,
        duracionISO: v.dato.duracionISO,
        subidoISO: v.dato.subidoISO,
        paginaUrl: `${this.pagina}/`,
        transcripcion: v.dato.transcripcion,
        caratula: v.dato.caratula
      }), id);
      this.esquemas.push(id);
    });
  }

  ngOnDestroy(): void { this.quitarEsquemas(); }

  porId(_: number, v: VideoVisto): string { return v.dato.id; }

  private quitarEsquemas(): void {
    this.esquemas.forEach(id => this.seo.removeStructuredData(id));
    this.esquemas = [];
  }
}
