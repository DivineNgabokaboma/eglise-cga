'use strict';
// CGA — contenu de la version autonome. Enregistrer en UTF-8.
// Remplacer les valeurs entre guillemets. Conserver les virgules et les crochets.

// Après accord de la CGA, remplacer false par true pour chaque rubrique validée.
const intro = {
  "vision": "Nous rêvons de voir chaque personne découvrir la grâce de Jésus-Christ et la partager dans sa famille, son quartier et sa ville.",
  "mission": "Nous voulons ouvrir la Bible ensemble, accompagner chacun dans la prière et servir nos voisins par des gestes concrets.",
  "visionValidee": false,
  "missionValidee": false,
  "ministeresValides": false
};

// Lieux de culte. Renseigner les horaires confirmés dans la fiche de chaque ville.
const locationsCGA = [
  {
    "name": "Brazzaville",
    "address": "1, rue Zolaboth",
    "landmark": "Arrêt Karibu, Nkombo La Télé",
    "map": "1 rue Zolaboth, Nkombo",
    "horaires": ""
  },
  {
    "name": "Pointe-Noire",
    "address": "8, rue Chinienzi",
    "landmark": "Arrêt Kizito, Nkouikou, ligne 8",
    "map": "8 rue Chinienzi, Nkouikou",
    "horaires": ""
  },
  {
    "name": "Dolisie",
    "address": "2, rue Bakougni",
    "landmark": "Derrière le rond-point Cercle, quartier Bakougni",
    "map": "2 rue Bakougni, quartier Bakougni",
    "horaires": ""
  }
];

// Agenda. Copier une fiche par rencontre. Dates et heures au format local du Congo, avec +01:00.
// Le champ archivage indique la date de retrait du bandeau des événements à venir.
// Utiliser une chaîne vide pour les champs facultatifs (téléphone, références, source, calendrier).
const rencontres = [
  {
    "titre": "Nuit de Traversée",
    "debut": "2026-12-31T21:00:00+01:00",
    "archivage": "2027-01-01T12:00:00+01:00",
    "heure": "21 h 00 à l’aube",
    "lieu": "Brazzaville, arrêt Karibu",
    "adresse": "1, rue Zolaboth, arrêt Karibu, Kombo, Brazzaville",
    "description": "« Entrer dans l’année de l’excellence » avec le pasteur Orphet Nkouka.",
    "references": "Daniel 6, 3 et Colossiens 3, 23",
    "affiche": "traversee.jpg",
    "source": "https://www.facebook.com/photo/?fbid=1676663394501250",
    "telephone": "06 758 79 79",
    "calendrier": "traversee.ics"
  },
  {
    "titre": "Pâques 2026",
    "debut": "2026-04-05T09:00:00+01:00",
    "archivage": "2026-04-06T00:00:00+01:00",
    "heure": "9 h 00",
    "lieu": "Dolisie, quartier Bakougni",
    "adresse": "2, rue Bakougni, derrière le rond-point Cercle, Dolisie",
    "description": "Le culte communautaire de Pâques, sur le thème « La confiance en Dieu », était annoncé en direct de Dolisie avec le pasteur Orphet Nkouka.",
    "references": "",
    "affiche": "paques.jpg",
    "source": "https://www.facebook.com/photo/?fbid=1418541193646806",
    "telephone": "",
    "calendrier": ""
  }
];

// Vidéos YouTube. La première vidéo est mise en avant dans l’accueil et la fenêtre de direct.
const videos = [
  {
    "id": "y0XytSXELIY",
    "img": "culte.avif",
    "title": "Culte du dimanche 27 décembre 2026",
    "type": "Culte dominical",
    "duration": "1:43:39",
    "facebook": "https://www.facebook.com/eglisecga/videos/29568240516164538/"
  },
  {
    "id": "BL-4ofyT1eo",
    "img": "parole.avif",
    "title": "La prière basée sur la Parole de Dieu",
    "type": "Enseignement",
    "duration": "17 min"
  },
  {
    "id": "1vrLhmqrUeQ",
    "img": "midi.avif",
    "title": "21 jours pour devenir gagneurs d’âmes",
    "type": "Midi en prière",
    "duration": "31 min"
  }
];

// Ministères. Les photos sont rangées dans assets/.
const ministries = [
  {
    "name": "Louange",
    "img": "louange.jpg",
    "alt": "Des fidèles chantent et applaudissent",
    "text": "Chanter ensemble aide toute l’assemblée à entrer dans la prière. Les voix et les instruments se préparent en répétition avant d’accompagner le culte.",
    "invite": "Vous aimez chanter ou jouer d’un instrument ? Écrivez-nous pour connaître les modalités de participation."
  },
  {
    "name": "Intercession",
    "img": "priere.jpg",
    "alt": "Une femme en prière",
    "text": "L’équipe se retrouve pour prier pour les familles, les quartiers et les besoins de l’église. Chacun peut apprendre à porter les autres dans la prière, avec discrétion.",
    "invite": "Pour découvrir ce temps de prière, demandez à l’équipe comment participer à une première rencontre."
  },
  {
    "name": "Accueil et service",
    "img": "service.jpg",
    "alt": "Service d’un repas à l’occasion d’une rencontre de la CGA",
    "text": "Indiquer une place, accueillir les nouveaux venus, préparer un repas partagé ou ranger la salle après une rencontre. Ces gestes font une différence dès la première visite.",
    "invite": "Vous aimeriez donner un coup de main ? Précisez votre ville dans votre message à l’équipe."
  }
];

// Galerie. Chaque paire contient le fichier et sa légende.
const gallery = [
  [
    "groupe.png",
    "La communauté réunie"
  ],
  [
    "pasteur.jpg",
    "À la tribune"
  ],
  [
    "assemblee.jpg",
    "Au cœur du culte"
  ],
  [
    "priere.jpg",
    "Un temps de prière"
  ],
  [
    "louange.jpg",
    "Ensemble dans la louange"
  ],
  [
    "accueil.jpg",
    "Un accueil fraternel"
  ],
  [
    "recueillement.jpg",
    "Un moment de recueillement"
  ],
  [
    "service.jpg",
    "Le repas partagé"
  ]
];
