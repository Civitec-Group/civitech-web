import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

declare let gtag: Function;

@Injectable({
    providedIn: 'root'
})
export class AnalyticsService {
    private initialized = false;

    constructor(private router: Router) { }

    /** Escucha los cambios de página. Solo se mide si hay permiso: sin él, gtag no existe (index.html). */
    init(): void {
        if (this.initialized) {
            return;
        }
        this.initialized = true;
        this.listenForRouteChanges();
    }

    /**
     * Track page views on route changes
     */
    private listenForRouteChanges(): void {
        this.router.events
            .pipe(filter(event => event instanceof NavigationEnd))
            .subscribe((event: any) => {
                this.trackPageView(event.urlAfterRedirects);
            });
    }

    /**
     * Track a page view
     */
    trackPageView(url: string): void {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_view', {
                page_path: url
            });
        }
    }

    /**
     * Track custom events
     */
    trackEvent(eventName: string, eventParams?: any): void {
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, eventParams);
        }
    }

    /**
     * Track form submissions
     */
    trackFormSubmit(formName: string): void {
        this.trackEvent('form_submit', {
            form_name: formName
        });
    }

    /**
     * Track conversion goal — disparar en /gracias
     * Configura 'generate_lead' como goal en GA4 → Admin → Conversions
     */
    trackConversion(): void {
        this.trackEvent('generate_lead', {
            event_category: 'conversion',
            event_label: 'form_submission_complete',
            value: 1
        });
        // También disparar el evento estándar de GA4 para remarketing
        this.trackEvent('conversion', {
            send_to: 'G-45C2R9F4RE'
        });
    }

    /**
     * Track button clicks
     */
    trackButtonClick(buttonName: string, location?: string): void {
        this.trackEvent('button_click', {
            button_name: buttonName,
            location: location
        });
    }

    /**
     * Track WhatsApp clicks
     */
    trackWhatsAppClick(): void {
        this.trackEvent('whatsapp_click', {
            event_category: 'engagement',
            event_label: 'WhatsApp Button'
        });
    }

    /**
     * Track phone calls
     */
    trackPhoneCall(): void {
        this.trackEvent('phone_call', {
            event_category: 'engagement',
            event_label: 'Phone Number Click'
        });
    }

    /**
     * Track outbound links
     */
    trackOutboundLink(url: string): void {
        this.trackEvent('click', {
            event_category: 'outbound',
            event_label: url,
            transport_type: 'beacon'
        });
    }
}
