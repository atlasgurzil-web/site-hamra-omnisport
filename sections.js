const sections = [
  {
    "id": "aerobic",
    "name": "Aérobic",
    "ar": "أيروبيك",
    "person": "عزيزي لبنى زوجة قاسمي",
    "photo": "https://www.pexels.com/photo/women-exercising-at-fitness-class-4587385/",
    "p": "En musique, les participants enchaînent pas, déplacements et mouvements de bras. Le rythme collectif aide à travailler le souffle et la coordination."
  },
  {
    "id": "aikido",
    "name": "Aïkido",
    "ar": "الأيكيدو",
    "person": "بوزران إلياس",
    "photo": "https://www.pexels.com/photo/martial-artist-demonstrating-aikido-in-studio-38754338/",
    "p": "Les partenaires alternent les rôles sur le tatami. Les déplacements circulaires, les projections et les immobilisations permettent de travailler l’équilibre et le contrôle du mouvement."
  },
  {
    "id": "athle",
    "name": "Athlétisme",
    "ar": "ألعاب القوى",
    "person": "حبيطة فريد",
    "photo": "https://www.pexels.com/photo/a-man-in-red-tank-top-running-on-the-field-12683173/",
    "title": "Courir à Annaba",
    "p": "Chanez Halisse a porté les couleurs de la section athlétisme. À Annaba, elle s’est engagée pour ouvrir la pratique sportive aux femmes et aux jeunes filles.",
    "q": "Son parcours a été présenté en 2018 dans l’annuaire Les Expertes.",
    "ref": "Portrait de Chanez Halisse",
    "url": "https://expertes.fr/expertes/69756-chanez-halisse/"
  },
  {
    "id": "aviron",
    "name": "Aviron et Canoë-Kayak",
    "ar": "التجديف و كانو وي كايك",
    "person": "زيان عبد العزيز",
    "photo": "https://www.pexels.com/photo/people-rowing-in-an-octuple-scull-11874800/",
    "p": "La section réunit deux familles de sports de pagaie et de rame. À l’aviron, les rames prennent appui sur le bateau. En canoë et en kayak, la pagaie reste libre dans les mains du sportif."
  },
  {
    "id": "basket",
    "name": "Basketball",
    "ar": "كرة السلة",
    "person": "حماني محمد الصغير",
    "photo": "https://www.pexels.com/photo/a-man-dunking-a-basketball-5586388/",
    "p": "Les basketteurs du HAMRA ont représenté Annaba en compétition nationale. Sur le parquet, cinq joueurs se partagent la construction du jeu, du premier dribble à la finition près du panier."
  },
  {
    "id": "petanque",
    "name": "Jeu de boules / Pétanque",
    "ar": "الكرة الحديدية",
    "person": "حوامرية لطفي",
    "photo": "https://www.pexels.com/photo/legs-of-people-playing-petanque-10071075/",
    "p": "En tête-à-tête, en doublette ou en triplette, chaque mène pose la même question. Faut-il pointer pour se rapprocher du cochonnet ou tirer pour écarter la boule adverse ?"
  },
  {
    "id": "boxe",
    "name": "Boxe",
    "ar": "الملاكمة",
    "person": "غازي صبري",
    "photo": "https://www.pexels.com/photo/close-up-of-boxer-with-red-boxing-gloves-30519600/",
    "title": "La préparation à Chabou",
    "p": "À l’automne 2022, les boxeurs du HAMRA ont préparé le championnat national dans le jardin voisin du stade Abdelkader-Chabou, pendant la fermeture de leur salle.",
    "q": "Le quotidien Assarih a raconté ces entraînements en plein air le 29 novembre 2022.",
    "ref": "Assarih · article en arabe",
    "url": "https://sarih.dz/%D9%86%D8%A7%D8%AF%D9%8A-%D8%AD%D9%85%D8%B1%D8%A7%D8%A1-%D8%B9%D9%86%D8%A7%D8%A8%D8%A9-%D9%84%D9%84%D9%85%D9%84%D8%A7%D9%83%D9%85%D8%A9-%D9%8A%D8%AD%D8%B6%D8%B1-%D9%84%D9%84%D8%A8%D8%B7%D9%88%D9%84/"
  },
  {
    "id": "velo",
    "name": "Cyclisme",
    "ar": "الدراجات الهوائية",
    "person": "بولقمح جهاد",
    "photo": "https://www.pexels.com/photo/cyclists-in-peloton-15289790/",
    "title": "De la route au VTT",
    "p": "Le cyclisme du HAMRA se pratique aussi en forêt. Deux jeunes coureurs du club ont pris le départ d’une course nationale de VTT dans la forêt de Bousselam, dans la wilaya de Sétif.",
    "q": "La section a fait de la découverte du vélo par les débutants une de ses priorités.",
    "ref": "Cyclisme Annaba HAMRA",
    "url": "https://www.localgymsandfitness.com/DZ/Annaba/183952428136435/Cyclisme-Annaba-HAMRA"
  },
  {
    "id": "echecs",
    "name": "Échecs",
    "ar": "الشطرنج",
    "person": "ربيع سمير ربيع",
    "photo": "https://www.pexels.com/photo/wooden-chess-pieces-on-chess-board-8438875/",
    "title": "Du premier coup au tournoi",
    "p": "Le Tennis Club d’Annaba accueille l’école d’échecs dans la salle Set & Match, face au Consulat de France. Entre octobre 2025 et décembre 2026, 19 tournois en salle et 10 en ligne ont réuni 773 participations.",
    "q": "Le 1ᵉʳ mai 2026, 74 joueurs ont participé au blitz homologué FIDE de l’Institut Sofim.",
    "ref": "Classement sur Chess-Results",
    "url": "https://s1.chess-results.com/tnr1528206.aspx?lan=20"
  },
  {
    "id": "escrime",
    "name": "Escrime",
    "ar": "المبارزة",
    "person": "سناني محمد الشريف",
    "photo": "https://www.pexels.com/photo/fencers-in-training-5941981/",
    "p": "Sur la piste, les tireurs jouent avec la distance et le tempo. Le fleuret, l’épée et le sabre ont chacun leurs règles de touche."
  },
  {
    "id": "foot",
    "name": "Football",
    "ar": "كرة القدم",
    "person": "رحال وليد",
    "photo": "https://www.pexels.com/photo/dynamic-soccer-player-kicking-ball-on-field-29661157/",
    "title": "Le sacre de Constantine",
    "p": "En 1964, sous le nom d’USM Annaba, le club s’impose 1–0 face au NA Hussein Dey en finale du championnat d’Algérie. Huit ans plus tard, le HAMRA soulève la Coupe d’Algérie après une victoire 2–0 face à l’USM Alger en prolongation.",
    "q": "Le stade Abdelkader-Chabou est le terrain historique du club à Annaba.",
    "ref": "Histoire du HAMRA",
    "url": "https://fr.wikipedia.org/wiki/Hamra_Annaba"
  },
  {
    "id": "haltero",
    "name": "Haltérophilie",
    "ar": "رفع الأثقال",
    "person": "عمارة كربة فاتح",
    "photo": "https://www.pexels.com/photo/weightlifting-competition-athlete-performing-snatch-34237215/",
    "p": "L’haltérophilie se dispute en deux mouvements. À l’arraché, la barre monte au-dessus de la tête en un seul geste. À l’épaulé-jeté, elle marque un temps d’arrêt sur les épaules."
  },
  {
    "id": "hand",
    "name": "Handball",
    "ar": "كرة اليد",
    "person": "باشا عبد الغاني",
    "photo": "https://www.pexels.com/photo/a-handball-player-jumping-and-throwing-the-ball-25048006/",
    "title": "Le doublé de 1968",
    "p": "En 1968, les handballeurs d’Annaba remportent le championnat et la Coupe d’Algérie. Parmi les joueurs de cette génération figurent Driss Lamdjadani et Zoheir Negli.",
    "q": "L’équipe retrouve la finale de la Coupe en 1969.",
    "ref": "Palmarès du handball",
    "url": "https://fr.wikipedia.org/wiki/Hamra_Annaba_%28handball%29"
  },
  {
    "id": "judo",
    "name": "Judo",
    "ar": "الجيدو",
    "person": "عوايطية إلياس",
    "photo": "https://www.pexels.com/photo/a-judoka-throwing-an-opponent-to-the-ground-6765024/",
    "p": "Au judo, les partenaires apprennent à chuter, à déséquilibrer et à projeter. Le combat se poursuit au sol, où chacun cherche à immobiliser l’autre."
  },
  {
    "id": "karate",
    "name": "Karaté",
    "ar": "الكارتي",
    "person": "قرماش بوبكر",
    "photo": "https://www.pexels.com/photo/karate-fighters-in-kimono-exercising-17041785/",
    "title": "Le karaté à la salle Vox",
    "p": "La section de karaté du HAMRA est répertoriée à la salle Vox d’Annaba. Au dojo, le kata se pratique à travers un enchaînement de techniques, tandis que le kumite oppose deux partenaires.",
    "q": "La salle est un repère historique. Les horaires actuels sont à confirmer avant de se déplacer.",
    "ref": "Fiche Hamra Annaba Karaté",
    "url": "https://www.localgymsandfitness.com/DZ/Annaba/104505731286827/Hamra-Annaba-karat%C3%A9"
  },
  {
    "id": "lutte",
    "name": "Lutte",
    "ar": "المصارعة",
    "person": "صالحي أسامة",
    "photo": "https://www.pexels.com/photo/dynamic-wrestling-match-in-indoor-arena-38163412/",
    "p": "Sur le tapis, les lutteurs cherchent à déséquilibrer leur adversaire et à le contrôler au sol. La maîtrise des appuis et le choix du moment comptent autant que la force."
  },
  {
    "id": "moteur",
    "name": "Sports mécaniques",
    "ar": "الرياضة الميكانيكية",
    "person": "عزوز صالح",
    "photo": "https://www.pexels.com/photo/action-packed-motocross-race-with-dirt-flying-36641654/",
    "p": "Sur piste ou sur terre, le pilote adapte sa trajectoire au terrain. Les sports mécaniques réunissent le pilotage et le travail de préparation technique des véhicules."
  },
  {
    "id": "nage",
    "name": "Natation",
    "ar": "السباحة",
    "person": "بوعلي محمد",
    "photo": "https://www.pexels.com/photo/swimmer-practicing-freestyle-stroke-in-pool-40493938/",
    "title": "Les premiers repères en piscine",
    "p": "En octobre 2024, la section natation du HAMRA partageait ses conseils pour préparer une séance en piscine.",
    "q": "Dans le sac du nageur, la section recommandait des lunettes, un bonnet et une tenue de bain adaptée.",
    "ref": "Publications de la section",
    "url": "https://www.localgymsandfitness.com/DZ/Annaba/217771228076113/HAMRA-Annaba-Natation"
  },
  {
    "id": "plongee",
    "name": "Activités subaquatiques / Plongée sous-marine",
    "ar": "النشاطات الغوص البحري",
    "person": "حشلفي مهدي",
    "photo": "https://www.pexels.com/photo/scuba-diver-exploring-the-deep-ocean-35252464/",
    "p": "Sous la surface, les plongeurs découvrent les reliefs et la vie marine. La pratique en binôme fait appel à la maîtrise de la flottabilité et à la communication par signes."
  },
  {
    "id": "tennis",
    "name": "Tennis",
    "ar": "كرة المضرب",
    "person": "سدراتي صبري",
    "photo": "https://www.pexels.com/photo/man-serving-on-tennis-court-18016920/",
    "title": "La relève sur les courts",
    "p": "À Alger, les jeunes du HAMRA ont disputé le championnat national en simple et en double. Dans les catégories moins de 10 ans et moins de 12 ans, les joueurs d’Annaba ont affronté des adversaires venus de plusieurs wilayas.",
    "q": "Le quotidien El Massa a consacré un reportage à leur parcours le 21 août 2025.",
    "ref": "El Massa · article en arabe",
    "url": "https://www.el-massa.com/dz/%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6%D8%A9/%D8%AA%D8%A3%D9%84%D9%82-%D9%84%D8%A7%D9%81%D8%AA-%D9%84%D9%86%D8%A7%D8%AF%D9%8A-%D8%AD%D9%85%D8%B1%D8%A7%D8%A1-%D8%B9%D9%86%D8%A7%D8%A8%D8%A9"
  },
  {
    "id": "tir",
    "name": "Tir sportif",
    "ar": "الرمي الرياضي",
    "person": "بودور رفيق",
    "photo": "https://www.pexels.com/photo/precision-air-rifle-shooter-in-action-indoors-35450987/",
    "p": "La précision et la régularité sont au cœur du tir sportif. En compétition, les tireurs sont départagés par leurs scores sur cible."
  },
  {
    "id": "voile",
    "name": "Voile",
    "ar": "الزوارق الشراعية",
    "person": "حديبي شفيق",
    "photo": "https://www.pexels.com/photo/sailboats-competing-in-narragansett-bay-regatta-33007746/",
    "p": "Sur l’eau, les équipages observent le vent et lisent les variations du plan d’eau. En régate, chaque changement de cap peut modifier le classement."
  },
  {
    "id": "volley",
    "name": "Volleyball",
    "ar": "كرة الطائرة",
    "person": "ضرباني يوسف",
    "photo": "https://www.pexels.com/photo/exciting-women-s-indoor-volleyball-match-action-31044958/",
    "title": "Au filet sous les couleurs du HAMRA",
    "p": "Les archives de Volleybox recensent une équipe masculine senior du HAMRA à Annaba. Elles conservent notamment une trace de l’effectif de la saison 2017–2018.",
    "q": "Consultez les archives pour retrouver les joueurs référencés par saison.",
    "ref": "Archives Volleybox",
    "url": "https://volleybox.net/hamra-annaba-t28827"
  }
]
