# HAMRA Annaba · Exploitation du site

[Production](https://hamra.atlasforge.space/) · [Annuaire](https://hamra.atlasforge.space/sections/) · [Dépôt GitHub](https://github.com/atlasgurzil-web/site-hamra-omnisport) · [Projet Vercel](https://vercel.com/atlas-2a3f/site-hamra-omnisport)

## Présenter le site

Ouvrir le domaine public. Sélectionner une section pour partager sa propre adresse. La loupe retrouve une discipline en français ou en arabe et recherche le nom d’un responsable. Les résultats se trouvent dans la [section échecs](https://hamra.atlasforge.space/sections/echecs/).

Pour une projection sans réseau, ouvrir le fichier autonome Hamra-Annaba.html. Les fiches s’affichent dans des fenêtres et les liens externes nécessitent Internet. Le site en ligne ne met pas en cache tout le site pour une utilisation hors connexion.

## Mettre à jour le contenu

Les commandes se lancent depuis la racine du dépôt GitHub, qui correspond à `club/dist/` dans le dossier de travail initial. Python 3 suffit pour régénérer le site. Les images optimisées sont déjà livrées.

| Modification | Fichier source |
| --- | --- |
| Accueil, titres et navigation | `tools/home.html` |
| Disciplines, responsables et références | `sections.js` |
| Résultats de la section échecs | `echecs.js` |
| Modèles des fiches, métadonnées, robots et sitemap | `tools/build.py` |
| Recherche, adhésions et modales hors ligne | `app.js` |
| Filtres de la page échecs | `filtre.js` |
| Styles et affichage mobile | `style.css` |
| Redirections, cache et en-têtes de protection | `vercel.json` |

Conserver l’identifiant de chaque discipline. Si un nom change, conserver son adresse dans la fonction slug ou prévoir une redirection permanente. Si une discipline est retirée, retirer également son ancien répertoire généré. Les contrôles attendent actuellement 23 sections et 25 adresses canoniques. Actualiser ces nombres et les textes liés si le périmètre évolue.

Après modification, régénérer les pages et consulter le résultat localement.

```sh
python3 tools/build.py
python3 tools/check.py
python3 -m http.server 8014 --bind 127.0.0.1
```

Pour régénérer les deux fichiers de livraison dans un répertoire voisin, utiliser `python3 tools/export.py ../livraison`. L’export relance la génération et les contrôles. Le ZIP contient les sources du site et ses outils. Conserver hors de la racine tout document interne, secret ou export de données personnelles.

Pour changer les images, remplacer les originaux concernés dans `sports/`, `hamra.png` ou `logo.png`. Vérifier le droit d’utilisation et actualiser les crédits. Les photos de sport actuelles sont des illustrations issues de Pexels. Le visuel d’accueil représente des sportifs fictifs. Les dérivés WebP et les icônes sont générés par `node tools/images.cjs` avec Sharp 0.34.5 installé dans l’environnement Node.

## Publier et vérifier

Le dépôt et Vercel sont synchronisés manuellement. Vérifier le projet avant toute promotion. Conserver le dernier déploiement fonctionnel pour le retour arrière.

```sh
vercel project inspect site-hamra-omnisport
vercel deploy --project site-hamra-omnisport --prod --skip-domain --archive=tgz --yes
```

Après contrôle, promouvoir l’adresse de déploiement renvoyée par Vercel avec `vercel promote URL_DU_DEPLOIEMENT --yes`. Vérifier ensuite le domaine avec `python3 tools/check.py --live` et `vercel domains verify hamra.atlasforge.space`. En cas de régression, promouvoir le déploiement précédent depuis le même projet. Les outils et la grande image source sont exclus du déploiement par `.vercelignore`.

Cloudflare gère le CNAME `hamra` en mode DNS seul. Le certificat est géré par Vercel. Consulter le CLI avant toute modification DNS. Un changement de contenu ne demande pas de modifier le DNS.

## Contrôles de livraison

- [Sitemap XML](https://hamra.atlasforge.space/sitemap.xml) et [robots.txt](https://hamra.atlasforge.space/robots.txt) accessibles en HTTPS. Les 25 pages de référencement incluent l’accueil, l’annuaire et les 23 fiches.
- Les pages d’information et d’erreur restent hors du sitemap. Le site propose une politique de confidentialité, des crédits et une page 404. Les informations légales précises de l’association sont à valider avec le bureau.
- Les contrôles automatisés vérifient les titres, les descriptions, les URL canoniques, les images, les liens internes, la lecture du JSON-LD et la concordance des ressources en ligne. Ils ne certifient ni l’accessibilité intégrale, ni la conformité juridique, ni l’indexation.
- Les horaires, tarifs et coordonnées d’inscription sont documentés pour les échecs uniquement. Demander les coordonnées génériques du club et les données des autres sections avant de les publier.

## Suivre le référencement

Depuis un compte du club autorisé dans [Google Search Console](https://search.google.com/search-console/), sélectionner la propriété correspondant au site ou faire valider le préfixe `https://hamra.atlasforge.space/`. Sous Sitemaps, soumettre `https://hamra.atlasforge.space/sitemap.xml`. Contrôler ensuite l’accueil et quelques fiches via Inspection de l’URL. La publication du fichier ne garantit pas le référencement.

Références utiles pour maintenir le site
- [Google – construire un sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google – liens explorables](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- [Google – utilisation de Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start)
- [Vercel – configuration statique](https://vercel.com/docs/project-configuration/vercel-json)
- [MDN – politique de sécurité du contenu](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)

## Accessibilité et assistants IA

Le bouton Accessibilité ouvre les réglages de lecture. Sur mobile il apparaît sous forme de pictogramme en bas à droite. Tabulation puis Entrée ouvre le panneau. Échap le ferme et rend le focus au bouton. Les préférences sont enregistrées dans le navigateur sous `hamra-accessibilite-v1`.

Le générateur écrit [llms.txt](https://hamra.atlasforge.space/llms.txt) et [llms-full.txt](https://hamra.atlasforge.space/llms-full.txt) à partir des données publiques. Les horaires de l’école d’échecs et les repères historiques sont à synchroniser dans `tools/build.py` et `app.js` en cas de changement. Aucun document interne ne doit être inclus dans les fichiers destinés aux robots.

Après déploiement, exécuter `python3 tools/check_ai.py` pour contrôler les règles robots et les réponses HTML et texte. Ces tests emploient des identifiants simulés. Ils ne confirment ni une visite réelle des robots, ni une citation dans leurs réponses. Le fichier llms.txt est une [convention proposée](https://llmstxt.org/).

Les partenaires figurent dans `tools/home.html` et les résumés IA de `tools/build.py`. Les deux logos vectoriels sont dans `assets/atlasforge.svg` et `assets/nearcraft.svg`.
