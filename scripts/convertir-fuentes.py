"""Convierte las fuentes WOFF de @fontsource a TTF (jsPDF solo acepta TTF) y
guarda el ancho de cada letra, para medir textos igual en pantalla y en el PDF.

Uso (solo si se cambian las fuentes):  pip install fonttools
                                       python scripts/convertir-fuentes.py
"""
import json
from pathlib import Path
from fontTools.ttLib import TTFont

RAIZ = Path(__file__).resolve().parent.parent
DESTINO = RAIZ / "src" / "assets" / "fonts"
FUENTES = {
    "titulo": ("caprasimo", "caprasimo-latin-400-normal", "Caprasimo-Regular"),
    "normal": ("atkinson-hyperlegible", "atkinson-hyperlegible-latin-400-normal", "AtkinsonHyperlegible-Regular"),
    "negrita": ("atkinson-hyperlegible", "atkinson-hyperlegible-latin-700-normal", "AtkinsonHyperlegible-Bold"),
}
anchos = {}
for clave, (paquete, archivo, salida) in FUENTES.items():
    fuente = TTFont(RAIZ / "node_modules" / "@fontsource" / paquete / "files" / f"{archivo}.woff")
    fuente.flavor = None
    fuente.save(DESTINO / f"{salida}.ttf")
    em, hmtx = fuente["head"].unitsPerEm, fuente["hmtx"]
    anchos[clave] = {chr(c): round(hmtx[g][0] / em, 4) for c, g in fuente.getBestCmap().items() if 32 <= c < 0x2100}
(DESTINO / "anchos.json").write_text(json.dumps(anchos, ensure_ascii=False), encoding="utf-8")
