import { Component, OnInit } from '@angular/core';
import { ConsentimientoService } from 'src/app/core/services/consentimiento.service';

@Component({
  selector: 'app-cookie-banner',
  templateUrl: './cookie-banner.component.html',
  styleUrls: ['./cookie-banner.component.scss']
})
export class CookieBannerComponent implements OnInit {
  visible$ = this.consentimiento.aviso$;

  constructor(public consentimiento: ConsentimientoService) { }

  ngOnInit(): void { this.consentimiento.iniciar(); }
}
