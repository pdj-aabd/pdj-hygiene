/* ============================================================
   GUIDE DE MISE EN PLACE DU PETIT-DÉJEUNER — CONTENU
   Un seul fichier à modifier pour corriger un texte, une photo ou l'ordre des étapes.

   ÉTAPES : écrites dans l'ordre réel de la matinée (de haut en bas).
     id   identifiant (ne pas changer : il sert à retenir ce qui est fait)
     z    tuile : salle · froid · chaud · boissons
     g    petit groupe affiché au-dessus du titre
     t    l'action (un verbe, très court)
     d    un seul repère utile
     img  photo dans media/ (sans .jpg) · pic = pictogramme si la photo reste à prendre
     m    repères sur la photo, en % : ['c', x, y, rayon] = cercle · ['f', x1, y1, x2, y2] = flèche vers (x2,y2)
     v    courte vidéo dans media/ (sans .mp4)
     r    1 = la photo principale montre déjà le bon résultat
     ok   photo du bon résultat [image, texte] · ko = erreur à éviter [image, texte]
          en plus, si utile : un autre titre pour la vignette, puis des repères. Titre avec ✓ = bon résultat ; sans ✓ = simple aide (« Où est-ce ? »)
     aide phrases de « Je suis bloqué »
     app  fiche « Comment ça marche »
   ============================================================ */
const GUIDE_VERSION = '1.1.0';

const ZONES = [
  { k:'salle',    t:'Ouvrir la salle', img:'tables', pos:'50% 12%', c:'#0E7490' },
  { k:'froid',    t:'Buffet froid',    img:'froid-plateaux', c:'#1D4ED8' },
  { k:'chaud',    t:'Buffet chaud',    img:'cocottes',      c:'#B45309' },
  { k:'boissons', t:'Boissons',        img:'boissons-vue', pos:'0% 50%', c:'#7C3AED' }
];

const ETAPES = [
  /* ---------- Je me prépare ---------- */
  { id:'mains', z:'salle', g:'Je me prépare', t:'Se laver les mains', d:'30 secondes, avec du savon.', img:'lave-mains', m:[['c',30.7,61.5,8,17],['c',61.3,33,20,26]],
    aide:['Le savon et le papier sont au-dessus de l\'évier de la cuisine.', 'Paumes, dos des mains, ongles, poignets. Séchez au papier.', 'Malade ou blessé ? Prévenez le responsable avant de toucher un aliment.'] },
  { id:'tablier', z:'salle', g:'Je me prépare', t:'Mettre le tablier et la charlotte', d:'Cheveux attachés. Ni bague, ni montre.', pic:'tablier',
    aide:['Rangez votre GSM personnel au casier.', 'Pas de charlotte ? Demandez au responsable.'] },
  { id:'cles', z:'salle', g:'Je me prépare', t:'Prendre les clés du petit-déjeuner', d:'Elles ouvrent les placards du buffet.', pic:'🔑',
    aide:['Demandez les clés à la réception.'] },

  /* ---------- En arrivant : contrôler le froid, faire dégeler ---------- */
  { id:'frigos-temp', z:'froid', g:'En arrivant', t:'Lire la température des frigos', d:'Le chiffre rouge, en haut de la porte.', img:'frigos-ecran', m:[['c',27,16.8,4.5,8.5],['c',89.1,30.9,4.5,8.5]], app:'frigo', lien:'../#/phase/t_open', lienT:'Noter dans l\'app PDJ',
    aide:['Frigo : 7 °C ou moins. Congélateur : −18 °C ou plus froid.', 'Trop chaud ? Fermez bien la porte et prévenez le responsable.', 'Ne touchez pas au petit interrupteur, à côté du chiffre.'] },
  { id:'degeler', z:'chaud', g:'En arrivant', t:'Sortir les pains du congélateur', d:'Et les viennoiseries : tout doit dégeler.', img:'congelateur', m:[['c',38.5,29,15,18]], lien:'../#/phase/cuisson', lienT:'Voir les quantités',
    aide:['Grands pains : 1 heure avant le four. Viennoiseries : 15 minutes.', 'Posez-les sur une grille propre, jamais dans l\'évier.', 'Refermez vite la porte du congélateur.'] },

  /* ---------- Machine à café : elle met du temps à chauffer ---------- */
  { id:'cafe-ouvrir', z:'boissons', g:'Machine à café', t:'Ouvrir la porte de la machine à café', d:'Tirez le bord gauche vers vous.', img:'cafe-ouvrir', m:[['f',36,31,10,25]], v:'cafe-allumer', app:'cafe',
    aide:['La grande façade noire avec l\'écran est une porte.', 'Glissez les doigts en haut, à gauche.'] },
  { id:'cafe-inter', z:'boissons', g:'Machine à café', t:'Appuyer sur le bouton noir', d:'Côté « I », en haut à gauche.', img:'cafe-inter', m:[['c',8,33,8]], v:'cafe-allumer', app:'cafe',
    aide:['« I » = allumé. « O » = éteint.', 'Le bouton est derrière la porte, en haut à gauche.'] },
  { id:'cafe-fermer', z:'boissons', g:'Machine à café', t:'Fermer la porte', d:'Le logo rouge FRANKE s\'affiche.', img:'cafe-logo', m:[['c',57,46,19]], app:'cafe',
    aide:['Poussez la porte jusqu\'au bout.', 'Le logo reste environ 30 secondes : c\'est normal.'] },
  { id:'cafe-ecran', z:'boissons', g:'Machine à café', t:'Toucher l\'écran bleu', d:'La machine se réveille et chauffe seule.', img:'cafe-veille', m:[['c',51,24,13]], ok:['cafe-ecran','Cette liste s\'affiche : la machine chauffe.'], app:'cafe',
    aide:['Attendez que le logo rouge disparaisse.', 'Une liste blanche apparaît : la machine travaille, ne touchez plus.'] },

  /* ---------- J'allume les appareils ---------- */
  { id:'four-allumer', z:'chaud', g:'Four', t:'Allumer le four', d:'Appuyez sur « I », sous le nom.', img:'four-allumer', m:[['c',45,50,8]], app:'four',
    aide:['Le bouton est petit : « O | I », sous « SelfCookingCenter ».', 'L\'écran s\'allume : c\'est bon.'] },
  { id:'plaque', z:'froid', g:'J\'allume les appareils', t:'Allumer la plaque froide', d:'Touchez « ON/OFF » sur le petit écran rouge.', img:'stayhot', m:[['c',67,58,5]], ok:['ecran-rouge','Sous le plan du buffet, à gauche du four noir.','Où est-ce ?',[['c',58.5,52,5,7]]], app:'plaque',
    aide:['Allumez-la tôt : elle met du temps à devenir froide.', 'Le chiffre doit descendre à 7 ou moins avant d\'y poser un produit.', 'L\'écran reste noir ? Prévenez le responsable.'] },
  { id:'gaufrier', z:'chaud', g:'J\'allume les appareils', t:'Allumer le gaufrier', d:'Bouton noir, côté gauche.', img:'gaufrier-cmd', m:[['c',27,71,7]], app:'gaufrier',
    aide:['« I » = allumé.', 'Laissez-le toujours ouvert.', 'Ne touchez que la poignée : les plaques brûlent.'] },
  { id:'grille-pain', z:'chaud', g:'J\'allume les appareils', t:'Allumer le grille-pain', d:'Tournez le bouton du haut vers la droite.', img:'grille-pain', m:[['c',33,37,12]], app:'grille-pain',
    aide:['Les barres deviennent rouges : c\'est allumé.', 'Bouton du bas : il fait avancer le tapis.', 'Ne touchez que les deux boutons : le reste brûle.'] },
  { id:'placards', z:'salle', g:'Buffet', t:'Ouvrir les placards du buffet', d:'Le matériel est rangé dessous.', img:'placards', m:[['f',62,90,48,66]],
    aide:['Utilisez les clés du petit-déjeuner.', 'La serrure est en haut de chaque porte.'] },

  /* ---------- Pains et viennoiseries, puis four ---------- */
  { id:'papier', z:'chaud', g:'Pains et viennoiseries', t:'Poser le papier sur les grilles', d:'Une feuille par grille.', img:'grilles', m:[['c',31,19,18,14],['f',38,25,27,43]], v:'grilles-papier',
    aide:['Le rouleau de papier brun est sur le plan de travail.', 'Le papier est obligatoire : sinon tout colle.'] },
  { id:'vienn-grille', z:'chaud', g:'Pains et viennoiseries', t:'Poser les viennoiseries', d:'10 par grille, pas plus.', img:'vienn-dix', m:[['c',53,46,39,36]],
    aide:['Laissez de la place : elles gonflent au four.', 'Sur la photo, elles sont déjà cuites. Avant le four, elles sont pâles.', 'Elles doivent dégeler au moins 15 minutes avant le four.'] },
  { id:'pains-sachet', z:'chaud', g:'Pains et viennoiseries', t:'Sortir les pains du sachet', d:'Avec des gants propres.', img:'pains-sortis', m:[['c',42,52,20]],
    aide:['Les sachets bleus viennent du congélateur.', 'Fermez tout de suite le sachet qui reste.'] },
  { id:'pains-grille', z:'chaud', g:'Pains et viennoiseries', t:'Étaler les pains', d:'Ils ne doivent pas se toucher.', img:'pains', r:1, m:[['c',43,57,25,34]],
    aide:['Pains et viennoiseries : jamais sur la même grille.'] },
  { id:'four-charger', z:'chaud', g:'Four', t:'Glisser les grilles dans le four', d:'Mettez les gants de cuisine.', img:'four-charger', m:[['c',60,43,13]], v:'four-charger', app:'four',
    aide:['Les étages ont un numéro, de 1 (en haut) à 6 (en bas).', 'Fermez bien la porte.'] },
  { id:'four-produit', z:'chaud', g:'Four', t:'Toucher le nom du produit', d:'Exemple : « Viennoiseries ».', img:'four-ecran', m:[['c',41,26.5,35,7]], v:'four-touches', app:'four',
    aide:['Croissants et pains au chocolat : « Viennoiseries ».', 'Petits pains mélangés : « Mix 5 ». La flèche ▼ montre la suite.', 'Vous ne trouvez pas le produit ? Appelez avant de lancer.'] },
  { id:'four-etage', z:'chaud', g:'Four', t:'Toucher l\'étage de la grille', d:'Le temps démarre seul. À la sonnerie, revenez.', img:'four-ecran', m:[['c',18,51,12,20]], v:'four-touches', app:'four',
    aide:['1 = l\'étage du haut.', 'Recommencez pour chaque grille.', 'Le four sonne ? Touchez la maison, puis « Buffet chaud ».'] },
  { id:'bacon-four', z:'chaud', g:'Four', t:'Mettre le bacon au four', d:'Sur un papier, sous les pains.', img:'bacon-four', m:[['c',42,44,29,9]], app:'four',
    aide:['Mettez des gants propres.', 'Quel programme ? Demandez à un collègue la première fois.', 'Lavez-vous les mains juste après.'] },

  /* ---------- Sortir le froid : la plaque doit être froide ---------- */
  { id:'plaque-prete', z:'froid', g:'Avant les produits froids', t:'Regarder le petit écran rouge', d:'7 ou moins : la plaque est prête.', img:'plaque-prete', r:1, m:[['c',40,62.7,9,14]], ko:['stayhot','20 : encore trop chaud. Attendez.','✗ Trop chaud'], app:'plaque',
    aide:['C\'est l\'écran où vous avez allumé la plaque.', 'Plus de 7 ? Laissez tout au frigo et faites d\'abord les boissons.', 'Encore trop chaud 15 minutes avant l\'ouverture ? Prévenez le responsable.'] },
  { id:'frigo', z:'froid', g:'Cuisine', t:'Sortir les produits du frigo', d:'Posez tout sur la table en inox.', img:'frigo-ouvert', m:[['c',26,40,24,34]], ok:['frigo','Tout est sorti sur la table.'], app:'frigo',
    aide:['Fromages, viandes, yaourts, fruits, jus.', 'Regardez la date : un produit périmé va à la poubelle.', 'Un produit manque ? Touchez « Signaler un problème ».'] },
  { id:'lait-bac', z:'boissons', g:'Lait de la machine', t:'Remplir le bac à lait', d:'Du lait froid, bac propre.', img:'lait-bac', m:[['c',32,26,12]], v:'lait-bac', app:'cafe',
    aide:['Prenez les briques de lait dans le frigo.', 'Videz et rincez le bac avant : on ne verse pas du lait neuf sur l\'ancien.'] },
  { id:'chariot', z:'froid', g:'Cuisine', t:'Charger le chariot', d:'Tout reste filmé.', img:'chariot', m:[['c',27,28,17]],
    aide:['Le chariot doit être propre.', 'Prenez aussi le bac à lait et les blocs froids bleus.', 'Rien ne doit dépasser des bords.'] },
  { id:'bols', z:'froid', g:'Sur la plaque froide', t:'Poser les 4 grands bols', d:'Fromage blanc, yaourt, compote, fruits.', img:'bols-film', m:[['f',12,97,12,72],['f',38,97,38,72],['f',63,97,63,72],['f',89,97,89,72]], ok:['r-bols','Les bols sont devant, côté clients.'],
    aide:['L\'écran rouge doit montrer 7 ou moins.', 'Laissez le film jusqu\'à l\'ouverture.'] },
  { id:'plateaux', z:'froid', g:'Sur la plaque froide', t:'Poser fromages et viandes', d:'Sur la plaque froide, avec leur film.', img:'froid-plateaux', m:[['c',28,53,23,25]], ok:['r-froid','Fromage à gauche, viandes ensuite, une pince par plateau.'], app:'plaque',
    aide:['Un plateau par produit : on ne mélange pas.', 'Jamais sur le plan de travail : uniquement sur la plaque froide.'] },
  { id:'petits-bols', z:'froid', g:'Sur la plaque froide', t:'Poser les petits bols', d:'Raisin, houmous, fromage, olives.', img:'petits-bols', r:1, m:[['c',23.3,33,12.5,17],['c',49.1,37.5,12,17],['c',69.4,24.5,12,13],['c',75.4,47,14,16]],
    aide:['À droite des fromages et des viandes.', 'Une cuillère ou une pince par bol.', 'Le houmous contient du sésame : c\'est un allergène.'] },
  { id:'carafes', z:'boissons', g:'Buffet', t:'Poser les carafes de jus', d:'Sur la plaque froide, au fond.', img:'froid-plateaux', m:[['c',73.5,28,5.5,21],['c',83.5,26,5.5,20]],
    aide:['Les carafes viennent du frigo.', 'Jus neuf chaque matin : le reste d\'hier est jeté.'] },

  /* ---------- Boissons ---------- */
  { id:'lait-frigo', z:'boissons', g:'Lait de la machine', t:'Mettre le tuyau dans le lait', d:'Petit frigo, sous la machine à café.', img:'lait-machine', m:[['f',62,20,38,40]], app:'cafe',
    aide:['Poussez le bac jusqu\'au fond.', 'Le tuyau blanc doit toucher le fond du bac.', 'Fermez la porte du petit frigo.'] },
  { id:'cafe-bacs', z:'boissons', g:'Machine à café', t:'Remplir les bacs café et chocolat', d:'Grains à gauche, poudre à droite.', img:'cafe-bacs', m:[['c',37,24,13],['c',68,20,15]], app:'cafe',
    aide:['Soulevez le couvercle, versez, refermez.', 'Ne mettez jamais la main ni un objet dans le bac à grains.'] },
  { id:'glace', z:'boissons', g:'Coin boissons', t:'Mettre le bloc froid dans la boîte', d:'La boîte en bois, entre café et jus.', img:'the-sucre', m:[['c',37.5,44,14,17]], ok:['boissons-vue','Refermez avec la plaque grise.','✓ Boîte fermée',[['c',54,86,12,15]]],
    aide:['Les blocs bleus viennent du congélateur.', 'Refermez avec la plaque grise : elle devient froide.'] },
  { id:'laits', z:'boissons', g:'Coin boissons', t:'Poser les carafes de lait', d:'Sur la boîte en bois bien froide.', img:'boissons-vue', m:[['f',54,46,54,72]], ok:['carafes-lait','« Lait entier » et « Lait soja » : étiquettes bien lisibles.','Quelles carafes ?',[['c',25,40,9.5,20],['c',54.3,48,9.5,20]]],
    aide:['Elles arrivent de la cuisine, sur le chariot.', 'Le soja et le lait sont des allergènes : ne mélangez pas les étiquettes.'] },
  { id:'the', z:'boissons', g:'Coin boissons', t:'Remplir la boîte à thé', d:'À droite de la machine à café.', img:'comptoir-boissons', m:[['c',23,31,13,17]],
    aide:['Les sachets de thé sont dans le placard juste en dessous.'] },
  { id:'serviettes', z:'boissons', g:'Coin boissons', t:'Remplir les serviettes', d:'Dans le support noir, à côté du thé.', img:'comptoir-boissons', m:[['c',37,53,18.5,28]],
    aide:['La boule en métal se pose sur les serviettes.', 'Plus de recharge ? Touchez « Signaler un problème ».'] },
  { id:'sucre', z:'boissons', g:'Coin boissons', t:'Remplir le sucre et les bâtonnets', d:'Trois bols : sucre, café déca, bâtonnets.', img:'sucre-bols', m:[['c',19,33,9,18],['c',38,68,18,29],['c',59,34,15,20]], ok:['comptoir-boissons','À droite des serviettes.','Où est-ce ?',[['c',75.7,57,12,18]]],
    aide:['Les recharges sont dans le placard juste en dessous.'] },
  { id:'jus', z:'boissons', g:'Machine à jus', t:'Vérifier les 4 lumières', d:'4 ronds allumés = machine prête.', img:'jus', m:[['c',42.5,41,5],['c',53.5,42.5,5],['c',65.5,44.5,5],['c',78,46,5]], app:'jus',
    aide:['Une lumière est éteinte ? Ouvrez « Comment ça marche ».'] },
  { id:'verres', z:'boissons', g:'Vaisselle', t:'Remplir l\'étagère de verres', d:'Entre la machine à café et la machine à jus.', img:'boissons-vue', m:[['f',52,46,52,17]], app:'lave-vaisselle',
    aide:['Verres propres et secs, à l\'envers.', 'Un verre cassé ou ébréché va à la poubelle.'] },
  { id:'tasses', z:'boissons', g:'Vaisselle', t:'Remplir les étagères de tasses', d:'Au bout du buffet, tasses à l\'envers.', img:'tasses', r:1, m:[['c',30,44,22]],
    aide:['Une tasse tachée retourne au lave-vaisselle.', 'Les tasses propres sont à la plonge.'], app:'lave-vaisselle' },

  /* ---------- Sortir du four ---------- */
  { id:'four-temps', z:'chaud', g:'Four', t:'Lire le temps qui reste', d:'À gauche de chaque étage.', img:'four-ecran', m:[['c',17,36,12],['c',17,49,12]], app:'four',
    aide:['« 00:01:57 » veut dire : encore 1 minute 57.', 'Le four sonne quand c\'est cuit.'] },
  { id:'four-sortir', z:'chaud', g:'Four', t:'Ouvrir la porte doucement', d:'Attention à la vapeur brûlante.', img:'four-porte', m:[['c',20,74,11]], app:'four',
    aide:['Reculez le visage avant d\'ouvrir.', 'Gants obligatoires pour sortir les grilles.', 'Laissez refroidir 10 minutes.'] },
  { id:'vienn-plateau', z:'chaud', g:'Pains et viennoiseries', t:'Ranger dans le plateau en bois', d:'Avec des gants propres.', img:'vienn-plateau', m:[['f',30,72,46,52]], v:'vienn-plateau',
    aide:['Attendez 10 minutes après le four.', 'Une viennoiserie brûlée ou cassée ne va pas au buffet.'] },
  { id:'vienn-etagere', z:'chaud', g:'Pains et viennoiseries', t:'Glisser le plateau dans l\'étagère', d:'Deux plateaux par étagère.', img:'vienn-etagere', m:[['f',62,62,80,50]],
    aide:['Poussez le plateau jusqu\'au fond pour qu\'il ne tombe pas.'] },
  { id:'bacon', z:'chaud', g:'Buffet', t:'Mettre le bacon dans la cocotte blanche', d:'Couvercle fermé, pince dessus.', img:'cocottes', m:[['c',38,39,10.5,18]], ok:['r-bacon','Bien cuit, il ressemble à ça.','✓ Bien cuit'], app:'plaque-ronde',
    aide:['Il sort du four avec les pains.', 'La cocotte se pose au milieu de la petite plaque ronde.', 'Refermez toujours le couvercle : le bacon reste chaud.'] },
  { id:'plaque-ronde', z:'chaud', g:'Buffet', t:'Allumer la petite plaque ronde', d:'Touchez ⏻, puis + : un chiffre s\'affiche.', img:'buffalo', m:[['c',40.1,53.6,4.9],['c',48.6,48.3,3.8]], ok:['cocottes','Sous la cocotte blanche, au bout du câble.','Où est-ce ?',[['c',38.9,54,10,10]]], app:'plaque-ronde',
    aide:['Elle est rangée dans le panier en osier de la cuisine.', 'Deux petits traits rouges : elle est branchée, mais pas encore allumée.', 'Elle bipe ? Mettez la cocotte bien au milieu.'] },

  /* ---------- Coin omelette, sans gluten et gâteaux ---------- */
  { id:'omelette', z:'chaud', g:'Coin omelette', t:'Poser œufs, huile et sel', d:'À droite de la plaque double.', img:'omelette', r:1, m:[['c',47.6,28,9,13],['c',42.7,45.5,6.8,11.5],['c',48.8,61,6,18]],
    aide:['Les clients font leur omelette eux-mêmes.', 'Œufs crus : lavez-vous les mains après.', 'Rien de prêt à manger à côté des œufs crus.'] },
  { id:'poele-clients', z:'chaud', g:'Coin omelette', t:'Poser la poêle des clients', d:'Vide, à gauche, avec sa spatule.', img:'cocottes', m:[['c',51,59,13,15]], app:'plaque-double',
    aide:['N\'allumez pas ce côté : une poêle vide ne doit jamais chauffer.', 'Les clients l\'allument eux-mêmes pour leur omelette.'] },
  { id:'sans-gluten', z:'froid', g:'Table ronde', t:'Poser les paniers sans gluten', d:'Devant les affiches « Gluten free ».', img:'sans-gluten', r:1, m:[['c',20,60,14],['c',64,56,13]],
    aide:['Prenez une pince propre, seulement pour ces paniers.', 'Jamais de pain normal à côté : c\'est dangereux pour certains clients.'] },
  { id:'gateaux', z:'froid', g:'Table ronde', t:'Poser les gâteaux sur l\'ardoise', d:'En lignes, sans les empiler.', img:'gateaux', m:[['c',42,46,27,31]], ok:['gateaux-table','L\'ardoise est sur la table ronde.'],
    aide:['Coupez le gâteau dans la cuisine, pas au buffet.'] },

  /* ---------- Buffet froid ---------- */
  { id:'etiquettes', z:'froid', g:'Sur la plaque froide', t:'Mettre une étiquette par produit', d:'« Poulet », « Pork », « Fromage »…', img:'etiquettes', m:[['c',29,33,8],['c',47,33,8],['c',65,31,8]],
    aide:['Certains clients ne mangent pas de porc : l\'étiquette doit être juste.', 'Vous n\'êtes pas sûr du produit ? Regardez l\'emballage.'] },
  { id:'confitures', z:'froid', g:'Buffet', t:'Poser les confitures', d:'Abricot et cerise, une cuillère par bocal.', img:'r-confitures', r:1, m:[['c',14,48,11],['c',28,48,10]],
    aide:['Les bocaux sont à gauche des bols blancs.', 'Bocal vide ou sale : prenez-en un propre.'] },
  { id:'miel', z:'froid', g:'Buffet', t:'Remplir le distributeur de miel', d:'Étiquette « Miel liquide » devant.', img:'r-miel', r:1, m:[['c',36,42,17]],
    aide:['Le miel est dans les placards du buffet.'] },
  { id:'cereales', z:'froid', g:'Buffet', t:'Remplir les bocaux de céréales', d:'Une cuillère par bocal.', img:'cereales', m:[['c',47,38,36,25]], ok:['r-cereales','Bocaux fermés, cuillère et étiquette à côté.'],
    aide:['On ne verse pas du neuf sur un fond de bocal ancien.', 'Fermez les couvercles.'] },
  { id:'tartiner', z:'froid', g:'Buffet', t:'Poser les pâtes à tartiner', d:'Un pot cacahuète, un pot chocolat.', img:'cereales', m:[['c',38.5,68,9.5,25],['c',59,71.6,7.5,20]],
    aide:['Une cuillère par pot, jamais la même pour les deux.', 'La cacahuète est un allergène grave : l\'étiquette doit rester visible.', 'Bord du pot sale ? Essuyez avec du papier propre.'] },
  { id:'fruits', z:'froid', g:'Buffet', t:'Remplir le panier de fruits', d:'Fruits lavés et entiers.', img:'r-fruits', r:1, m:[['c',30,54,19]],
    aide:['Un fruit abîmé ne va pas au buffet.', 'Mettez les raisins sur le dessus.'] },
  { id:'bols-vides', z:'froid', g:'Buffet', t:'Empiler les bols propres', d:'Deux piles, à côté des bocaux.', img:'r-bolsvides', r:1, m:[['c',24,56,12],['c',45,57,12]],
    aide:['Pas de pile trop haute : elle peut tomber.', 'Un bol ébréché va à la poubelle.'] },

  /* ---------- Œufs brouillés : au dernier moment, ils ne doivent pas attendre ---------- */
  { id:'oeufs-brique', z:'chaud', g:'Œufs brouillés', t:'Ouvrir la brique d\'œufs', d:'La brique verte, au frigo.', img:'oeufs-brique', m:[['c',50,20,9]],
    aide:['Secouez la brique avant de l\'ouvrir.', 'Regardez la date sur le dessus.'] },
  { id:'oeufs-huile', z:'chaud', g:'Œufs brouillés', t:'Verser un peu d\'huile', d:'Juste le fond de la poêle.', img:'oeufs-poele', m:[['f',28,30,48,52]], v:'oeufs-poele', app:'plaque-cuisine',
    aide:['La plaque est à gauche du four.', 'Posez la poêle sur le feu de devant.'] },
  { id:'oeufs-feu', z:'chaud', g:'Œufs brouillés', t:'Tourner le bouton de droite sur 4', d:'Un chiffre rouge s\'allume.', img:'plaque-cuisine', m:[['c',81,73,9],['c',71,54,5]], app:'plaque-cuisine',
    aide:['Le bouton de droite commande le feu de devant.', 'Le chiffre ne s\'allume pas ? Recentrez la poêle.'] },
  { id:'oeufs-verser', z:'chaud', g:'Œufs brouillés', t:'Verser les œufs dans la poêle', d:'Doucement, sans remplir jusqu\'au bord.', img:'oeufs-verser', m:[['f',46,14,64,34]], v:'oeufs-verser',
    aide:['Mieux vaut deux petites poêles qu\'une trop pleine.'] },
  { id:'oeufs-remuer', z:'chaud', g:'Œufs brouillés', t:'Remuer sans arrêter', d:'Jusqu\'à ce que ce soit pris et moelleux.', img:'plaque-cuisine', m:[['f',62,46,40,34]], ok:['r-cocotte','Moelleux, sans partie liquide : c\'est cuit.','✓ Bien cuits'], v:'oeufs-remuer', app:'plaque-cuisine',
    aide:['Les œufs collent ? Baissez à 3.', 'Plus aucune partie liquide : c\'est cuit.'] },
  { id:'oeufs-fin', z:'chaud', g:'Œufs brouillés', t:'Éteindre la plaque', d:'Bouton de droite sur zéro.', img:'plaque-cuisine', m:[['c',81,73,9]], app:'plaque-cuisine',
    aide:['Le verre reste brûlant : ne posez rien dessus.'] },
  { id:'cocotte', z:'chaud', g:'Buffet', t:'Mettre les œufs dans la cocotte noire', d:'Fermez le couvercle : ils restent chauds.', img:'cocottes', m:[['c',75,48,15.5,23]], app:'plaque-double',
    aide:['Posez-la à droite, au milieu du cercle de la plaque double.', 'Les œufs doivent rester à 60 °C ou plus.'] },
  { id:'plaque-double', z:'chaud', g:'Buffet', t:'Allumer la plaque double', d:'Côté des œufs seulement : touchez ⏻.', img:'hendi', m:[['c',56.1,58.2,3.4]], app:'plaque-double',
    aide:['Les touches sont à plat sur le verre : posez le doigt une seconde.', 'La cocotte doit être au milieu du cercle, sinon rien ne chauffe.', 'L\'autre côté reste éteint : il est pour les clients.'] },

  /* ---------- Télévision ---------- */
  { id:'tele', z:'salle', g:'Télévision', t:'Allumer la télévision', d:'Bouton rouge de la télécommande.', img:'telecommande', m:[['c',63,21,5]], app:'tele',
    aide:['La télécommande est sur le chariot des ustensiles.', 'Visez l\'écran, appuyez une seule fois.'] },
  { id:'chaine', z:'salle', g:'Télévision', t:'Mettre La Une ou France 24', d:'Touche grise de droite : chaîne suivante.', img:'tele-touches', m:[['c',56,52.2,6,8]], ok:['tele','Vous voyez cet écran ? C\'est normal : appuyez encore.','Écran de départ'], app:'tele',
    aide:['L\'écran « Samsung Hotel » est normal : choisissez une chaîne.', 'Son très bas : touche grise de gauche, vers le bas.', 'Un menu reste affiché ? Appuyez sur EXIT.'] },

  /* ---------- Pains et coin sucré ---------- */
  { id:'pains-buffet', z:'chaud', g:'Buffet', t:'Remplir les étagères de pains', d:'Une pince par plateau.', img:'pains-etageres', m:[['f',86,8,72,22],['f',90,62,76,56]], ok:['r-pains','Viennoiseries à gauche, pains à droite.'],
    aide:['À gauche : croissants, pains au chocolat, petits gâteaux.', 'À droite : pain de mie, petits pains.', 'Le grand pain reste sur la planche, sous un linge.'] },
  { id:'pate', z:'chaud', g:'Coin sucré', t:'Poser la bouteille de pâte', d:'À droite du gaufrier.', img:'pate', m:[['c',19,42,12]], app:'gaufrier',
    aide:['La bouteille vient du frigo : regardez la date.', 'Secouez-la doucement.'] },
  { id:'crepes', z:'chaud', g:'Coin sucré', t:'Poser les crêpes', d:'Pliées, sur le plat noir.', img:'crepes', r:1, m:[['c',31,57,23,29]],
    aide:['Posez la pince à côté.', 'Regardez la date sur l\'emballage.'] },
  { id:'sauces', z:'chaud', g:'Coin sucré', t:'Poser les sauces', d:'Chocolat et sirop, à côté des crêpes.', img:'sauces', r:1, m:[['c',46,33,18,26],['c',54,70,19.5,22]],
    aide:['Essuyez les bouchons : ils collent.', 'Regardez la date sur chaque bouteille.'] },

  /* ---------- Salle ---------- */
  { id:'couverts', z:'salle', g:'Salle', t:'Remplir les bacs à couverts', d:'Couteaux, fourchettes, cuillères.', img:'couverts', r:1, m:[['c',56,25,40,18]],
    aide:['Les dessins sur le bois montrent la place de chaque couvert.', 'Manche vers le haut.'] },
  { id:'assiettes', z:'salle', g:'Salle', t:'Empiler les assiettes', d:'Derrière les couverts.', img:'assiettes', r:1, m:[['c',35,32,17.5,8],['c',73,34,20.5,9]], app:'lave-vaisselle',
    aide:['Propres et sèches seulement.', 'Une assiette ébréchée va à la poubelle.'] },
  { id:'plateaux-clients', z:'salle', g:'Salle', t:'Empiler les plateaux', d:'Sous la table ronde, au bout du buffet.', img:'plateaux-clients', r:1, m:[['c',21.5,82,13,10]],
    aide:['Essuyez chaque plateau avant de l\'empiler.'] },
  { id:'affiches', z:'salle', g:'Salle', t:'Poser les affiches', d:'« Food Allergies » bien visible.', img:'r-affiches', r:1, m:[['c',71,52,20]],
    aide:['L\'affiche allergènes est obligatoire.', 'Les affiches sont dans les placards du buffet.'] },
  { id:'tables', z:'salle', g:'Salle', t:'Aligner tables et chaises', d:'Tables propres et sèches.', img:'tables', m:[['c',55,29.5,29,9.5],['c',17,30,14,20]],
    aide:['Une chaise de chaque côté de la table.', 'Passez une lingette si la table colle.'] },

  /* ---------- Juste avant l'ouverture ---------- */
  { id:'garnitures', z:'chaud', g:'Coin omelette', t:'Remplir les petits bacs', d:'Tomates, lardons… puis fermez le couvercle.', img:'garnitures', r:1, m:[['c',29,61,15.5,35],['c',56.5,48,12,37],['c',88,35,11,33]], ok:['omelette','Le couvercle est fermé, affiche « Ouvrez le couvercle » visible.'],
    aide:['Un bac par produit, une cuillère par bac.', 'Les bacs viennent du frigo, déjà remplis.'] },
  { id:'films', z:'froid', g:'Avant 7h00', t:'Enlever tous les films', d:'Juste avant l\'ouverture.', img:'bols-film', m:[['c',12,57,11],['c',38,49,11],['c',63.5,49,11],['c',88,48,11]], ok:['r-bols','Sans film, avec une louche par bol.'], ko:['bols-film','Film encore sur les bols.'],
    aide:['Jetez les films, ne les gardez pas.'] },
  { id:'pinces', z:'froid', g:'Avant 7h00', t:'Poser une pince par produit', d:'Pinces, louches et cuillères propres.', img:'r-froid', r:1, m:[['c',42,76,10],['c',62,76,10],['c',78,72,10]],
    aide:['Les ustensiles sont dans le chariot bleu.', 'Une pince tombée va au lave-vaisselle.'], ok:['ustensiles','Dans le bac bleu, sur le chariot.','Où les trouver ?'] },
  { id:'liste', z:'salle', g:'Avant 7h00', t:'Poser la liste des chambres', d:'À l\'entrée, avec un stylo.', img:'liste-pdj', m:[['c',42,34.5,31,11]],
    aide:['La réception imprime la liste chaque matin.'] },
  { id:'temperatures', z:'salle', g:'Avant 7h00', t:'Mesurer les températures', d:'Froid : 7 °C ou moins. Chaud : 60 °C ou plus.', pic:'🌡️', lien:'../#/phase/buffet', lienT:'Ouvrir l\'app PDJ',
    aide:['Le thermomètre doit être propre.', 'Piquez au milieu du plat, puis notez dans l\'app PDJ.', 'Hors limite ? L\'app vous dit quoi faire.'] },
  { id:'tour', z:'salle', g:'Avant 7h00', t:'Comparer avec cette photo', d:'Même chose ? Vous pouvez ouvrir !', img:'r-buffet', r:1, m:[], ok:['cocottes','Côté chaud : couvercles fermés.','Côté chaud'], v:'buffet-pret', vT:'Voir le buffet',
    aide:['Il manque quelque chose ? Revenez à l\'accueil : ce qui reste à faire est en orange.'] }
];

/* ============================================================
   FICHES « COMMENT ÇA MARCHE »
   Chaque onglet : une phrase = une action.
   vues : photo (et repères) montrée dans l'onglet ; sinon photo de l'appareil.
   Sources, points à vérifier et photos à prendre : dans guide-document/suivi.js (jamais publié).
   ============================================================ */
const APPAREILS = [
  { k:'cafe', t:'Machine à café', modele:'Franke A600', ou:'Mur des boissons', img:'cafe-logo',
    sert:'Elle moud le café et prépare toutes les boissons chaudes.',
    allumer:['Tirez la porte noire vers vous, par la gauche.','Appuyez sur le bouton noir, côté « I ».','Fermez la porte : le logo rouge reste environ 30 secondes.','Touchez l\'écran bleu.','Attendez : la machine se rince et chauffe seule.'],
    regler:['Posez une tasse sous le bec.','Touchez l\'image de la boisson.','Appuyez sur le bouton vert de l\'écran.'],
    interdit:['Ne mettez jamais la main ni un objet dans le bac à grains.','N\'ouvrez pas la porte pendant qu\'une boisson coule.','Ne touchez pas au logo FRANKE en haut de l\'écran, sauf pour le nettoyage.','Mettez seulement du lait dans le bac à lait.'],
    alerte:['Une boisson est grisée : il manque un produit. Touchez le dessin allumé, l\'écran dit lequel.','Dessin « lait » : le bac est vide ou mal placé.','Dessin « grains » : remplissez le bac de gauche.','Dessin « marc » : videz le tiroir à marc.','La vapeur et l\'eau brûlent : éloignez les mains du bec.'],
    panne:['Ouvrez la porte, mettez le bouton noir sur « O ».','Attendez 1 minute, puis remettez sur « I ».','Toujours en panne ? Prévenez le responsable.','Mettez un papier « Hors service » sur la machine.'],
    tel:[['Coffee Service Group (ex-Hillewaert)','050 67 20 00']],
    vues:{ allumer:['cafe-inter',[['c',8,33,8]]], regler:['cafe-veille',[['c',51,81,10],['c',51,24,13]]], alerte:['cafe-ecran',[['c',45,40,17]]], panne:['cafe-inter',[['c',8,33,8]]] }, v:'cafe-allumer' },

  { k:'jus', t:'Machine à jus', modele:'Nektar Natura, 4 boissons', ou:'Mur des boissons, à droite', img:'jus',
    sert:'Elle sert 4 boissons froides. Le dessin montre laquelle.',
    allumer:['Regardez les 4 ronds : allumés, la machine est prête.','Tout est éteint ? Demandez à un collègue : le bouton n\'est pas encore en photo.'],
    regler:['Posez un verre sous le bon dessin.','Touchez le rond lumineux.','Retirez le verre quand le jus s\'arrête.'],
    interdit:['Ne démontez pas le bec pendant le service.','Ne posez rien sur la grille.'],
    alerte:['Un rond est éteint ou clignote : le jus est peut-être vide.','Le jus coule clair comme de l\'eau : il est vide.','Une flaque sous la machine : posez un torchon, prévenez le responsable.'],
    panne:['Posez les carafes de jus du frigo sur la plaque froide.','Mettez un papier « Hors service ».','Prévenez le responsable.'],
    tel:[], vues:{ allumer:['jus',[['c',42.5,41,5],['c',53.5,42.5,5],['c',65.5,44.5,5],['c',78,46,5]]] } },

  { k:'plaque', t:'Plaque froide', modele:'Plaque réfrigérée du buffet, écran STAYHOT', ou:'Buffet, au milieu ; écran dessous', img:'plaque-froide', im:[['c',70,47,23,14]],
    sert:'Elle garde au froid les fromages, les viandes, les yaourts et les jus.',
    allumer:['Cherchez le petit écran rouge, sous le plan du buffet.','Touchez « ON/OFF », à droite de l\'écran.','Attendez : le chiffre doit descendre à 7 ou moins.','Posez ensuite les produits, avec leur film.'],
    regler:['Il n\'y a rien à régler.','Lisez seulement le chiffre rouge : c\'est la température.'],
    interdit:['Ne touchez ni à SET, ni aux flèches ▲ ▼.','Jamais de plat chaud dessus.','Ne grattez jamais le givre avec un couteau.'],
    alerte:['Plus de 7 : ne posez rien dessus, laissez tout au frigo.','L\'écran est noir ou montre des lettres : prévenez le responsable.','De l\'eau coule sous le buffet : prévenez le responsable.'],
    panne:['Remettez les produits au frigo.','Sortez de petites quantités seulement.','Notez ce qui est écrit sur l\'écran.','Prévenez le responsable.'],
    tel:[], vues:{ allumer:['stayhot',[['c',67,58,5]]], regler:['plaque-prete',[['c',40,62.7,9,14]]], interdit:['stayhot',[['c',28.8,58.2,3.6],['c',36.4,58.3,3.6],['c',43.9,58.2,3.6]]], alerte:['ecran-rouge',[['c',58.5,52,5,7]]] } },

  { k:'frigo', t:'Frigos et congélateur', modele:'EuroChef (cuisine), petit frigo à lait', ou:'Cuisine, office, sous la machine à café', img:'frigo-ouvert',
    sert:'Ils gardent les produits au froid, donc sans danger pour les clients.',
    allumer:['Ils restent toujours allumés : ne touchez à rien.','Lisez le chiffre rouge, en haut de la porte.','Notez-le dans l\'app PDJ chaque matin.'],
    regler:['Il n\'y a rien à régler.','Frigo : 7 °C ou moins.','Congélateur : −18 °C ou plus froid.'],
    interdit:['Ne touchez pas au petit interrupteur à côté du chiffre.','Ne changez pas la température, ne débranchez jamais.','Ne laissez pas la porte ouverte pendant que vous préparez.','Jamais de couteau pour enlever le givre.'],
    alerte:['Plus de 7 °C : fermez bien la porte, puis prévenez le responsable.','La porte ne colle plus : prévenez le responsable.','Un produit dégelé ne se recongèle jamais.'],
    panne:['Mettez les produits dans un autre frigo froid.','Collez un papier « NE PAS UTILISER » sur les produits restés trop chauds.','Prévenez le responsable tout de suite.'],
    tel:[], vues:{ allumer:['frigos-ecran',[['c',27,16.8,4.5,8.5],['c',89.1,30.9,4.5,8.5]]], regler:['frigos-ecran',[['c',27,16.8,4.5,8.5],['c',89.1,30.9,4.5,8.5]]], interdit:['frigos-ecran',[['c',32.8,18,2.4,5.5],['c',93,32,2.4,5.5]]] } },

  { k:'four', t:'Four', modele:'Rational SelfCookingCenter, type SCC 61', ou:'Cuisine', img:'four-panneau',
    sert:'Il cuit les viennoiseries, les pains et le bacon.',
    allumer:['Appuyez sur « I », sous « SelfCookingCenter ».','L\'écran « ADAGIO » s\'affiche.','Laissez la porte fermée pendant qu\'il chauffe.'],
    regler:['Touchez le nom du produit : « Viennoiseries », « Campagne »…','Touchez l\'étage où se trouve la grille.','Le temps de cuisson démarre tout seul.','Chaque étage a son propre temps.'],
    interdit:['Ne changez pas les programmes « ADAGIO ».','N\'ouvrez jamais la porte pendant le nettoyage : le produit brûle la peau.','Ne posez pas de liquide sur les étages plus hauts que vos yeux.','Pas de main nue sur les grilles.'],
    alerte:['Ouvrez toujours doucement : la vapeur brûle.','L\'extérieur du four peut brûler aussi.','Message « Service » avec un numéro : notez le numéro.'],
    panne:['Touchez la flèche retour : parfois la cuisson continue.','Sinon, éteignez sur « O », attendez, rallumez sur « I ».','Prévenez le responsable et donnez le numéro du message.'],
    tel:[['Rational Belgique','03 760 03 70']],
    vues:{ allumer:['four-allumer',[['c',45,50,8]]], regler:['four-ecran',[['c',41,26.5,35,7],['c',18,51,12,20]]], alerte:['four-porte',[['c',20,74,11]]] }, v:'four-touches' },

  { k:'plaque-cuisine', t:'Plaque de la cuisine', modele:'Plaque à induction 2 feux, 2 boutons', ou:'Cuisine, à gauche du four', img:'plaque-cuisine',
    sert:'Elle cuit les œufs brouillés.',
    allumer:['Posez la poêle sur le feu de devant.','Tournez le bouton de droite.','Un chiffre rouge s\'allume.'],
    regler:['Réglez sur 4 pour cuire les œufs.','Les œufs collent ? Revenez à 3.','Fini ? Remettez le bouton sur zéro.'],
    interdit:['Ne laissez jamais une poêle vide allumée.','Pas de poêle en aluminium ou en verre.','Ne posez ni couteau ni cuillère sur le verre.','Pacemaker ? Restez à 60 cm et prévenez le responsable.'],
    alerte:['Le verre reste brûlant après l\'arrêt.','Le chiffre clignote : la poêle est absente ou mal posée.','Fumée : remettez le bouton sur zéro.'],
    panne:['Remettez les deux boutons sur zéro.','Utilisez la plaque double du buffet.','Prévenez le responsable.'],
    tel:[], vues:{ allumer:['plaque-cuisine',[['c',81,73,9],['c',71,54,5]]], regler:['plaque-cuisine',[['c',71,54,5]]] }, v:'oeufs-remuer' },

  { k:'plaque-double', t:'Plaque double du buffet', modele:'Hendi, double induction (réf. probable 239414)', ou:'Buffet chaud', img:'hendi',
    sert:'À droite, elle garde les œufs au chaud. À gauche, les clients font leur omelette.',
    allumer:['Posez la cocotte au milieu du cercle de droite.','Touchez ⏻ de ce côté.','Une touche clignote : choisissez puissance ou température.'],
    regler:['Touchez l\'éclair pour la puissance, ou le thermomètre pour la température.','Touchez + ou − pour changer.','Pour éteindre, touchez ⏻.'],
    interdit:['Ne chauffez jamais une poêle vide.','Pas d\'aluminium, de cuivre ni de verre : fond plat et magnétique seulement.','Ne posez rien en métal sur le verre.','Ne tirez pas sur les câbles.','Pacemaker ? Restez à 60 cm et prévenez le responsable.'],
    alerte:['Elle s\'éteint seule après 2 heures sans toucher un bouton : vérifiez pendant le service.','Le verre reste chaud après l\'arrêt.','Le ventilateur tourne encore un peu : c\'est normal.','Œufs ou bacon sous 60 °C : prévenez le responsable.'],
    panne:['Recentrez la poêle, puis touchez ⏻ à nouveau.','Vérifiez la prise.','Gardez les plats au chaud dans la cuisine et prévenez le responsable.'],
    tel:[], vues:{ allumer:['hendi',[['c',56.1,58.2,3.4]]] } },

  { k:'plaque-ronde', t:'Petite plaque ronde', modele:'Buffalo, induction (réf. probable FD059)', ou:'Buffet chaud', img:'plaque-ronde', im:[['c',47.7,22,28,20]],
    sert:'Elle garde le bacon au chaud. Elle est rangée dans le panier en osier de la cuisine.',
    allumer:['Posez la cocotte au milieu de la plaque.','Branchez la prise : deux petits traits rouges s\'affichent.','Touchez ⏻ sur le boîtier : « ON » s\'affiche.','Touchez + : un chiffre s\'affiche, elle chauffe.'],
    regler:['1 = doux, 10 = très fort.','Touchez + ou − pour changer.','Le bacon noircit ? Baissez.','Pour éteindre, touchez ⏻.'],
    interdit:['Jamais de cocotte vide dessus.','Ni couvert, ni couteau, ni couvercle sur la plaque : ils deviennent brûlants.','Ne laissez pas pendre le câble devant le buffet.','Pacemaker ? Restez à 60 cm et prévenez le responsable.'],
    alerte:['Elle bipe : la cocotte est absente ou mal posée.','Le triangle veut dire « surface brûlante ».','« E1 » : elle a trop chaud, laissez-la refroidir.','« E2 » ou « E3 » : éteignez, prévenez le responsable.'],
    panne:['Vérifiez la prise, puis touchez ⏻.','Posez la cocotte sur la plaque double, côté gauche.','Prévenez le responsable.'],
    tel:[], vues:{ allumer:['buffalo',[['c',40.1,53.6,4.9],['c',48.6,48.3,3.8]]], regler:['buffalo',[['c',48.6,48.3,3.8]]] } },

  { k:'plaques-cachees', t:'Plaques chauffantes cachées', modele:'CookTek Incogneeto (2 commandes)', ou:'Sous le plan du buffet', img:'panneaux', im:[['c',62,57,7],['c',92.5,56,7]],
    sert:'Elles chauffent un plat à travers le plan du buffet.',
    allumer:['Appuyez sur POWER : une lumière verte s\'allume.','Posez le support spécial (Magneeto) à l\'endroit prévu.','Posez le plat dessus : « Pan Detected » s\'allume.'],
    regler:['Appuyez sur ▲ ou ▼ pour la température, de 30 à 85 °C.','Trois appuis sur LOCK bloquent le réglage.'],
    interdit:['Ne posez pas un plat directement sur le plan : il faut le support.','Le support ne va jamais au lave-vaisselle.','Ne bouchez pas les grilles d\'air sous le meuble.','Pacemaker ? Restez à 60 cm et prévenez le responsable.'],
    alerte:['Un code « E-… » s\'affiche : retirez le plat et notez le code.','Lumière rouge près de LOCK : les boutons sont bloqués, c\'est normal.'],
    panne:['Retirez le plat, appuyez sur POWER pour éteindre.','Rallumez après quelques secondes.','Prévenez le responsable et donnez le code.'],
    tel:[], vues:{ allumer:['cooktek',[['c',30,70,10]]], regler:['cooktek',[['c',70,40,9],['c',63,70,9]]] } },

  { k:'grille-pain', t:'Grille-pain', modele:'Roller Grill CT 540 B', ou:'À côté du buffet', img:'grille-pain-vue',
    sert:'Le pain avance tout seul sur un tapis et ressort grillé.',
    allumer:['Branchez-le dans une prise du mur.','Tournez le bouton du haut vers la droite : les deux côtés grillent.','Voyant orange et barres rouges : c\'est allumé.'],
    regler:['Tournez le bouton du bas : c\'est la vitesse du tapis.','Regardez si le tapis avance avant de poser du pain.','Lentement : le pain est plus grillé.','Vite : le pain est moins grillé.'],
    interdit:['Ne touchez que les deux boutons : tout le reste brûle.','Jamais sur une multiprise.','N\'enfoncez jamais de couteau dans l\'appareil.','Jamais d\'eau sur l\'appareil.'],
    alerte:['Fumée ou odeur de brûlé : tournez les deux boutons vers le haut, sur 0.','Un pain est coincé : éteignez, débranchez, attendez qu\'il refroidisse.'],
    panne:['Vérifiez la prise et les deux boutons.','Mettez tout sur 0 et débranchez.','Prévenez le responsable.'],
    tel:[], vues:{ allumer:['grille-pain',[['c',33,37,12]]], regler:['grille-pain',[['c',33,64,12]]], alerte:['grille-pain',[['c',33,37,12],['c',33,64,12]]], panne:['grille-pain',[['c',33,37,12],['c',33,64,12]]] } },

  { k:'gaufrier', t:'Gaufrier', modele:'Golden Malted, prêté par Gourmetwaffles', ou:'Buffet, coin sucré', img:'gaufrier-vue',
    sert:'Les clients y font leurs gaufres eux-mêmes.',
    allumer:['Appuyez sur le bouton noir du côté gauche, sur « I ».','Laissez-le ouvert pendant qu\'il chauffe.','Vaporisez l\'antiadhésif une fois par jour, pendant qu\'il chauffe.'],
    regler:['Versez la pâte jusqu\'à couvrir les cubes noirs.','Fermez et tournez de 180° : le temps démarre.','Au bip, retournez, ouvrez et prenez la gaufre avec la fourchette en plastique.','Laissez-le ouvert pour le client suivant.'],
    interdit:['Ne touchez jamais les plaques : elles brûlent.','Pas de fourchette en métal : elle abîme les plaques.','Utilisez uniquement la farine Golden Malted.','Moins de 16 ans : toujours avec un parent.'],
    alerte:['Triangle jaune avec des vagues : c\'est très chaud.','La gaufre colle : remettez de l\'antiadhésif.','L\'affiche « Attention chaud ! » doit rester derrière l\'appareil.'],
    panne:['Mettez le bouton sur « O », attendez, puis « I ».','Vérifiez la prise.','Retirez la bouteille de pâte et prévenez le responsable.'],
    tel:[], vues:{ allumer:['gaufrier-cmd',[['c',27,71,7]]], panne:['gaufrier-cmd',[['c',27,71,7]]] } },

  { k:'cuiseur-oeufs', t:'Cuiseur à œufs', modele:'6 œufs, réf. Chomette 286092', ou:'Buffet chaud', img:null, pic:'🥚',
    sert:'Il cuit les œufs durs ou mollets dans l\'eau.',
    allumer:['Versez de l\'eau froide entre MIN et MAX.','Tournez le bouton sur 90.','Attendez que l\'eau soit chaude.'],
    regler:['Œuf mollet : 3 minutes.','Œuf dur : 9 minutes.','L\'eau bout trop fort ? Baissez vers 70.'],
    interdit:['Ne l\'allumez jamais sans eau.','Ne le déplacez pas quand il est chaud.'],
    alerte:['L\'eau descend sous MIN : ajoutez de l\'eau.','Du calcaire blanc : prévenez le responsable.'],
    panne:['Débranchez, attendez 5 minutes, rebranchez.','Prévenez le responsable.'],
    tel:[], vues:{} },

  { k:'tele', t:'Télévision', modele:'Samsung, télécommande One For All', ou:'Salle du petit-déjeuner', img:'tele', im:[['c',48,42,29,33]],
    sert:'Elle montre les nouvelles aux clients, avec un son très bas.',
    allumer:['Prenez la télécommande noire, sur le chariot des ustensiles.','Visez l\'écran, appuyez une seule fois sur le bouton rouge.','L\'écran « Samsung Hotel » s\'affiche : c\'est normal.'],
    regler:['Touche grise de droite : chaîne suivante ou précédente.','Arrêtez-vous sur La Une ou France 24.','Touche grise de gauche : le son. Gardez-le très bas.'],
    interdit:['Ne touchez pas à MENU : il ouvre les réglages.','Restez sur La Une ou France 24.'],
    alerte:['Rien ne se passe : approchez-vous et visez bien l\'écran.','Un menu reste affiché : appuyez sur EXIT.'],
    panne:['Vérifiez la prise de la télévision.','Changez les deux piles de la télécommande.','Toujours noir ? Signalez-le et continuez : ce n\'est pas urgent.'],
    tel:[], vues:{ allumer:['tele-touches',[['c',53,7.3,6]]], regler:['tele-touches',[['c',42.4,52.2,6,8],['c',56,52.2,6,8]]], interdit:['tele-touches',[['c',48.9,45.2,6,3.6]]], alerte:['tele-touches',[['c',55.3,44.2,5.5,3.8]]] } },

  { k:'lave-vaisselle', t:'Lave-vaisselle à capot', modele:'Hobart AMXS-10B', ou:'Plonge', img:'hobart-capot',
    sert:'Il lave la vaisselle en quelques minutes.',
    allumer:['Appuyez sur le grand bouton rond.','Attendez quelques minutes : il se remplit et chauffe.','Bouton vert : il est prêt.'],
    regler:['Rincez la vaisselle, posez le panier dedans.','Baissez le capot : le lavage démarre tout seul.','Bouton bleu : il lave.','Bouton vert : c\'est fini, levez le capot.'],
    interdit:['Ne levez pas le capot quand le bouton est bleu.','Ne changez pas le programme « Standard ».','Ne touchez pas aux bidons de produit.'],
    alerte:['Beaucoup de vapeur à l\'ouverture : reculez le visage.','Bouton rouge au démarrage : c\'est normal, il chauffe.','Il reste rouge ou montre un message : notez le texte de l\'écran.','Vaisselle encore sale : prévenez, il manque peut-être du produit.'],
    panne:['Levez et rebaissez bien le capot.','Lavez l\'urgent à la main.','Prévenez le responsable et donnez le message.'],
    tel:[['Hobart Belgique','016 60 60 40']],
    vues:{ allumer:['hobart-vert',[['c',55,46,7]]], regler:['hobart-capot',[['f',60,42,60,78]]], interdit:['hobart-bleu',[['c',53,31,6]]], alerte:['hobart-bleu',[['c',66,31,8]]] }, v:'lave-vaisselle' }
];

if (typeof module !== 'undefined') module.exports = { GUIDE_VERSION, ZONES, ETAPES, APPAREILS };
