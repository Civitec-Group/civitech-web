#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Comprobación de SEO sobre el CÓDIGO, sin construir la web.   py -X utf8 tools/comprobar_seo.py

Qué mira (sale con 1 si algo falla):
  1. Ningún título ni descripción se repite entre dos rutas.
  2. Todo enlace interno (routerLink, navigateTo, ruta: '…', caso de una página) lleva a una ruta que existe.
  3. Toda ruta con página está en el prerender (angular.json) y en el sitemap, y al revés: ni el prerender
     ni el sitemap nombran una ruta que no existe o que redirige.
  4. «domótica Zaragoza» a secas solo abre el título de la portada.
  5. Ningún texto de las páginas lleva raya «—».
  6. La web no nombra Home Assistant: el producto es Civitec Home (Xim, 24-dic-2026).
  7. Avisos (no fallan): títulos de más de 65 caracteres y descripciones de más de 160.

No comprueba el HTML que sale del prerender: eso solo se ve construyendo.
"""
import json
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SRC = RAIZ / 'src'
CADENA = r"""(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`)"""


def leer(rel):
    return (RAIZ / rel).read_text(encoding='utf-8')


def valor(m, base=1):
    return next(g for g in m.groups()[base - 1:base + 2] if g is not None).replace("\\'", "'")


def campo(bloque, nombre):
    m = re.search(r'\b' + nombre + r'\s*:\s*' + CADENA, bloque)
    return valor(m) if m else None


def bloques_por_slug(texto):
    """Trozos de un fichero de datos, uno por cada `slug: '…'` de primer nivel de la lista."""
    marcas = [m for m in re.finditer(r"^\s{8,12}slug:\s*'([^']+)'", texto, re.M)]
    return [(m.group(1), texto[m.start():(marcas[i + 1].start() if i + 1 < len(marcas) else len(texto))])
            for i, m in enumerate(marcas)]


fallos, avisos = [], []
for f in SRC.rglob('*'):
    if not f.is_file() or f.suffix not in ('.ts', '.html', '.scss', '.xml', '.json', '.svg'):
        continue
    for n, linea in enumerate(f.read_text(encoding='utf-8', errors='ignore').splitlines(), 1):
        if re.search(r'home[ _-]?assistant', linea, re.I) and not re.match(r'\s*(//|/?\*|<!--)', linea):
            fallos.append(f'nombra Home Assistant: {f.relative_to(RAIZ)}:{n}')
paginas = {}   # ruta -> (título, descripción)

# --- rutas fijas -----------------------------------------------------------------------------
t = leer('src/app/core/data/seo-rutas.data.ts')
for m in re.finditer(r"^\s{4}'(/[^']*)':\s*\{(.*?)^\s{4}\}", t, re.M | re.S):
    paginas[m.group(1)] = (campo(m.group(2), 'title'), campo(m.group(2), 'description'))
knx = leer('src/app/core/data/knx.data.ts')
knx_seo = knx[knx.index('export const KNX_SEO'):]
paginas['/knx-zaragoza'] = (campo(knx_seo, 'title'), campo(knx_seo, 'description'))

# --- páginas que salen de datos ----------------------------------------------------------------
uc = leer('src/app/core/services/use-cases.service.ts')
for slug, b in bloques_por_slug(uc):
    titulo = campo(b, 'seoTitle') or (campo(b, 'titulo') + ' | Civitec Domótica')
    paginas['/domotica/' + slug] = (titulo, campo(b, 'metaDescription') or campo(b, 'descripcion'))
seg = leer('src/app/core/services/empresa-segmentos.service.ts')
for slug, b in bloques_por_slug(seg):
    seo = b[b.index('seo: {'):]
    paginas['/empresas/' + slug] = (campo(seo, 'title'), campo(seo, 'description'))
pr = leer('src/app/core/services/proyectos.service.ts')
for slug, b in bloques_por_slug(pr):
    if 'ficha: {' in b:
        paginas['/proyectos/' + slug] = (campo(b, 'seoTitle'), campo(b, 'seoDescription'))

SIN_INDICE = {'/gracias', '/404'}
rutas = set(paginas)

# --- 1. títulos y descripciones únicos ---------------------------------------------------------
for i, nombre in ((0, 'título'), (1, 'descripción')):
    vistos = {}
    for ruta, par in sorted(paginas.items()):
        v = par[i]
        if not v:
            fallos.append(f'{ruta}: sin {nombre}')
            continue
        if v in vistos:
            fallos.append(f'{nombre} repetido en {vistos[v]} y {ruta}: «{v[:70]}»')
        vistos[v] = ruta
        limite = 65 if i == 0 else 160
        if len(v) > limite:
            avisos.append(f'{ruta}: {nombre} de {len(v)} caracteres (más de {limite})')

# --- 4. «domótica Zaragoza» solo en la portada -------------------------------------------------
for ruta, (titulo, _) in paginas.items():
    if ruta != '/' and titulo and re.match(r'(?i)\s*dom[oó]tica (en )?zaragoza\b', titulo):
        fallos.append(f'{ruta}: su título empieza por «domótica Zaragoza», que es de la portada')

# --- 2. enlaces internos -----------------------------------------------------------------------
REDIRIGEN = set(re.findall(r"path:\s*'([^']+)',\s*redirectTo", leer('src/app/app-routing.module.ts')))
enlaces = []   # (fichero, destino)
for f in list(SRC.rglob('*.html')) + list(SRC.rglob('*.ts')):
    if f.name == 'index.html' or f.name.endswith('.spec.ts'):
        continue
    txt = f.read_text(encoding='utf-8')
    rel = f.relative_to(RAIZ).as_posix()
    for patron in (r'routerLink="(/[^"]*)"', r"navigateTo\('(/[^']*)'\)", r"\bruta:\s*'(/[^']*)'",
                   r"navigate(?:ByUrl)?\(\[?'(/[^']*)'\]?\)", r"\[routerLink\]=\"'(/[^']*)'\"",
                   r"urlBoton(?:: string)?\s*=\s*\"?'?(/[a-z0-9/-]*)", r'href="(/(?!assets)[a-z0-9/-]*)"'):
        for m in re.finditer(patron, txt):
            enlaces.append((rel, m.group(1)))
    for m in re.finditer(r"\[routerLink\]=\"\['(/[a-z-]+)',\s*'([a-z0-9-]+)'\]\"", txt):
        enlaces.append((rel, m.group(1) + '/' + m.group(2)))
# el caso real que enlaza cada página de /domotica y de /empresas
for origen, texto in (('use-cases.service.ts', uc), ('empresa-segmentos.service.ts', seg)):
    for slug, b in bloques_por_slug(texto):
        m = re.search(r"\bcaso:\s*\{[^}]*?slug:\s*'([^']+)'", b)
        if m:
            enlaces.append((origen + ' → ' + slug, '/proyectos/' + m.group(1)))
for origen, destino in enlaces:
    d = destino.split('?')[0].split('#')[0].rstrip('/') or '/'
    if d not in rutas:
        fallos.append(f'enlace a una ruta que no existe: {destino}  (en {origen})')
    elif d.lstrip('/') in REDIRIGEN:
        fallos.append(f'enlace a una ruta que redirige: {destino}  (en {origen})')

# páginas a las que no lleva ningún enlace interno
destinos = {(d.split('?')[0].rstrip('/') or '/') for _, d in enlaces}
# las listas (/domotica-informacion, /empresas, /proyectos) enlazan cada ficha con [routerLink] de datos
enlazadas_por_lista = {r for r in rutas if re.match(r'/(domotica|empresas|proyectos)/', r)}
for r in sorted(rutas - destinos - enlazadas_por_lista - SIN_INDICE):
    avisos.append(f'{r}: ningún enlace interno fijo lleva aquí')

# --- 3. prerender y sitemap --------------------------------------------------------------------
ang = json.loads(leer('angular.json'))
prer = set()
for proyecto in ang['projects'].values():
    prer |= set(proyecto.get('architect', {}).get('prerender', {}).get('options', {}).get('routes', []))
mapa = {re.sub(r'^https://civitech\.es', '', u).rstrip('/') or '/'
        for u in re.findall(r'<loc>([^<]+)</loc>', leer('src/sitemap.xml'))}
for r in sorted(rutas - SIN_INDICE - prer):
    fallos.append(f'{r}: no está en el prerender (angular.json)')
for r in sorted(rutas - SIN_INDICE - mapa):
    fallos.append(f'{r}: no está en el sitemap')
for r in sorted(prer - rutas):
    fallos.append(f'{r}: está en el prerender y no es una página')
for r in sorted(mapa - rutas):
    fallos.append(f'{r}: está en el sitemap y no es una página')
for r in sorted(mapa & SIN_INDICE):
    fallos.append(f'{r}: página sin índice dentro del sitemap')

# las rutas retiradas tienen que redirigir (301) en functions/_middleware.js
medio = leer('functions/_middleware.js')
for vieja in ('/acerca-de-nosotros', '/domotica/negocios-locales-inteligentes'):
    if f"'{vieja}'" not in medio:
        fallos.append(f'{vieja}: retirada y sin redirección en functions/_middleware.js')

# el sitemap de vídeo solo puede nombrar páginas que existen
sv = SRC / 'sitemap-video.xml'
if sv.exists():
    for u in re.findall(r'<loc>([^<]+)</loc>', sv.read_text(encoding='utf-8')):
        r = re.sub(r'^https://civitech\.es', '', u).rstrip('/') or '/'
        if r not in rutas:
            fallos.append(f'{r}: está en el sitemap de vídeo y no es una página')

# --- 5. sin raya «—» en lo que se ve -----------------------------------------------------------
for rel in ('src/app/core/services/use-cases.service.ts', 'src/app/core/services/empresa-segmentos.service.ts',
            'src/app/core/data/seo-rutas.data.ts', 'src/app/features/empresas/empresas.component.html',
            'src/app/features/empresa-detalle/empresa-detalle.component.html',
            'src/app/features/use-case-detalle/use-case-detalle.component.html'):
    for n, linea in enumerate(leer(rel).splitlines(), 1):
        sin_comentario = re.sub(r'//.*$|/\*.*?\*/|^\s*\*.*$|<!--.*?-->', '', linea)
        if '—' in sin_comentario:
            fallos.append(f'{rel}:{n}: raya «—» en un texto')

print(f'{len(paginas)} páginas · {len(enlaces)} enlaces internos · {len(prer)} rutas en prerender · {len(mapa)} en sitemap')
for a in avisos:
    print('  aviso:', a)
for f in fallos:
    print('  FALLO:', f)
print('OK: sin fallos' if not fallos else f'{len(fallos)} fallos')
sys.exit(1 if fallos else 0)
