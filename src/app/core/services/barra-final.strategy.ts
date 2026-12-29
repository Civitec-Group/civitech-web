import { Injectable } from '@angular/core';
import { PathLocationStrategy } from '@angular/common';

/**
 * Todas las direcciones internas con barra final, igual que la canónica y el sitemap. Cloudflare Pages
 * sirve /ruta/ y contesta 308 a /ruta: sin esto, cada enlace pasaba por una redirección y, al cargar,
 * Angular quitaba la barra de la dirección. Aquí se escriben los href de routerLink y el historial.
 */
@Injectable()
export class BarraFinalStrategy extends PathLocationStrategy {
    override prepareExternalUrl(interna: string): string {
        const [, ruta, resto] = /^([^?#]*)(.*)$/.exec(super.prepareExternalUrl(interna)) as RegExpExecArray;
        const esFichero = /\.[a-z0-9]+$/i.test(ruta);
        return (ruta.endsWith('/') || esFichero ? ruta : `${ruta}/`) + resto;
    }
}
