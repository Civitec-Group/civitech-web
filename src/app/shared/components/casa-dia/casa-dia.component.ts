import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Inject, Input, NgZone, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';

/**
 * «Un día en la casa»: vivienda en 3D nuestra, 20 s en bucle, con cuatro momentos.
 * El vídeo se hornea en el asistente (projects/civitec-domotica-web-fotos/casa-web/hornear.cjs)
 * y tiene un fotograma clave en cada momento (0, 5, 10 y 15 s).
 * No se descarga hasta que la sección se ve, y no arranca solo con «reducir movimiento».
 */
@Component({
    selector: 'app-casa-dia',
    templateUrl: './casa-dia.component.html',
    styleUrls: ['./casa-dia.component.scss']
})
export class CasaDiaComponent implements AfterViewInit, OnDestroy {
    @Input() titulo = '';
    @Input() intro = '';
    @Input() esH1 = false;
    /** Primera vista de la web: momentos en una fila debajo y sin su texto en el móvil. */
    @Input() portada = false;

    @ViewChild('video') videoRef?: ElementRef<HTMLVideoElement>;

    readonly duracion = 5;
    readonly momentos = [
        { nombre: 'Llegas a casa', texto: 'Se encienden las luces y la calefacción ya está en marcha.' },
        { nombre: 'Te acuestas', texto: 'Se apagan las luces, bajan las persianas y la alarma queda puesta.' },
        { nombre: 'Amanece', texto: 'Suben las persianas y entra el sol.' },
        { nombre: 'Te vas', texto: 'Se corta la calefacción, bajan las persianas y la alarma vigila.' }
    ];

    activo = 0;
    enMarcha = false;
    private pausadoPorUsuario = false;
    private observador?: IntersectionObserver;
    private esNavegador: boolean;

    constructor(
        private el: ElementRef<HTMLElement>,
        private zona: NgZone,
        private cdr: ChangeDetectorRef,
        @Inject(PLATFORM_ID) plataforma: object
    ) {
        this.esNavegador = isPlatformBrowser(plataforma);
    }

    ngAfterViewInit(): void {
        if (!this.esNavegador || !this.videoRef) { return; }
        const video = this.videoRef.nativeElement;
        video.muted = true;
        this.pausadoPorUsuario = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        this.zona.runOutsideAngular(() => {
            video.addEventListener('timeupdate', this.alAvanzar);
            video.addEventListener('play', this.alCambiar);
            video.addEventListener('pause', this.alCambiar);
            if (!('IntersectionObserver' in window)) { return; }
            this.observador = new IntersectionObserver(([e]) => {
                if (!e.isIntersecting) { video.pause(); return; }
                if (!this.pausadoPorUsuario) { this.reproducir(); }
            }, { threshold: 0.2 });
            this.observador.observe(video);
        });
    }

    ngOnDestroy(): void {
        this.observador?.disconnect();
        const video = this.videoRef?.nativeElement;
        if (video && this.esNavegador) {
            video.removeEventListener('timeupdate', this.alAvanzar);
            video.removeEventListener('play', this.alCambiar);
            video.removeEventListener('pause', this.alCambiar);
            video.pause();
        }
    }

    irA(i: number): void {
        const video = this.videoRef?.nativeElement;
        if (!video) { return; }
        this.activo = i;
        this.cargar();
        // En pausa se va al final del momento, cuando la escena ya ha cambiado.
        const destino = i * this.duracion + (this.pausadoPorUsuario ? 4 : 0.05);
        const saltar = () => { video.currentTime = destino; };
        if (video.readyState >= 1) { saltar(); } else {
            video.addEventListener('loadedmetadata', saltar, { once: true });
            video.load();
        }
        if (!this.pausadoPorUsuario) { this.reproducir(); }
    }

    alternar(): void {
        const video = this.videoRef?.nativeElement;
        if (!video) { return; }
        this.pausadoPorUsuario = !video.paused;
        if (video.paused) { this.reproducir(); } else { video.pause(); }
    }

    private cargar(): void {
        const video = this.videoRef!.nativeElement;
        if (video.getAttribute('src')) { return; }
        video.preload = 'auto';
        video.src = window.innerWidth < 768 ? 'assets/casos/casa-dia-movil.mp4' : 'assets/casos/casa-dia.mp4';
    }

    private reproducir(): void {
        this.cargar();
        // El navegador puede negarse (ahorro de batería): se queda la carátula y el botón de reproducir.
        this.videoRef!.nativeElement.play().catch(() => undefined);
    }

    private alAvanzar = (): void => {
        const t = this.videoRef!.nativeElement.currentTime;
        const i = Math.min(3, Math.floor(t / this.duracion));
        this.el.nativeElement.style.setProperty('--avance', String(Math.min(1, (t - i * this.duracion) / this.duracion)));
        if (i !== this.activo) { this.zona.run(() => { this.activo = i; this.cdr.markForCheck(); }); }
    };

    private alCambiar = (): void => {
        const enMarcha = !this.videoRef!.nativeElement.paused;
        this.zona.run(() => { this.enMarcha = enMarcha; this.cdr.markForCheck(); });
    };
}
