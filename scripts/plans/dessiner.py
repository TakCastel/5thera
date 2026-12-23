"""python3 scripts/plans/dessiner.py [numéro ...] : dessine les plans de chaque scène dans public/assets/plans."""
import fcntl
import glob
import importlib.util
import json
import os
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(os.path.dirname(ICI))
SORTIE = os.path.join(RACINE, 'public', 'assets', 'plans')
INDEX = os.path.join(RACINE, 'data', 'plans.json')
sys.path.insert(0, ICI)
os.makedirs(SORTIE, exist_ok=True)

for f in sorted(glob.glob(os.path.join(ICI, 'plan_*.py'))):
    num = os.path.basename(f)[5:-3]
    if len(sys.argv) > 1 and num not in sys.argv[1:]:
        continue
    spec = importlib.util.spec_from_file_location('plan_' + num, f)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    for vieux in glob.glob(os.path.join(SORTIE, m.ID + '[-.]*')):
        if not vieux.startswith(os.path.join(SORTIE, m.ID + '-enigmes')):
            os.remove(vieux)
    fiche = {}
    for p in m.PLANS:
        k = p['carte']
        cadre = p.get('cadre', (0, 0, k.W, k.H))
        mj = bool(p.get('mj'))
        a, b = k.vue(*cadre), k.vue(*cadre, True)
        open(os.path.join(SORTIE, f"{m.ID}-{p['cle']}.svg"), 'w').write(a)
        if not mj and a != b:
            open(os.path.join(SORTIE, f"{m.ID}-{p['cle']}-joueurs.svg"), 'w').write(b)
        fiche[p['cle']] = {'titre': p['titre'], 'phrase': p['phrase'], 'l': round((cadre[2] - cadre[0]) * 40), 'h': round((cadre[3] - cadre[1]) * 40), 'joueurs': 'aucun' if mj else 'autre' if a != b else 'meme'}
    with open(INDEX + '.verrou', 'w') as v:
        fcntl.flock(v, fcntl.LOCK_EX)
        index = json.load(open(INDEX)) if os.path.exists(INDEX) else {}
        index[m.ID.replace('--', '/')] = fiche
        json.dump(dict(sorted(index.items())), open(INDEX, 'w'), ensure_ascii=False, indent=2)
    print(num, ', '.join(fiche))
