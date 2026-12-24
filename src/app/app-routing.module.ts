import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AcercaDeNosotrosComponent } from './features/acerca-de-nosotros/acerca-de-nosotros.component';
import { ContactanosComponent } from './features/contactanos/contactanos.component';
import { DomoticaInformacionComponent } from './features/domotica-informacion/domotica-informacion.component';
import { ProyectosComponent } from './features/proyectos/proyectos.component';
import { ProyectoDetalleComponent } from './features/proyecto-detalle/proyecto-detalle.component';
import { UseCaseDetalleComponent } from './features/use-case-detalle/use-case-detalle.component';
import { GraciasComponent } from './features/gracias/gracias.component';
import { InstalladoresComponent } from './features/instaladores/instaladores.component';
import { EmpresasComponent } from './features/empresas/empresas.component';
import { EmpresaDetalleComponent } from './features/empresa-detalle/empresa-detalle.component';

import { PoliticaPrivacidadComponent } from './features/legal/politica-privacidad.component';
import { AvisoLegalComponent } from './features/legal/aviso-legal.component';
import { PoliticaCookiesComponent } from './features/legal/politica-cookies.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { CivitecHomeComponent } from './features/civitec-home/civitec-home.component';
import { PreciosComponent } from './features/precios/precios.component';
import { ArquitectosComponent } from './features/arquitectos/arquitectos.component';
import { KnxComponent } from './features/knx/knx.component';

const routes: Routes = [
  { path: '', component: AcercaDeNosotrosComponent, pathMatch: 'full' },
  { path: 'acerca-de-nosotros', redirectTo: '', pathMatch: 'full' },
  { path: 'domotica-informacion', component: DomoticaInformacionComponent },
  { path: 'domotica/:slug', component: UseCaseDetalleComponent },
  { path: 'proyectos', component: ProyectosComponent },
  { path: 'proyectos/:slug', component: ProyectoDetalleComponent },
  { path: 'instaladores', component: InstalladoresComponent },
  { path: 'empresas', component: EmpresasComponent },
  { path: 'empresas/:slug', component: EmpresaDetalleComponent },
  { path: 'civitec-home', component: CivitecHomeComponent },
  { path: 'precios-domotica', component: PreciosComponent },
  { path: 'arquitectos-interioristas', component: ArquitectosComponent },
  { path: 'knx-zaragoza', component: KnxComponent },
  { path: 'contactanos', component: ContactanosComponent },
  { path: 'gracias', component: GraciasComponent },
  { path: 'politica-privacidad', component: PoliticaPrivacidadComponent },
  { path: 'aviso-legal', component: AvisoLegalComponent },
  { path: 'politica-cookies', component: PoliticaCookiesComponent },
  // Wildcard 404 — debe ser la ÚLTIMA ruta
  { path: '**', component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: false, scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
