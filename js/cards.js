// Généré à partir de la base de cartes Élémentia. Ne pas modifier à la main : relancer gen_cards.py.
export const CARDS = {
 "braisillon": {
  "id": "braisillon",
  "name": "Braisillon",
  "element": "Feu",
  "style": "Charge",
  "type": "creature",
  "rarity": "Commune",
  "cost": 1,
  "text": "Évolue en Brasier-Loup.",
  "audio": "Braisillon. Un petit lutin de braise. S'il survit un tour, il peut évoluer en Brasier-Loup.",
  "atk": 2,
  "hp": 1,
  "kw": [],
  "elements": [
   "Feu"
  ]
 },
 "brasier-loup": {
  "id": "brasier-loup",
  "name": "Brasier-Loup",
  "element": "Feu",
  "style": "Charge",
  "type": "evolution",
  "rarity": "Rare",
  "cost": 3,
  "text": "Évolution de Braisillon. Piétinement. Évolue en Loup Solaire.",
  "audio": "Brasier-Loup. Il évolue depuis Braisillon. Quand il détruit une créature, les dégâts en trop vont au Gardien adverse.",
  "atk": 4,
  "hp": 4,
  "kw": [
   "pietinement"
  ],
  "elements": [
   "Feu"
  ],
  "evolvesFrom": "braisillon"
 },
 "loup-solaire": {
  "id": "loup-solaire",
  "name": "Loup Solaire",
  "element": "Feu",
  "style": "Charge",
  "type": "evolution",
  "rarity": "Légendaire",
  "cost": 5,
  "text": "Évolution de Brasier-Loup. Piétinement. À l'arrivée : tes autres créatures Feu gagnent +1 attaque ce tour.",
  "audio": "Loup Solaire, la forme ultime de Braisillon. Il piétine, et quand il arrive, tes autres créatures de feu frappent plus fort ce tour.",
  "atk": 6,
  "hp": 6,
  "kw": [
   "pietinement"
  ],
  "elements": [
   "Feu"
  ],
  "evolvesFrom": "brasier-loup",
  "fx": {
   "onPlay": {
    "do": "tempAtkElement",
    "element": "Feu",
    "n": 1
   }
  }
 },
 "renard-ardent": {
  "id": "renard-ardent",
  "name": "Renard Ardent",
  "element": "Feu",
  "style": "Charge",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "Rapide.",
  "audio": "Renard Ardent. Il est rapide : il attaque dès le tour où tu le poses.",
  "atk": 2,
  "hp": 2,
  "kw": [
   "rapide"
  ],
  "elements": [
   "Feu"
  ]
 },
 "coq-flamboyant": {
  "id": "coq-flamboyant",
  "name": "Coq Flamboyant",
  "element": "Feu",
  "style": "Charge",
  "type": "creature",
  "rarity": "Rare",
  "cost": 2,
  "text": "À l'arrivée : tes autres créatures Feu gagnent +1 attaque ce tour.",
  "audio": "Coq Flamboyant. Quand tu le poses, il chante : tes autres créatures de feu gagnent un d'attaque ce tour.",
  "atk": 2,
  "hp": 2,
  "kw": [],
  "elements": [
   "Feu"
  ],
  "fx": {
   "onPlay": {
    "do": "tempAtkElement",
    "element": "Feu",
    "n": 1
   }
  }
 },
 "tigre-de-braise": {
  "id": "tigre-de-braise",
  "name": "Tigre de Braise",
  "element": "Feu",
  "style": "Charge",
  "type": "creature",
  "rarity": "Rare",
  "cost": 4,
  "text": "Furie.",
  "audio": "Tigre de Braise. Il a la furie : il attaque deux fois à chaque tour.",
  "atk": 3,
  "hp": 3,
  "kw": [
   "furie"
  ],
  "elements": [
   "Feu"
  ]
 },
 "dragonnet-de-braise": {
  "id": "dragonnet-de-braise",
  "name": "Dragonnet de Braise",
  "element": "Feu",
  "style": "Charge",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "Évolue en Dragon de Feu.",
  "audio": "Dragonnet de Braise. Un bébé dragon. S'il survit un tour, il peut évoluer en Dragon de Feu.",
  "atk": 2,
  "hp": 3,
  "kw": [],
  "elements": [
   "Feu"
  ]
 },
 "dragon-de-feu": {
  "id": "dragon-de-feu",
  "name": "Dragon de Feu",
  "element": "Feu",
  "style": "Charge",
  "type": "evolution",
  "rarity": "Rare",
  "cost": 4,
  "text": "Évolution de Dragonnet de Braise. Vol.",
  "audio": "Dragon de Feu. Il évolue depuis le Dragonnet. Il vole : il frappe directement le Gardien adverse.",
  "atk": 5,
  "hp": 4,
  "kw": [
   "vol"
  ],
  "elements": [
   "Feu"
  ],
  "evolvesFrom": "dragonnet-de-braise"
 },
 "lutin-cendre": {
  "id": "lutin-cendre",
  "name": "Lutin Cendré",
  "element": "Feu",
  "style": "Brasier",
  "type": "creature",
  "rarity": "Commune",
  "cost": 1,
  "text": "Dernier souffle : 1 dégât au Gardien adverse.",
  "audio": "Lutin Cendré. Quand il est détruit, il explose et fait un dégât au Gardien adverse.",
  "atk": 1,
  "hp": 1,
  "kw": [],
  "elements": [
   "Feu"
  ],
  "fx": {
   "onDeath": {
    "do": "damageEnemyGardien",
    "n": 1
   }
  }
 },
 "salamandre-cracheuse": {
  "id": "salamandre-cracheuse",
  "name": "Salamandre Cracheuse",
  "element": "Feu",
  "style": "Brasier",
  "type": "creature",
  "rarity": "Commune",
  "cost": 3,
  "text": "Archer.",
  "audio": "Salamandre Cracheuse. C'est une archère : elle crache du feu de loin, sans recevoir de riposte.",
  "atk": 3,
  "hp": 2,
  "kw": [
   "archer"
  ],
  "elements": [
   "Feu"
  ]
 },
 "mage-des-cendres": {
  "id": "mage-des-cendres",
  "name": "Mage des Cendres",
  "element": "Feu",
  "style": "Brasier",
  "type": "creature",
  "rarity": "Rare",
  "cost": 4,
  "text": "Quand tu lances un sort : 1 dégât au Gardien adverse.",
  "audio": "Mage des Cendres. Chaque fois que tu lances un sort, il fait un dégât au Gardien adverse.",
  "atk": 3,
  "hp": 4,
  "kw": [],
  "elements": [
   "Feu"
  ],
  "fx": {
   "onSpell": {
    "do": "damageEnemyGardien",
    "n": 1
   }
  }
 },
 "phenix-cendre": {
  "id": "phenix-cendre",
  "name": "Phénix Cendré",
  "element": "Feu",
  "style": "Brasier",
  "type": "creature",
  "rarity": "Rare",
  "cost": 5,
  "text": "Vol. Dernier souffle : 2 dégâts au Gardien adverse.",
  "audio": "Phénix Cendré. Il vole, et quand il est détruit, il fait deux dégâts au Gardien adverse.",
  "atk": 4,
  "hp": 3,
  "kw": [
   "vol"
  ],
  "elements": [
   "Feu"
  ],
  "fx": {
   "onDeath": {
    "do": "damageEnemyGardien",
    "n": 2
   }
  }
 },
 "golem-de-lave": {
  "id": "golem-de-lave",
  "name": "Golem de Lave",
  "element": "Feu",
  "style": "Brasier",
  "type": "creature",
  "rarity": "Rare",
  "cost": 6,
  "text": "Piétinement.",
  "audio": "Golem de Lave. Un géant brûlant. Quand il détruit une créature, les dégâts en trop vont au Gardien adverse.",
  "atk": 6,
  "hp": 6,
  "kw": [
   "pietinement"
  ],
  "elements": [
   "Feu"
  ]
 },
 "titan-du-volcan": {
  "id": "titan-du-volcan",
  "name": "Titan du Volcan",
  "element": "Feu",
  "style": "Brasier",
  "type": "creature",
  "rarity": "Légendaire",
  "cost": 6,
  "text": "À l'arrivée : 2 dégâts à chaque créature adverse.",
  "audio": "Titan du Volcan. Quand il arrive, le volcan explose : deux dégâts à chaque créature adverse.",
  "atk": 5,
  "hp": 6,
  "kw": [],
  "elements": [
   "Feu"
  ],
  "fx": {
   "onPlay": {
    "do": "damageAllEnemy",
    "n": 2
   }
  }
 },
 "boule-de-feu": {
  "id": "boule-de-feu",
  "name": "Boule de feu",
  "element": "Feu",
  "style": "Brasier",
  "type": "spell",
  "rarity": "Commune",
  "cost": 2,
  "text": "3 dégâts à une créature ou au Gardien adverse.",
  "audio": "Boule de feu. Elle fait trois dégâts à une créature, ou au Gardien adverse.",
  "fx": {
   "spell": {
    "do": "damage",
    "n": 3,
    "target": "creatureOrEnemyGardien"
   }
  }
 },
 "etincelles": {
  "id": "etincelles",
  "name": "Étincelles",
  "element": "Feu",
  "style": "Brasier",
  "type": "spell",
  "rarity": "Commune",
  "cost": 1,
  "text": "1 dégât à une créature et 1 dégât au Gardien adverse.",
  "audio": "Étincelles. Un dégât à une créature, et un dégât au Gardien adverse.",
  "fx": {
   "spell": {
    "do": "damagePlusGardien",
    "n": 1,
    "g": 1,
    "target": "anyCreature"
   }
  }
 },
 "pluie-de-braises": {
  "id": "pluie-de-braises",
  "name": "Pluie de braises",
  "element": "Feu",
  "style": "Brasier",
  "type": "spell",
  "rarity": "Rare",
  "cost": 4,
  "text": "2 dégâts à chaque créature adverse.",
  "audio": "Pluie de braises. Deux dégâts à chaque créature adverse.",
  "fx": {
   "spell": {
    "do": "damageAllEnemy",
    "n": 2
   }
  }
 },
 "eruption": {
  "id": "eruption",
  "name": "Éruption",
  "element": "Feu",
  "style": "Brasier",
  "type": "spell",
  "rarity": "Rare",
  "cost": 5,
  "text": "5 dégâts à une créature et 2 dégâts au Gardien adverse.",
  "audio": "Éruption. Cinq dégâts à une créature, et deux dégâts au Gardien adverse.",
  "fx": {
   "spell": {
    "do": "damagePlusGardien",
    "n": 5,
    "g": 2,
    "target": "anyCreature"
   }
  }
 },
 "cri-de-guerre": {
  "id": "cri-de-guerre",
  "name": "Cri de guerre",
  "element": "Feu",
  "style": "Charge",
  "type": "spell",
  "rarity": "Commune",
  "cost": 1,
  "text": "Tes créatures gagnent +1 attaque ce tour.",
  "audio": "Cri de guerre. Toutes tes créatures gagnent un d'attaque ce tour.",
  "fx": {
   "spell": {
    "do": "tempAtkAll",
    "n": 1
   }
  }
 },
 "course-enflammee": {
  "id": "course-enflammee",
  "name": "Course enflammée",
  "element": "Feu",
  "style": "Charge",
  "type": "spell",
  "rarity": "Commune",
  "cost": 1,
  "text": "Une de tes créatures gagne Rapide et +1 attaque ce tour.",
  "audio": "Course enflammée. Une de tes créatures devient rapide et gagne un d'attaque ce tour.",
  "fx": {
   "spell": {
    "do": "rapideTemp",
    "n": 1,
    "target": "ownCreature"
   }
  }
 },
 "tetard-bulle": {
  "id": "tetard-bulle",
  "name": "Têtard Bulle",
  "element": "Eau",
  "style": "Récif",
  "type": "creature",
  "rarity": "Commune",
  "cost": 1,
  "text": "Évolue en Crapaud Geyser.",
  "audio": "Têtard Bulle. S'il survit un tour, il peut évoluer en Crapaud Geyser.",
  "atk": 1,
  "hp": 2,
  "kw": [],
  "elements": [
   "Eau"
  ]
 },
 "crapaud-geyser": {
  "id": "crapaud-geyser",
  "name": "Crapaud Geyser",
  "element": "Eau",
  "style": "Récif",
  "type": "evolution",
  "rarity": "Rare",
  "cost": 3,
  "text": "Évolution de Têtard Bulle. Bouclier. Évolue en Crapaud-Roi des Marais.",
  "audio": "Crapaud Geyser. Il évolue depuis le Têtard. Son bouclier bloque les premiers dégâts qu'il reçoit.",
  "atk": 3,
  "hp": 5,
  "kw": [
   "bouclier"
  ],
  "elements": [
   "Eau"
  ],
  "evolvesFrom": "tetard-bulle"
 },
 "crapaud-roi-des-marais": {
  "id": "crapaud-roi-des-marais",
  "name": "Crapaud-Roi des Marais",
  "element": "Eau",
  "style": "Récif",
  "type": "evolution",
  "rarity": "Légendaire",
  "cost": 5,
  "text": "Évolution de Crapaud Geyser. Bouclier. À l'arrivée : gèle la créature d'en face.",
  "audio": "Crapaud-Roi des Marais, la forme ultime du Têtard. Il a un bouclier, et quand il arrive, il gèle la créature d'en face.",
  "atk": 5,
  "hp": 6,
  "kw": [
   "bouclier"
  ],
  "elements": [
   "Eau"
  ],
  "evolvesFrom": "crapaud-geyser",
  "fx": {
   "onPlay": {
    "do": "freezeOpposite"
   }
  }
 },
 "meduse-gardienne": {
  "id": "meduse-gardienne",
  "name": "Méduse Gardienne",
  "element": "Eau",
  "style": "Récif",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "Bouclier.",
  "audio": "Méduse Gardienne. Son bouclier bloque les premiers dégâts qu'elle reçoit.",
  "atk": 1,
  "hp": 3,
  "kw": [
   "bouclier"
  ],
  "elements": [
   "Eau"
  ]
 },
 "dauphin-soigneur": {
  "id": "dauphin-soigneur",
  "name": "Dauphin Soigneur",
  "element": "Eau",
  "style": "Récif",
  "type": "creature",
  "rarity": "Rare",
  "cost": 3,
  "text": "Soin 2.",
  "audio": "Dauphin Soigneur. Au début de ton tour, il rend deux points de vie à tes créatures voisines.",
  "atk": 2,
  "hp": 3,
  "kw": [],
  "soin": 2,
  "elements": [
   "Eau"
  ]
 },
 "tortue-recif": {
  "id": "tortue-recif",
  "name": "Tortue Récif",
  "element": "Eau",
  "style": "Récif",
  "type": "creature",
  "rarity": "Rare",
  "cost": 4,
  "text": "Bouclier.",
  "audio": "Tortue Récif. Très solide, avec un bouclier qui bloque les premiers dégâts.",
  "atk": 2,
  "hp": 6,
  "kw": [
   "bouclier"
  ],
  "elements": [
   "Eau"
  ]
 },
 "baleine-gardienne": {
  "id": "baleine-gardienne",
  "name": "Baleine Gardienne",
  "element": "Eau",
  "style": "Récif",
  "type": "creature",
  "rarity": "Rare",
  "cost": 5,
  "text": "Bouclier. Soin 1.",
  "audio": "Baleine Gardienne. Elle a un bouclier, et au début de ton tour, elle soigne d'un point tes créatures voisines.",
  "atk": 3,
  "hp": 6,
  "kw": [
   "bouclier"
  ],
  "soin": 1,
  "elements": [
   "Eau"
  ]
 },
 "loutre-farceuse": {
  "id": "loutre-farceuse",
  "name": "Loutre Farceuse",
  "element": "Eau",
  "style": "Marée",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "À l'arrivée : déplace une créature adverse vers un couloir voisin libre.",
  "audio": "Loutre Farceuse. Quand tu la poses, elle pousse une créature adverse dans un couloir voisin vide.",
  "atk": 2,
  "hp": 2,
  "kw": [],
  "elements": [
   "Eau"
  ],
  "fx": {
   "onPlay": {
    "do": "moveEnemy",
    "target": "enemyCreatureMovable"
   }
  }
 },
 "crabe-pince-glace": {
  "id": "crabe-pince-glace",
  "name": "Crabe Pince-Glace",
  "element": "Eau",
  "style": "Marée",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "Quand il frappe une créature, il la gèle.",
  "audio": "Crabe Pince-Glace. La créature qu'il pince est gelée : elle n'attaquera pas à son prochain tour.",
  "atk": 2,
  "hp": 2,
  "kw": [],
  "elements": [
   "Eau"
  ],
  "fx": {
   "onHit": {
    "do": "freezeTarget"
   }
  }
 },
 "raie-volante": {
  "id": "raie-volante",
  "name": "Raie Volante",
  "element": "Eau",
  "style": "Marée",
  "type": "creature",
  "rarity": "Commune",
  "cost": 3,
  "text": "Vol.",
  "audio": "Raie Volante. Elle vole : elle frappe directement le Gardien adverse.",
  "atk": 3,
  "hp": 2,
  "kw": [
   "vol"
  ],
  "elements": [
   "Eau"
  ]
 },
 "hippocampe": {
  "id": "hippocampe",
  "name": "Hippocampe",
  "element": "Eau",
  "style": "Marée",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "Évolue en Cheval des Vagues.",
  "audio": "Hippocampe. S'il survit un tour, il peut évoluer en Cheval des Vagues.",
  "atk": 2,
  "hp": 3,
  "kw": [],
  "elements": [
   "Eau"
  ]
 },
 "cheval-des-vagues": {
  "id": "cheval-des-vagues",
  "name": "Cheval des Vagues",
  "element": "Eau",
  "style": "Marée",
  "type": "evolution",
  "rarity": "Rare",
  "cost": 4,
  "text": "Évolution d'Hippocampe. À l'arrivée : renvoie une créature adverse de coût 2 ou moins dans la main de son propriétaire.",
  "audio": "Cheval des Vagues. Quand il arrive, sa vague renvoie une petite créature adverse dans la main de son joueur.",
  "atk": 4,
  "hp": 5,
  "kw": [],
  "elements": [
   "Eau"
  ],
  "evolvesFrom": "hippocampe",
  "fx": {
   "onPlay": {
    "do": "bounce",
    "target": "enemyCreature",
    "maxCost": 2
   }
  }
 },
 "pieuvre-encreuse": {
  "id": "pieuvre-encreuse",
  "name": "Pieuvre Encreuse",
  "element": "Eau",
  "style": "Marée",
  "type": "creature",
  "rarity": "Rare",
  "cost": 4,
  "text": "Camouflage. À l'arrivée : gèle une créature adverse.",
  "audio": "Pieuvre Encreuse. Les sorts adverses ne peuvent pas la viser, et quand tu la poses, elle gèle une créature adverse.",
  "atk": 3,
  "hp": 4,
  "kw": [
   "camouflage"
  ],
  "elements": [
   "Eau"
  ],
  "fx": {
   "onPlay": {
    "do": "freeze",
    "target": "enemyCreature"
   }
  }
 },
 "kraken-des-abysses": {
  "id": "kraken-des-abysses",
  "name": "Kraken des Abysses",
  "element": "Eau",
  "style": "Marée",
  "type": "creature",
  "rarity": "Légendaire",
  "cost": 6,
  "text": "À l'arrivée : renvoie une créature adverse dans la main de son propriétaire.",
  "audio": "Kraken des Abysses. Quand il arrive, il attrape une créature adverse et la renvoie dans la main de son joueur.",
  "atk": 5,
  "hp": 6,
  "kw": [],
  "elements": [
   "Eau"
  ],
  "fx": {
   "onPlay": {
    "do": "bounce",
    "target": "enemyCreature"
   }
  }
 },
 "souffle-glace": {
  "id": "souffle-glace",
  "name": "Souffle glacé",
  "element": "Eau",
  "style": "Marée",
  "type": "spell",
  "rarity": "Commune",
  "cost": 1,
  "text": "Gèle une créature adverse.",
  "audio": "Souffle glacé. Une créature adverse est gelée : elle n'attaquera pas à son prochain tour.",
  "fx": {
   "spell": {
    "do": "freeze",
    "target": "enemyCreature"
   }
  }
 },
 "vague-scelerate": {
  "id": "vague-scelerate",
  "name": "Vague scélérate",
  "element": "Eau",
  "style": "Marée",
  "type": "spell",
  "rarity": "Commune",
  "cost": 2,
  "text": "Renvoie une créature adverse de coût 3 ou moins dans la main de son propriétaire.",
  "audio": "Vague scélérate. Une créature adverse qui coûte trois ou moins retourne dans la main de son joueur.",
  "fx": {
   "spell": {
    "do": "bounce",
    "target": "enemyCreature",
    "maxCost": 3
   }
  }
 },
 "courant-marin": {
  "id": "courant-marin",
  "name": "Courant marin",
  "element": "Eau",
  "style": "Marée",
  "type": "spell",
  "rarity": "Rare",
  "cost": 1,
  "text": "Échange de place deux créatures adverses voisines.",
  "audio": "Courant marin. Deux créatures adverses côte à côte échangent leur place.",
  "fx": {
   "spell": {
    "do": "swapEnemy",
    "target": "enemyCreatureWithNeighbor"
   }
  }
 },
 "raz-de-maree": {
  "id": "raz-de-maree",
  "name": "Raz-de-marée",
  "element": "Eau",
  "style": "Marée",
  "type": "spell",
  "rarity": "Rare",
  "cost": 5,
  "text": "Gèle toutes les créatures adverses et rend 3 PV à ton Gardien.",
  "audio": "Raz-de-marée. Toutes les créatures adverses sont gelées, et ton Gardien récupère trois points de vie.",
  "fx": {
   "spell": {
    "do": "freezeAllEnemy",
    "heal": 3
   }
  }
 },
 "bulle-protectrice": {
  "id": "bulle-protectrice",
  "name": "Bulle protectrice",
  "element": "Eau",
  "style": "Récif",
  "type": "spell",
  "rarity": "Commune",
  "cost": 1,
  "text": "Une de tes créatures gagne Bouclier.",
  "audio": "Bulle protectrice. Une de tes créatures reçoit un bouclier.",
  "fx": {
   "spell": {
    "do": "giveShield",
    "target": "ownCreature"
   }
  }
 },
 "source-fraiche": {
  "id": "source-fraiche",
  "name": "Source fraîche",
  "element": "Eau",
  "style": "Récif",
  "type": "spell",
  "rarity": "Commune",
  "cost": 3,
  "text": "Rend 4 PV à une créature ou à ton Gardien, puis pioche une carte.",
  "audio": "Source fraîche. Rends quatre points de vie à une créature ou à ton Gardien, puis pioche une carte.",
  "fx": {
   "spell": {
    "do": "healDraw",
    "n": 4,
    "target": "ownCreatureOrGardien"
   }
  }
 },
 "gland-tetu": {
  "id": "gland-tetu",
  "name": "Gland Têtu",
  "element": "Plante",
  "style": "Grands arbres",
  "type": "creature",
  "rarity": "Commune",
  "cost": 1,
  "text": "Évolue en Chêne Sentinelle.",
  "audio": "Gland Têtu. S'il survit un tour, il peut évoluer en Chêne Sentinelle.",
  "atk": 1,
  "hp": 2,
  "kw": [],
  "elements": [
   "Plante"
  ]
 },
 "chene-sentinelle": {
  "id": "chene-sentinelle",
  "name": "Chêne Sentinelle",
  "element": "Plante",
  "style": "Grands arbres",
  "type": "evolution",
  "rarity": "Rare",
  "cost": 3,
  "text": "Évolution de Gland Têtu. Soin 1. Évolue en Chêne Millénaire.",
  "audio": "Chêne Sentinelle. Il évolue depuis le Gland. Au début de ton tour, il soigne d'un point tes créatures voisines.",
  "atk": 3,
  "hp": 5,
  "kw": [],
  "soin": 1,
  "elements": [
   "Plante"
  ],
  "evolvesFrom": "gland-tetu"
 },
 "chene-millenaire": {
  "id": "chene-millenaire",
  "name": "Chêne Millénaire",
  "element": "Plante",
  "style": "Grands arbres",
  "type": "evolution",
  "rarity": "Légendaire",
  "cost": 5,
  "text": "Évolution de Chêne Sentinelle. Soin 2. À l'arrivée : pose une Pousse dans chacun de tes couloirs libres.",
  "audio": "Chêne Millénaire, la forme ultime du Gland. Il soigne ses voisines, et quand il arrive, des Pousses sortent de terre dans tes couloirs vides.",
  "atk": 4,
  "hp": 7,
  "kw": [],
  "soin": 2,
  "elements": [
   "Plante"
  ],
  "evolvesFrom": "chene-sentinelle",
  "fx": {
   "onPlay": {
    "do": "pousseAllFree"
   }
  }
 },
 "herisson-ronce": {
  "id": "herisson-ronce",
  "name": "Hérisson Ronce",
  "element": "Plante",
  "style": "Grands arbres",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "—",
  "audio": "Hérisson Ronce. Pas de pouvoir spécial : deux d'attaque et trois points de vie.",
  "atk": 2,
  "hp": 3,
  "kw": [],
  "elements": [
   "Plante"
  ]
 },
 "pousse-de-liane": {
  "id": "pousse-de-liane",
  "name": "Pousse de Liane",
  "element": "Plante",
  "style": "Grands arbres",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "Évolue en Liane Fouetteuse.",
  "audio": "Pousse de Liane. Solide, et si elle survit un tour, elle peut évoluer en Liane Fouetteuse.",
  "atk": 1,
  "hp": 4,
  "kw": [],
  "elements": [
   "Plante"
  ]
 },
 "liane-fouetteuse": {
  "id": "liane-fouetteuse",
  "name": "Liane Fouetteuse",
  "element": "Plante",
  "style": "Grands arbres",
  "type": "evolution",
  "rarity": "Rare",
  "cost": 4,
  "text": "Évolution de Pousse de Liane. Archer.",
  "audio": "Liane Fouetteuse. Elle frappe de loin avec ses lianes, sans recevoir de riposte.",
  "atk": 4,
  "hp": 5,
  "kw": [
   "archer"
  ],
  "elements": [
   "Plante"
  ],
  "evolvesFrom": "pousse-de-liane"
 },
 "champignon-soigneur": {
  "id": "champignon-soigneur",
  "name": "Champignon Soigneur",
  "element": "Plante",
  "style": "Grands arbres",
  "type": "creature",
  "rarity": "Rare",
  "cost": 3,
  "text": "Soin 2.",
  "audio": "Champignon Soigneur. Au début de ton tour, il rend deux points de vie à tes créatures voisines.",
  "atk": 1,
  "hp": 4,
  "kw": [],
  "soin": 2,
  "elements": [
   "Plante"
  ]
 },
 "plante-carnivore": {
  "id": "plante-carnivore",
  "name": "Plante Carnivore",
  "element": "Plante",
  "style": "Grands arbres",
  "type": "creature",
  "rarity": "Rare",
  "cost": 3,
  "text": "Quand elle détruit une créature, elle gagne +1 / +1.",
  "audio": "Plante Carnivore. Chaque fois qu'elle mange une créature, elle grandit : plus un d'attaque et plus un point de vie.",
  "atk": 3,
  "hp": 3,
  "kw": [],
  "elements": [
   "Plante"
  ],
  "fx": {
   "onKill": {
    "do": "grow",
    "atk": 1,
    "hp": 1
   }
  }
 },
 "grand-sylvain": {
  "id": "grand-sylvain",
  "name": "Grand Sylvain",
  "element": "Plante",
  "style": "Grands arbres",
  "type": "creature",
  "rarity": "Rare",
  "cost": 6,
  "text": "Soin 2.",
  "audio": "Grand Sylvain. Un arbre géant qui rend deux points de vie à tes créatures voisines au début de ton tour.",
  "atk": 4,
  "hp": 7,
  "kw": [],
  "soin": 2,
  "elements": [
   "Plante"
  ]
 },
 "pissenlit-voyageur": {
  "id": "pissenlit-voyageur",
  "name": "Pissenlit Voyageur",
  "element": "Plante",
  "style": "Essaim",
  "type": "creature",
  "rarity": "Commune",
  "cost": 1,
  "text": "Dernier souffle : pose une Pousse dans son couloir.",
  "audio": "Pissenlit Voyageur. Quand il est détruit, ses graines s'envolent : une Pousse apparaît à sa place.",
  "atk": 1,
  "hp": 1,
  "kw": [],
  "elements": [
   "Plante"
  ],
  "fx": {
   "onDeath": {
    "do": "pousseHere"
   }
  }
 },
 "abeille-butineuse": {
  "id": "abeille-butineuse",
  "name": "Abeille Butineuse",
  "element": "Plante",
  "style": "Essaim",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "Vol.",
  "audio": "Abeille Butineuse. Elle vole : elle pique directement le Gardien adverse.",
  "atk": 2,
  "hp": 1,
  "kw": [
   "vol"
  ],
  "elements": [
   "Plante"
  ]
 },
 "lapin-des-pres": {
  "id": "lapin-des-pres",
  "name": "Lapin des Prés",
  "element": "Plante",
  "style": "Essaim",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "À l'arrivée : rend 2 PV à ton Gardien.",
  "audio": "Lapin des Prés. Quand tu le poses, ton Gardien récupère deux points de vie.",
  "atk": 2,
  "hp": 2,
  "kw": [],
  "elements": [
   "Plante"
  ],
  "fx": {
   "onPlay": {
    "do": "healGardien",
    "n": 2
   }
  }
 },
 "cerf-sylvestre": {
  "id": "cerf-sylvestre",
  "name": "Cerf Sylvestre",
  "element": "Plante",
  "style": "Essaim",
  "type": "creature",
  "rarity": "Rare",
  "cost": 4,
  "text": "À l'arrivée : pose une Pousse dans chaque couloir voisin libre.",
  "audio": "Cerf Sylvestre. Quand il arrive, des Pousses apparaissent dans les couloirs vides à côté de lui.",
  "atk": 3,
  "hp": 4,
  "kw": [],
  "elements": [
   "Plante"
  ],
  "fx": {
   "onPlay": {
    "do": "pousseAdjacent"
   }
  }
 },
 "reine-des-fourmis": {
  "id": "reine-des-fourmis",
  "name": "Reine des Fourmis",
  "element": "Plante",
  "style": "Essaim",
  "type": "creature",
  "rarity": "Légendaire",
  "cost": 5,
  "text": "Tes Pousses ont +1 / +1. Au début de ton tour : pose une Pousse dans un de tes couloirs libres.",
  "audio": "Reine des Fourmis. Tes Pousses sont plus fortes, et à chaque tour, elle fait naître une nouvelle Pousse.",
  "atk": 3,
  "hp": 5,
  "kw": [],
  "elements": [
   "Plante"
  ],
  "fx": {
   "aura": {
    "pousse": 1
   },
   "startTurn": {
    "do": "pousseFree"
   }
  }
 },
 "engrais": {
  "id": "engrais",
  "name": "Engrais",
  "element": "Plante",
  "style": "Grands arbres",
  "type": "spell",
  "rarity": "Commune",
  "cost": 1,
  "text": "Une de tes créatures gagne +1 / +2 pour toujours.",
  "audio": "Engrais. Une de tes créatures gagne un d'attaque et deux points de vie, pour toujours.",
  "fx": {
   "spell": {
    "do": "buff",
    "atk": 1,
    "hp": 2,
    "target": "ownCreature"
   }
  }
 },
 "croissance-sauvage": {
  "id": "croissance-sauvage",
  "name": "Croissance sauvage",
  "element": "Plante",
  "style": "Grands arbres",
  "type": "spell",
  "rarity": "Rare",
  "cost": 3,
  "text": "Une de tes créatures gagne +2 / +2 pour toujours.",
  "audio": "Croissance sauvage. Une de tes créatures gagne deux d'attaque et deux points de vie, pour toujours.",
  "fx": {
   "spell": {
    "do": "buff",
    "atk": 2,
    "hp": 2,
    "target": "ownCreature"
   }
  }
 },
 "haie-de-ronces": {
  "id": "haie-de-ronces",
  "name": "Haie de ronces",
  "element": "Plante",
  "style": "Essaim",
  "type": "spell",
  "rarity": "Commune",
  "cost": 2,
  "text": "Pose une Haie 0/4 dans un de tes couloirs libres. Elle n'attaque pas.",
  "audio": "Haie de ronces. Une haie de quatre points de vie pousse dans un de tes couloirs vides. Elle bloque, mais n'attaque pas.",
  "fx": {
   "spell": {
    "do": "haie",
    "target": "ownFreeLane"
   }
  }
 },
 "semis": {
  "id": "semis",
  "name": "Semis",
  "element": "Plante",
  "style": "Essaim",
  "type": "spell",
  "rarity": "Commune",
  "cost": 2,
  "text": "Pose une Pousse dans chacun de tes couloirs libres.",
  "audio": "Semis. Une Pousse apparaît dans chacun de tes couloirs vides.",
  "fx": {
   "spell": {
    "do": "pousseAllFree"
   }
  }
 },
 "photosynthese": {
  "id": "photosynthese",
  "name": "Photosynthèse",
  "element": "Plante",
  "style": "Essaim",
  "type": "spell",
  "rarity": "Rare",
  "cost": 3,
  "text": "Rend 3 PV à chacune de tes créatures et à ton Gardien.",
  "audio": "Photosynthèse. Toutes tes créatures et ton Gardien récupèrent trois points de vie.",
  "fx": {
   "spell": {
    "do": "healAll",
    "n": 3
   }
  }
 },
 "appel-de-la-foret": {
  "id": "appel-de-la-foret",
  "name": "Appel de la forêt",
  "element": "Plante",
  "style": "Essaim",
  "type": "spell",
  "rarity": "Rare",
  "cost": 4,
  "text": "Tes créatures gagnent +1 / +1 pour toujours.",
  "audio": "Appel de la forêt. Toutes tes créatures gagnent un d'attaque et un point de vie, pour toujours.",
  "fx": {
   "spell": {
    "do": "buffAll",
    "atk": 1,
    "hp": 1
   }
  }
 },
 "ecureuil-messager": {
  "id": "ecureuil-messager",
  "name": "Écureuil Messager",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Commune",
  "cost": 1,
  "text": "À l'arrivée : pioche une carte.",
  "audio": "Écureuil Messager. Quand tu le poses, tu pioches une carte.",
  "atk": 1,
  "hp": 1,
  "kw": [],
  "elements": [],
  "fx": {
   "onPlay": {
    "do": "draw",
    "n": 1
   }
  }
 },
 "hibou-veilleur": {
  "id": "hibou-veilleur",
  "name": "Hibou Veilleur",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "Vol.",
  "audio": "Hibou Veilleur. Il vole : il frappe directement le Gardien adverse.",
  "atk": 1,
  "hp": 2,
  "kw": [
   "vol"
  ],
  "elements": []
 },
 "chat-furtif": {
  "id": "chat-furtif",
  "name": "Chat Furtif",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "Camouflage.",
  "audio": "Chat Furtif. Les sorts adverses ne peuvent pas le viser.",
  "atk": 2,
  "hp": 2,
  "kw": [
   "camouflage"
  ],
  "elements": []
 },
 "taupe-fouisseuse": {
  "id": "taupe-fouisseuse",
  "name": "Taupe Fouisseuse",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Commune",
  "cost": 2,
  "text": "Se déplace sans payer d'énergie.",
  "audio": "Taupe Fouisseuse. Elle creuse : elle change de couloir sans payer d'énergie.",
  "atk": 2,
  "hp": 2,
  "kw": [],
  "elements": [],
  "fx": {
   "freeMove": true
  }
 },
 "golem-de-pierre": {
  "id": "golem-de-pierre",
  "name": "Golem de Pierre",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Commune",
  "cost": 3,
  "text": "—",
  "audio": "Golem de Pierre. Pas de pouvoir spécial : trois d'attaque et quatre points de vie.",
  "atk": 3,
  "hp": 4,
  "kw": [],
  "elements": []
 },
 "sanglier-tetu": {
  "id": "sanglier-tetu",
  "name": "Sanglier Têtu",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Commune",
  "cost": 3,
  "text": "—",
  "audio": "Sanglier Têtu. Pas de pouvoir spécial : quatre d'attaque et trois points de vie.",
  "atk": 4,
  "hp": 3,
  "kw": [],
  "elements": []
 },
 "ours-des-montagnes": {
  "id": "ours-des-montagnes",
  "name": "Ours des Montagnes",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Commune",
  "cost": 4,
  "text": "—",
  "audio": "Ours des Montagnes. Pas de pouvoir spécial : quatre d'attaque et cinq points de vie.",
  "atk": 4,
  "hp": 5,
  "kw": [],
  "elements": []
 },
 "cameleon": {
  "id": "cameleon",
  "name": "Caméléon",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Rare",
  "cost": 3,
  "text": "À l'arrivée : choisis son élément (Feu, Eau ou Plante).",
  "audio": "Caméléon. Quand tu le poses, tu choisis s'il devient Feu, Eau ou Plante.",
  "atk": 2,
  "hp": 3,
  "kw": [],
  "elements": [],
  "fx": {
   "onPlay": {
    "do": "chooseElement"
   }
  }
 },
 "corbeau-voleur": {
  "id": "corbeau-voleur",
  "name": "Corbeau Voleur",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Rare",
  "cost": 3,
  "text": "Vol. À l'arrivée : pioche une carte.",
  "audio": "Corbeau Voleur. Il vole, et quand tu le poses, tu pioches une carte.",
  "atk": 2,
  "hp": 2,
  "kw": [
   "vol"
  ],
  "elements": [],
  "fx": {
   "onPlay": {
    "do": "draw",
    "n": 1
   }
  }
 },
 "golem-gardien": {
  "id": "golem-gardien",
  "name": "Golem Gardien",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Rare",
  "cost": 5,
  "text": "Bouclier.",
  "audio": "Golem Gardien. Un mur de pierre avec un bouclier.",
  "atk": 3,
  "hp": 7,
  "kw": [
   "bouclier"
  ],
  "elements": []
 },
 "griffon": {
  "id": "griffon",
  "name": "Griffon",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Rare",
  "cost": 5,
  "text": "Vol.",
  "audio": "Griffon. Il vole : il frappe directement le Gardien adverse.",
  "atk": 4,
  "hp": 5,
  "kw": [
   "vol"
  ],
  "elements": []
 },
 "colosse-de-pierre": {
  "id": "colosse-de-pierre",
  "name": "Colosse de Pierre",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Rare",
  "cost": 6,
  "text": "—",
  "audio": "Colosse de Pierre. Pas de pouvoir spécial, mais énorme : sept d'attaque et six points de vie.",
  "atk": 7,
  "hp": 6,
  "kw": [],
  "elements": []
 },
 "chimere-des-trois-elements": {
  "id": "chimere-des-trois-elements",
  "name": "Chimère des Trois Éléments",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Légendaire",
  "cost": 5,
  "text": "Elle est à la fois Feu, Eau et Plante : elle a l'avantage contre tous, et tous l'ont contre elle.",
  "audio": "Chimère des Trois Éléments. Elle est feu, eau et plante à la fois : elle frappe fort tout le monde, mais tout le monde la frappe fort.",
  "atk": 4,
  "hp": 6,
  "kw": [],
  "elements": [
   "Feu",
   "Eau",
   "Plante"
  ]
 },
 "dragon-ancien": {
  "id": "dragon-ancien",
  "name": "Dragon Ancien",
  "element": "Neutre",
  "style": "Neutre",
  "type": "creature",
  "rarity": "Légendaire",
  "cost": 6,
  "text": "Vol. À l'arrivée : 2 dégâts à une créature.",
  "audio": "Dragon Ancien. Il vole, et quand il arrive, il crache deux dégâts sur une créature.",
  "atk": 5,
  "hp": 5,
  "kw": [
   "vol"
  ],
  "elements": [],
  "fx": {
   "onPlay": {
    "do": "damage",
    "n": 2,
    "target": "anyCreature"
   }
  }
 },
 "potion-de-soin": {
  "id": "potion-de-soin",
  "name": "Potion de soin",
  "element": "Neutre",
  "style": "Neutre",
  "type": "spell",
  "rarity": "Commune",
  "cost": 2,
  "text": "Rend 5 PV à ton Gardien.",
  "audio": "Potion de soin. Ton Gardien récupère cinq points de vie.",
  "fx": {
   "spell": {
    "do": "healGardien",
    "n": 5
   }
  }
 },
 "teleportation": {
  "id": "teleportation",
  "name": "Téléportation",
  "element": "Neutre",
  "style": "Neutre",
  "type": "spell",
  "rarity": "Commune",
  "cost": 1,
  "text": "Déplace une de tes créatures vers n'importe quel couloir libre, même si elle a déjà bougé.",
  "audio": "Téléportation. Une de tes créatures saute dans n'importe quel couloir vide.",
  "fx": {
   "spell": {
    "do": "teleport",
    "target": "ownCreature"
   }
  }
 },
 "carte-au-tresor": {
  "id": "carte-au-tresor",
  "name": "Carte au trésor",
  "element": "Neutre",
  "style": "Neutre",
  "type": "spell",
  "rarity": "Rare",
  "cost": 2,
  "text": "Pioche deux cartes.",
  "audio": "Carte au trésor. Tu pioches deux cartes.",
  "fx": {
   "spell": {
    "do": "draw",
    "n": 2
   }
  }
 },
 "etincelle": {
  "id": "etincelle",
  "name": "Étincelle",
  "element": "Neutre",
  "style": "—",
  "type": "special",
  "rarity": "—",
  "cost": 0,
  "text": "+1 énergie pour ce tour. Donnée au 2e joueur, hors deck.",
  "audio": "Étincelle. Tu gagnes une énergie pour ce tour.",
  "fx": {
   "spell": {
    "do": "energy",
    "n": 1
   }
  }
 },
 "pousse": {
  "id": "pousse",
  "name": "Pousse",
  "element": "Plante",
  "style": "—",
  "type": "token",
  "rarity": "—",
  "cost": 0,
  "text": "Créée par une autre carte.",
  "audio": "Pousse. Une petite plante : un d'attaque, un point de vie.",
  "atk": 1,
  "hp": 1,
  "kw": [],
  "elements": [
   "Plante"
  ]
 },
 "haie": {
  "id": "haie",
  "name": "Haie",
  "element": "Plante",
  "style": "—",
  "type": "token",
  "rarity": "—",
  "cost": 0,
  "text": "Créée par Haie de ronces. N'attaque pas.",
  "audio": "Haie. Elle bloque le couloir, mais n'attaque pas.",
  "atk": 0,
  "hp": 4,
  "kw": [
   "mur"
  ],
  "elements": [
   "Plante"
  ]
 }
};

export const CARD_ORDER = ["braisillon", "brasier-loup", "loup-solaire", "renard-ardent", "coq-flamboyant", "tigre-de-braise", "dragonnet-de-braise", "dragon-de-feu", "lutin-cendre", "salamandre-cracheuse", "mage-des-cendres", "phenix-cendre", "golem-de-lave", "titan-du-volcan", "boule-de-feu", "etincelles", "pluie-de-braises", "eruption", "cri-de-guerre", "course-enflammee", "tetard-bulle", "crapaud-geyser", "crapaud-roi-des-marais", "meduse-gardienne", "dauphin-soigneur", "tortue-recif", "baleine-gardienne", "loutre-farceuse", "crabe-pince-glace", "raie-volante", "hippocampe", "cheval-des-vagues", "pieuvre-encreuse", "kraken-des-abysses", "souffle-glace", "vague-scelerate", "courant-marin", "raz-de-maree", "bulle-protectrice", "source-fraiche", "gland-tetu", "chene-sentinelle", "chene-millenaire", "herisson-ronce", "pousse-de-liane", "liane-fouetteuse", "champignon-soigneur", "plante-carnivore", "grand-sylvain", "pissenlit-voyageur", "abeille-butineuse", "lapin-des-pres", "cerf-sylvestre", "reine-des-fourmis", "engrais", "croissance-sauvage", "haie-de-ronces", "semis", "photosynthese", "appel-de-la-foret", "ecureuil-messager", "hibou-veilleur", "chat-furtif", "taupe-fouisseuse", "golem-de-pierre", "sanglier-tetu", "ours-des-montagnes", "cameleon", "corbeau-voleur", "golem-gardien", "griffon", "colosse-de-pierre", "chimere-des-trois-elements", "dragon-ancien", "potion-de-soin", "teleportation", "carte-au-tresor", "etincelle", "pousse", "haie"];

export const GARDIENS = {
 "ignis": {
  "id": "ignis",
  "name": "Ignis",
  "element": "Feu",
  "style": "Charge",
  "text": "Une de tes créatures gagne +2 attaque ce tour.",
  "power": {
   "do": "tempAtk",
   "n": 2,
   "target": "ownCreature"
  },
  "audio": "Ignis, gardien du feu. Pour deux énergies, une de tes créatures gagne deux d'attaque ce tour."
 },
 "pyra": {
  "id": "pyra",
  "name": "Pyra",
  "element": "Feu",
  "style": "Brasier",
  "text": "1 dégât à une créature ou au Gardien adverse.",
  "power": {
   "do": "damage",
   "n": 1,
   "target": "creatureOrEnemyGardien"
  },
  "audio": "Pyra, gardienne du feu. Pour deux énergies, elle lance une flammèche : un dégât à une créature ou au Gardien adverse."
 },
 "neree": {
  "id": "neree",
  "name": "Nérée",
  "element": "Eau",
  "style": "Marée",
  "text": "Déplace une créature adverse vers un couloir voisin libre.",
  "power": {
   "do": "moveEnemy",
   "target": "enemyCreatureMovable"
  },
  "audio": "Nérée, gardien des marées. Pour deux énergies, il pousse une créature adverse dans un couloir voisin vide."
 },
 "ondine": {
  "id": "ondine",
  "name": "Ondine",
  "element": "Eau",
  "style": "Récif",
  "text": "Rend 2 PV à une créature ou à ton Gardien.",
  "power": {
   "do": "heal",
   "n": 2,
   "target": "ownCreatureOrGardien"
  },
  "audio": "Ondine, gardienne de l'eau. Pour deux énergies, elle rend deux points de vie à une créature ou à ton Gardien."
 },
 "sylvo": {
  "id": "sylvo",
  "name": "Sylvo",
  "element": "Plante",
  "style": "Essaim",
  "text": "Pose une Pousse 1/1 dans un de tes couloirs libres.",
  "power": {
   "do": "pousseLane",
   "target": "ownFreeLane"
  },
  "audio": "Sylvo, gardien des plantes. Pour deux énergies, une Pousse apparaît dans un de tes couloirs vides."
 },
 "gaia": {
  "id": "gaia",
  "name": "Gaïa",
  "element": "Plante",
  "style": "Grands arbres",
  "text": "Une de tes créatures gagne +0 / +2 pour toujours.",
  "power": {
   "do": "buff",
   "atk": 0,
   "hp": 2,
   "target": "ownCreature"
  },
  "audio": "Gaïa, gardienne des forêts. Pour deux énergies, une de tes créatures gagne deux points de vie pour toujours."
 }
};

export const DECKS = {
 "braise-et-seve": {
  "id": "braise-et-seve",
  "name": "Braise et Sève",
  "elements": "Feu + Plante",
  "description": "Attaquer vite, puis faire évoluer ses arbres.",
  "gardien": "ignis",
  "cards": [
   [
    "braisillon",
    2
   ],
   [
    "brasier-loup",
    1
   ],
   [
    "renard-ardent",
    2
   ],
   [
    "coq-flamboyant",
    1
   ],
   [
    "tigre-de-braise",
    1
   ],
   [
    "boule-de-feu",
    2
   ],
   [
    "course-enflammee",
    1
   ],
   [
    "gland-tetu",
    2
   ],
   [
    "chene-sentinelle",
    1
   ],
   [
    "herisson-ronce",
    2
   ],
   [
    "champignon-soigneur",
    1
   ],
   [
    "grand-sylvain",
    1
   ],
   [
    "engrais",
    1
   ],
   [
    "golem-de-pierre",
    1
   ],
   [
    "ecureuil-messager",
    1
   ]
  ]
 },
 "seve-et-maree": {
  "id": "seve-et-maree",
  "name": "Sève et Marée",
  "elements": "Plante + Eau",
  "description": "Remplir le plateau et tenir avec boucliers et soins.",
  "gardien": "sylvo",
  "cards": [
   [
    "pissenlit-voyageur",
    2
   ],
   [
    "abeille-butineuse",
    2
   ],
   [
    "lapin-des-pres",
    1
   ],
   [
    "cerf-sylvestre",
    1
   ],
   [
    "semis",
    1
   ],
   [
    "appel-de-la-foret",
    1
   ],
   [
    "tetard-bulle",
    2
   ],
   [
    "crapaud-geyser",
    1
   ],
   [
    "meduse-gardienne",
    2
   ],
   [
    "tortue-recif",
    1
   ],
   [
    "baleine-gardienne",
    1
   ],
   [
    "bulle-protectrice",
    1
   ],
   [
    "source-fraiche",
    1
   ],
   [
    "ecureuil-messager",
    1
   ],
   [
    "ours-des-montagnes",
    1
   ],
   [
    "potion-de-soin",
    1
   ]
  ]
 },
 "maree-et-braise": {
  "id": "maree-et-braise",
  "name": "Marée et Braise",
  "elements": "Eau + Feu",
  "description": "Gêner l'adversaire, puis finir avec des sorts.",
  "gardien": "pyra",
  "cards": [
   [
    "loutre-farceuse",
    2
   ],
   [
    "crabe-pince-glace",
    2
   ],
   [
    "raie-volante",
    2
   ],
   [
    "pieuvre-encreuse",
    1
   ],
   [
    "souffle-glace",
    1
   ],
   [
    "vague-scelerate",
    1
   ],
   [
    "lutin-cendre",
    1
   ],
   [
    "salamandre-cracheuse",
    2
   ],
   [
    "mage-des-cendres",
    1
   ],
   [
    "phenix-cendre",
    1
   ],
   [
    "pluie-de-braises",
    1
   ],
   [
    "boule-de-feu",
    2
   ],
   [
    "golem-de-pierre",
    2
   ],
   [
    "carte-au-tresor",
    1
   ]
  ]
 }
};
