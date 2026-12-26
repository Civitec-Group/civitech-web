import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ConsentimientoService } from 'src/app/core/services/consentimiento.service';

@Component({
  selector: 'footer-civitech',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  constructor(
    private router: Router,
    private consentimiento: ConsentimientoService
  ) { }

  anioActual: number = new Date().getFullYear();

  cambiarCookies(): void { this.consentimiento.preguntar(); }

  navigateTo(route: string): void {
    this.router.navigateByUrl(route).then(() => {
      console.log('Navegación exitosa a:', route);
    });
  }
}
