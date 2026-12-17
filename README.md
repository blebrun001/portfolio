# Portfolio — construction et déploiement

Le site source est utilisable directement avec un serveur HTTP local. Pour produire la version destinée à la publication, exécuter :

```sh
npm ci
npx playwright install chromium
python3 scripts/build.py
node scripts/test.cjs
node scripts/browser.cjs
```

Publier le contenu de `_site/` : la construction ajoute aux URL des CSS, scripts et images une version calculée d'après leur contenu. Ne pas publier les fichiers source directement si le versionnement du cache est nécessaire. Le workflow GitHub Actions valide et déploie cet artefact sur GitHub Pages pour les changements sur `main` ; configurer la source de GitHub Pages sur « GitHub Actions » dans les paramètres du dépôt.

Les images des aperçus flottants sont dans `thumbnails/` (600 px de large). Pour ajouter une œuvre, lui attribuer un identifiant unique dans `bloom-data.js`, ajouter sa miniature, ses traductions dans `captions.js`, et reprendre cet identifiant dans `data-image-id` sur la page de catégorie. Les tests vérifient les correspondances et les fichiers associés.

La politique CSP est définie par une balise meta sur chaque page active : les scripts sont limités à l'origine du site ; les styles en ligne restent autorisés pour la mise en page dynamique et les styles existants. Google Fonts et Formspree sont les seuls services tiers autorisés pour leurs usages respectifs.
