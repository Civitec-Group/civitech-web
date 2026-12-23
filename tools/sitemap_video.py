"""Escribe src/sitemap-video.xml a partir de src/app/core/data/videos.data.ts.

Una entrada por pareja página-vídeo (VIDEO_POR_USECASE, VIDEO_POR_EMPRESA, VIDEO_POR_CASO).
Uso:  py -X utf8 tools/sitemap_video.py          (escribe)
      py -X utf8 tools/sitemap_video.py --ver    (solo dice si el fichero está al día)
"""
import re
import sys
from pathlib import Path
from xml.sax.saxutils import escape

RAIZ = Path(__file__).resolve().parent.parent
DATOS = RAIZ / 'src/app/core/data/videos.data.ts'
SALIDA = RAIZ / 'src/sitemap-video.xml'
PREFIJO = {'VIDEO_POR_USECASE': 'domotica', 'VIDEO_POR_EMPRESA': 'empresas', 'VIDEO_POR_CASO': 'proyectos'}


def leer():
    ts = DATOS.read_text(encoding='utf-8')
    videos = {}
    bloque = ts[ts.index('export const VIDEOS'):ts.index('export const VIDEO_POR_USECASE')]
    for m in re.finditer(r"^    (\w+): \{(.*?)^    \}", bloque, re.S | re.M):
        cuerpo = m.group(2)
        campo = lambda n: re.search(n + r": '((?:[^'\\]|\\.)*)'", cuerpo).group(1).replace("\\'", "'")
        videos[m.group(1)] = {
            'id': campo('id'), 'titulo': campo('titulo'), 'descripcion': campo('descripcion'),
            'seg': int(re.search(r'duracionSeg: (\d+)', cuerpo).group(1)), 'subido': campo('subidoISO'),
        }
    paginas = []
    for mapa, prefijo in PREFIJO.items():
        cuerpo = re.search(r'export const ' + mapa + r'[^=]*= \{(.*?)\n\};', ts, re.S).group(1)
        for slug, claves in re.findall(r"'([\w-]+)': \[([^\]]*)\]", cuerpo):
            for clave in re.findall(r"'(\w+)'", claves):
                paginas.append((f'https://civitech.es/{prefijo}/{slug}/', clave))
    return videos, paginas


def xml(videos, paginas):
    lineas = ['<?xml version="1.0" encoding="UTF-8"?>',
              '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
              '        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">', '']
    urls = []
    for url, _ in paginas:
        if url not in urls:
            urls.append(url)
    for url in urls:
        lineas.append('  <url>')
        lineas.append(f'    <loc>{url}</loc>')
        for u, clave in paginas:
            if u != url:
                continue
            v = videos[clave]
            lineas += [
                '    <video:video>',
                f"      <video:thumbnail_loc>https://i.ytimg.com/vi/{v['id']}/maxresdefault.jpg</video:thumbnail_loc>",
                f"      <video:title>{escape(v['titulo'])}</video:title>",
                f"      <video:description>{escape(v['descripcion'])}</video:description>",
                f"      <video:player_loc>https://www.youtube.com/embed/{v['id']}</video:player_loc>",
                f"      <video:duration>{v['seg']}</video:duration>",
                f"      <video:publication_date>{v['subido'].replace('Z', '+00:00')}</video:publication_date>",
                '      <video:family_friendly>yes</video:family_friendly>',
                '      <video:requires_subscription>no</video:requires_subscription>',
                '      <video:live>no</video:live>',
                '    </video:video>',
            ]
        lineas += ['  </url>', '']
    lineas.append('</urlset>')
    return '\n'.join(lineas) + '\n'


if __name__ == '__main__':
    videos, paginas = leer()
    texto = xml(videos, paginas)
    if '--ver' in sys.argv:
        al_dia = SALIDA.read_text(encoding='utf-8').replace('\r\n', '\n') == texto
        print('sitemap-video.xml al día' if al_dia else 'sitemap-video.xml DESFASADO: ejecuta tools/sitemap_video.py')
        sys.exit(0 if al_dia else 1)
    SALIDA.write_text(texto, encoding='utf-8', newline='\n')
    print(f'{len(videos)} vídeos, {len(paginas)} parejas página-vídeo, {len(set(u for u, _ in paginas))} páginas')
