import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { AnalyticsService } from './analytics.service';
import { OrigenService } from './origen.service';

/**
 * Permiso de cookies. Sin un «si» guardado no se carga Google Analytics ni Tag Manager (index.html).
 * La clave vieja `cookiesAccepted` no vale: la ponían los dos botones del aviso anterior.
 */
const CLAVE = 'civitec_cookies';

@Injectable({ providedIn: 'root' })
export class ConsentimientoService {
  /** true = se enseña el aviso */
  readonly aviso$ = new BehaviorSubject<boolean>(false);
  private isBrowser: boolean;

  constructor(
    private analytics: AnalyticsService,
    private origen: OrigenService,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  iniciar(): void {
    if (!this.isBrowser) return;
    const v = this.leer();
    if (!v) this.aviso$.next(true);
    // Al retirar el permiso, Google reescribe su cookie justo al salir de la página: se borra otra vez aquí.
    // También limpia las que dejó la web cuando medía sin preguntar.
    if (v !== 'si') this.borrarCookiesDeMedicion();
  }

  preguntar(): void { this.aviso$.next(true); }

  aceptar(): void {
    const antes = this.leer();
    this.guardar('si');
    this.aviso$.next(false);
    this.origen.persistir();
    if (antes === 'si') return;
    (window as any).cargarMedicion?.();
    this.analytics.trackPageView(window.location.pathname.replace(/(.)\/$/, '$1'));
  }

  rechazar(): void {
    const antes = this.leer();
    this.guardar('no');
    this.aviso$.next(false);
    this.origen.olvidar();
    this.borrarCookiesDeMedicion();
    // Si Google ya estaba cargado, la única forma de pararlo es volver a cargar la página
    if (antes === 'si') window.location.reload();
  }

  private leer(): string | null {
    try { return localStorage.getItem(CLAVE); } catch { return null; }
  }

  private guardar(v: 'si' | 'no'): void {
    try { localStorage.setItem(CLAVE, v); localStorage.removeItem('cookiesAccepted'); } catch { /* modo privado */ }
  }

  private borrarCookiesDeMedicion(): void {
    const host = window.location.hostname.replace(/^www\./, '');
    document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^_g(a|id|at|cl)/.test(n)).forEach(n =>
      ['', `;domain=${host}`, `;domain=.${host}`].forEach(d =>
        document.cookie = `${n}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${d}`));
  }
}
