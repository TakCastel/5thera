"""python3 scripts/plans/dessiner.py [numéro ...] : dessine les plans dans public/assets/plans et leur légende dans data/plans.json."""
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
index = json.load(open(INDEX)) if os.path.exists(INDEX) else {}

for f in sorted(glob.glob(os.path.join(ICI, 'plan_*.py'))):
    num = os.path.basename(f)[5:-3]
    if len(sys.argv) > 1 and num not in sys.argv[1:]:
        continue
    spec = importlib.util.spec_from_file_location('plan_' + num, f)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    for joueurs in (False, True):
        with open(os.path.join(SORTIE, f'{m.ID}{"-joueurs" if joueurs else ""}.svg'), 'w') as s:
            s.write(m.c.svg(joueurs))
    index[m.ID.replace('--', '/')] = {
        'titre': m.c.titre,
        'legende': [{'n': str(n), 'nom': nom, 'texte': t, 'mj': bool(mj)} for n, nom, t, mj in m.LEGENDE],
        **({'signes': m.SIGNES} if hasattr(m, 'SIGNES') else {}),
    }
    print(num, m.c.titre)
json.dump(dict(sorted(index.items())), open(INDEX, 'w'), ensure_ascii=False, indent=2)
