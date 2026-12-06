import json, re, sys, unicodedata
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cartes import cartes, decks

def slug(s):
    s = unicodedata.normalize('NFD', s)
    s = ''.join(ch for ch in s if unicodedata.category(ch) != 'Mn')
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

TYPE = {'Créature':'creature','Évolution':'evolution','Sort':'spell','Spéciale':'special','Jeton':'token'}
KW = {
 'Renard Ardent':['rapide'], 'Tigre de Braise':['furie'], 'Brasier-Loup':['pietinement'], 'Loup Solaire':['pietinement'],
 'Dragon de Feu':['vol'], 'Salamandre Cracheuse':['archer'], 'Phénix Cendré':['vol'], 'Golem de Lave':['pietinement'],
 'Crapaud Geyser':['bouclier'], 'Crapaud-Roi des Marais':['bouclier'], 'Méduse Gardienne':['bouclier'], 'Tortue Récif':['bouclier'],
 'Baleine Gardienne':['bouclier'], 'Raie Volante':['vol'], 'Pieuvre Encreuse':['camouflage'], 'Liane Fouetteuse':['archer'],
 'Abeille Butineuse':['vol'], 'Hibou Veilleur':['vol'], 'Chat Furtif':['camouflage'], 'Corbeau Voleur':['vol'],
 'Golem Gardien':['bouclier'], 'Griffon':['vol'], 'Dragon Ancien':['vol'], 'Haie':['mur'],
}
SOIN = {'Chêne Sentinelle':1,'Chêne Millénaire':2,'Champignon Soigneur':2,'Grand Sylvain':2,'Dauphin Soigneur':2,'Baleine Gardienne':1}
EVO = {'Brasier-Loup':'Braisillon','Loup Solaire':'Brasier-Loup','Dragon de Feu':'Dragonnet de Braise',
       'Crapaud Geyser':'Têtard Bulle','Crapaud-Roi des Marais':'Crapaud Geyser','Cheval des Vagues':'Hippocampe',
       'Chêne Sentinelle':'Gland Têtu','Chêne Millénaire':'Chêne Sentinelle','Liane Fouetteuse':'Pousse de Liane'}
FX = {
 # créatures
 'Loup Solaire': {'onPlay':{'do':'tempAtkElement','element':'Feu','n':1}},
 'Coq Flamboyant': {'onPlay':{'do':'tempAtkElement','element':'Feu','n':1}},
 'Lutin Cendré': {'onDeath':{'do':'damageEnemyGardien','n':1}},
 'Mage des Cendres': {'onSpell':{'do':'damageEnemyGardien','n':1}},
 'Phénix Cendré': {'onDeath':{'do':'damageEnemyGardien','n':2}},
 'Titan du Volcan': {'onPlay':{'do':'damageAllEnemy','n':2}},
 'Crapaud-Roi des Marais': {'onPlay':{'do':'freezeOpposite'}},
 'Loutre Farceuse': {'onPlay':{'do':'moveEnemy','target':'enemyCreatureMovable'}},
 'Crabe Pince-Glace': {'onHit':{'do':'freezeTarget'}},
 'Cheval des Vagues': {'onPlay':{'do':'bounce','target':'enemyCreature','maxCost':2}},
 'Pieuvre Encreuse': {'onPlay':{'do':'freeze','target':'enemyCreature'}},
 'Kraken des Abysses': {'onPlay':{'do':'bounce','target':'enemyCreature'}},
 'Chêne Millénaire': {'onPlay':{'do':'pousseAllFree'}},
 'Plante Carnivore': {'onKill':{'do':'grow','atk':1,'hp':1}},
 'Pissenlit Voyageur': {'onDeath':{'do':'pousseHere'}},
 'Lapin des Prés': {'onPlay':{'do':'healGardien','n':2}},
 'Cerf Sylvestre': {'onPlay':{'do':'pousseAdjacent'}},
 'Reine des Fourmis': {'aura':{'pousse':1}, 'startTurn':{'do':'pousseFree'}},
 'Écureuil Messager': {'onPlay':{'do':'draw','n':1}},
 'Taupe Fouisseuse': {'freeMove':True},
 'Caméléon': {'onPlay':{'do':'chooseElement'}},
 'Corbeau Voleur': {'onPlay':{'do':'draw','n':1}},
 'Chimère des Trois Éléments': {'elements':['Feu','Eau','Plante']},
 'Dragon Ancien': {'onPlay':{'do':'damage','n':2,'target':'anyCreature'}},
 # sorts
 'Boule de feu': {'spell':{'do':'damage','n':3,'target':'creatureOrEnemyGardien'}},
 'Étincelles': {'spell':{'do':'damagePlusGardien','n':1,'g':1,'target':'anyCreature'}},
 'Pluie de braises': {'spell':{'do':'damageAllEnemy','n':2}},
 'Éruption': {'spell':{'do':'damagePlusGardien','n':5,'g':2,'target':'anyCreature'}},
 'Cri de guerre': {'spell':{'do':'tempAtkAll','n':1}},
 'Course enflammée': {'spell':{'do':'rapideTemp','n':1,'target':'ownCreature'}},
 'Souffle glacé': {'spell':{'do':'freeze','target':'enemyCreature'}},
 'Vague scélérate': {'spell':{'do':'bounce','target':'enemyCreature','maxCost':3}},
 'Courant marin': {'spell':{'do':'swapEnemy','target':'enemyCreatureWithNeighbor'}},
 'Raz-de-marée': {'spell':{'do':'freezeAllEnemy','heal':3}},
 'Bulle protectrice': {'spell':{'do':'giveShield','target':'ownCreature'}},
 'Source fraîche': {'spell':{'do':'healDraw','n':4,'target':'ownCreatureOrGardien'}},
 'Engrais': {'spell':{'do':'buff','atk':1,'hp':2,'target':'ownCreature'}},
 'Croissance sauvage': {'spell':{'do':'buff','atk':2,'hp':2,'target':'ownCreature'}},
 'Haie de ronces': {'spell':{'do':'haie','target':'ownFreeLane'}},
 'Semis': {'spell':{'do':'pousseAllFree'}},
 'Photosynthèse': {'spell':{'do':'healAll','n':3}},
 'Appel de la forêt': {'spell':{'do':'buffAll','atk':1,'hp':1}},
 'Potion de soin': {'spell':{'do':'healGardien','n':5}},
 'Téléportation': {'spell':{'do':'teleport','target':'ownCreature'}},
 'Carte au trésor': {'spell':{'do':'draw','n':2}},
 'Étincelle': {'spell':{'do':'energy','n':1}},
}
out = {}
order = []
for (nom, el, style, typ, rar, cout, att, pv, pts, texte, audio) in cartes:
    cid = slug(nom)
    d = {'id':cid, 'name':nom, 'element':el, 'style':style, 'type':TYPE[typ], 'rarity':rar,
         'cost': cout if cout is not None else 0, 'text':texte, 'audio':audio}
    if att is not None:
        d['atk'] = att; d['hp'] = pv
        d['kw'] = KW.get(nom, [])
        if nom in SOIN: d['soin'] = SOIN[nom]
        els = FX.get(nom, {}).get('elements')
        d['elements'] = els if els else ([] if el == 'Neutre' else [el])
    if nom in EVO: d['evolvesFrom'] = slug(EVO[nom])
    fx = {k:v for k,v in FX.get(nom, {}).items() if k != 'elements'}
    if fx: d['fx'] = fx
    if TYPE[typ] in ('spell','special') and 'spell' not in fx:
        raise SystemExit('sort sans effet: ' + nom)
    out[cid] = d; order.append(cid)

GARD = [
 ('ignis','Ignis','Feu','Charge','Une de tes créatures gagne +2 attaque ce tour.', {'do':'tempAtk','n':2,'target':'ownCreature'},
  "Ignis, gardien du feu. Pour deux énergies, une de tes créatures gagne deux d'attaque ce tour."),
 ('pyra','Pyra','Feu','Brasier','1 dégât à une créature ou au Gardien adverse.', {'do':'damage','n':1,'target':'creatureOrEnemyGardien'},
  "Pyra, gardienne du feu. Pour deux énergies, elle lance une flammèche : un dégât à une créature ou au Gardien adverse."),
 ('neree','Nérée','Eau','Marée','Déplace une créature adverse vers un couloir voisin libre.', {'do':'moveEnemy','target':'enemyCreatureMovable'},
  "Nérée, gardien des marées. Pour deux énergies, il pousse une créature adverse dans un couloir voisin vide."),
 ('ondine','Ondine','Eau','Récif','Rend 2 PV à une créature ou à ton Gardien.', {'do':'heal','n':2,'target':'ownCreatureOrGardien'},
  "Ondine, gardienne de l'eau. Pour deux énergies, elle rend deux points de vie à une créature ou à ton Gardien."),
 ('sylvo','Sylvo','Plante','Essaim','Pose une Pousse 1/1 dans un de tes couloirs libres.', {'do':'pousseLane','target':'ownFreeLane'},
  "Sylvo, gardien des plantes. Pour deux énergies, une Pousse apparaît dans un de tes couloirs vides."),
 ('gaia','Gaïa','Plante','Grands arbres','Une de tes créatures gagne +0 / +2 pour toujours.', {'do':'buff','atk':0,'hp':2,'target':'ownCreature'},
  "Gaïa, gardienne des forêts. Pour deux énergies, une de tes créatures gagne deux points de vie pour toujours."),
]
gardiens = {g[0]:{'id':g[0],'name':g[1],'element':g[2],'style':g[3],'text':g[4],'power':g[5],'audio':g[6]} for g in GARD}
DECK_INFO = {
 'Braise et Sève': ('braise-et-seve', 'Feu + Plante', 'Attaquer vite, puis faire évoluer ses arbres.', 'ignis'),
 'Sève et Marée': ('seve-et-maree', 'Plante + Eau', 'Remplir le plateau et tenir avec boucliers et soins.', 'sylvo'),
 'Marée et Braise': ('maree-et-braise', 'Eau + Feu', "Gêner l'adversaire, puis finir avec des sorts.", 'pyra'),
}
dk = {}
for name, lst in decks.items():
    i, els, desc, g = DECK_INFO[name]
    dk[i] = {'id':i,'name':name,'elements':els,'description':desc,'gardien':g,'cards':[[slug(c), n] for c, n in lst]}
    assert sum(n for _, n in lst) == 20
    for c, _ in lst: assert slug(c) in out, c
js = '// Généré à partir de la base de cartes Élémentia. Ne pas modifier à la main : relancer gen_cards.py.\n'
js += 'export const CARDS = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n\n'
js += 'export const CARD_ORDER = ' + json.dumps(order, ensure_ascii=False) + ';\n\n'
js += 'export const GARDIENS = ' + json.dumps(gardiens, ensure_ascii=False, indent=1) + ';\n\n'
js += 'export const DECKS = ' + json.dumps(dk, ensure_ascii=False, indent=1) + ';\n'
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', 'cards.js'), 'w', encoding='utf-8').write(js)
print(len(out), 'cartes ;', len(dk), 'decks')
