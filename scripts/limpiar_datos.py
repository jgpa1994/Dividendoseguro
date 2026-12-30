"""Quita de src/data/companies.json los campos internos que la web no muestra
(racional de la nota y comentarios del historial). Ejecutar antes de cada commit de datos:
  python3 scripts/limpiar_datos.py
"""
import json
from pathlib import Path

ruta = Path(__file__).resolve().parent.parent / 'src/data/companies.json'
texto = ruta.read_text(encoding='utf-8')
empresas = json.loads(texto)
quitados = 0
for e in empresas:
    quitados += 'racional' in e
    e.pop('racional', None)
    for h in e.get('historialNota', []):
        quitados += 'comentario' in h
        h.pop('comentario', None)
if quitados:
    fin = '\n' if texto.endswith('\n') else ''
    ruta.write_text(json.dumps(empresas, ensure_ascii=False, indent=1) + fin, encoding='utf-8')
print(f'Campos internos quitados: {quitados}')
