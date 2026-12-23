import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, Input, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { MedioCaso } from '../../../core/models/proyecto.model';

/** Foto, o pantalla dentro de su aparato (móvil, tableta o pantalla de pared). Los vídeos solo se cargan y se mueven mientras se ven. */
@Component({
    selector: 'app-medio-caso',
    template: `
    <figure [ngClass]="medio.tipo">
      <div class="marco"><div class="cristal">
        <video *ngIf="medio.video; else fija" #video [muted]="true" loop playsinline preload="none"
          [poster]="medio.src" [attr.width]="medio.ancho" [attr.height]="medio.alto" [attr.aria-label]="medio.alt"></video>
        <ng-template #fija>
          <img [src]="medio.src" [alt]="medio.alt" [attr.width]="medio.ancho" [attr.height]="medio.alto" loading="lazy">
        </ng-template>
      </div></div>
      <figcaption *ngIf="conPie">{{ medio.pie }}</figcaption>
    </figure>`,
    styleUrls: ['./medio-caso.component.scss']
})
export class MedioCasoComponent implements AfterViewInit, OnDestroy {
    @Input() medio!: MedioCaso;
    @Input() conPie = true;
    @ViewChild('video') videoRef?: ElementRef<HTMLVideoElement>;
    private observador?: IntersectionObserver;

    constructor(@Inject(PLATFORM_ID) private plataforma: object) { }

    ngAfterViewInit(): void {
        const video = this.videoRef?.nativeElement;
        if (!video || !isPlatformBrowser(this.plataforma) || !('IntersectionObserver' in window)) { return; }
        video.muted = true;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            video.controls = this.conPie; // dentro de un enlace (conPie=false) se queda la carátula
            video.src = this.medio.video!;
            return;
        }
        this.observador = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) { video.pause(); return; }
            if (!video.getAttribute('src')) { video.src = this.medio.video!; }
            video.play().catch(() => undefined);
        }, { threshold: 0.3 });
        this.observador.observe(video);
    }

    ngOnDestroy(): void { this.observador?.disconnect(); }
}
