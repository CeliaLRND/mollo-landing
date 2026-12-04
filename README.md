# mollo — landing

Site statique de l’app iPhone **mollo**, servi par GitHub Pages sur https://mollo.hellocelia.fr.

- `index.html` (FR) et `en/index.html` (EN) : l’accueil, « Choisis ton chemin ».
- Guides pour la recherche, chacun avec son jumeau anglais :
  - `defi-de-janvier.html` ↔ `en/dry-january.html`
  - `reduire-alcool.html` ↔ `en/drink-less.html`
  - `pause-alcool.html` ↔ `en/alcohol-break.html`
  - `application-alcool.html` ↔ `en/alcohol-tracker-app.html`
- Pages exigées par l’App Store : `confidentialite.html` / `en/privacy.html`, `conditions.html` / `en/terms.html`, `support.html` / `en/support.html`.
- `assets/` : styles, script, polices auto-hébergées (Caprasimo, Sora), images. Les captures d’écran viennent du simulateur (`<lang>-<écran>.jpg` + `.webp`).
- `PRODUCT.md` : le produit en bref. `DESIGN.md` : le système visuel (Pathway).

Aucun build, aucun cookie, aucun script tiers. Les liens internes sont sans `.html` (GitHub Pages sert `/reduire-alcool` → `reduire-alcool.html`). Pour prévisualiser avec les mêmes adresses, lance un serveur qui fait pareil, ou ouvre les fichiers `.html` directement.

Après une modification du CSS ou du JS, change le numéro `?v=` dans les liens `style.css` et `main.js` de toutes les pages, pour que les visiteurs reçoivent la nouvelle version.

## Référencement : à faire une fois le site en ligne

1. **Google Search Console** (https://search.google.com/search-console) : ajouter la propriété `mollo.hellocelia.fr` (vérification par enregistrement DNS chez ton registrar), puis **Sitemaps** → envoyer `https://mollo.hellocelia.fr/sitemap.xml`.
2. **Bing Webmaster Tools** (https://www.bing.com/webmasters) : importer la propriété depuis Search Console, le sitemap suit.
3. **Test des résultats enrichis** (https://search.google.com/test/rich-results) : tester l’accueil et un guide pour vérifier la FAQ et le fil d’Ariane.
4. Dans Search Console, **Inspection d’URL** → « Demander l’indexation » pour l’accueil et les 4 guides.

## Quand l’app est sur l’App Store

- Remplacer les boutons « Bientôt sur l’App Store » (`p.store`, sur l’accueil et dans les guides) par un lien `<a class="store" href="…">` vers l’App Store.
- Ajouter dans le `<head>` de l’accueil : `<meta name="apple-itunes-app" content="app-id=XXXXXXXXXX">`.
- Ajouter au JSON-LD de l’accueil un nœud `MobileApplication` (retiré pour l’instant : Google le signale comme invalide sans prix ni note) avec `"installUrl"`, `"offers"` (les vrais prix) et, quand il y en a, `"aggregateRating"` depuis l’App Store.
- Mettre à jour `lastmod` dans `sitemap.xml`.
