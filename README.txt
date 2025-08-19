# Kit de démarrage — Boutique de PDF (WhatsApp + hébergement gratuit)

Ce dossier contient un site statique minimal pour vendre vos e‑books (PDF) sans back‑end. 
Les commandes se font via **WhatsApp** et vous envoyez les fichiers après paiement.

## Fichiers
- `index.html` — la page principale
- `styles.css` — styles modernes (dark, responsive)
- `script.js` — logique des boutons WhatsApp
- `images/` — mettez vos couvertures d’e‑book ici (3 exemples mentionnés dans le HTML)

## Configuration (5 minutes)
1. **Numéro WhatsApp** : ouvrez `script.js` et remplacez `WHATSAPP_NUMBER` par votre numéro au format international, sans « + » (ex : `26134XXXXXXX`).
2. **Produits** : dans `index.html` (section `#catalogue`), dupliquez un bloc `<article class="card">…</article>`. Modifiez :
   - l'image `src="images/..."` et `alt="..."`
   - le titre `<h3>`
   - la description `<p>`
   - le prix (texte et `data-price`)
3. **Contact e‑mail** : remplacez `contact@exemple.com` par votre e‑mail.
4. **Nom du site** : remplacez « Ma Boutique de PDF » par votre marque.
5. **Images** : placez vos couvertures dans `images/` et mettez à jour les chemins.

## Déploiement gratuit
### Option A — GitHub Pages (très simple)
1. Créez un compte sur GitHub et un dépôt **public** (ex: `ma-boutique-pdf`).
2. Uploadez tous les fichiers (drag & drop possible sur GitHub).
3. Dans **Settings → Pages**, choisissez **Branch: main**, **/ (root)**. Cliquez **Save**.
4. Votre site sera disponible quelques minutes plus tard à l’adresse `https://votrecompte.github.io/ma-boutique-pdf`.
5. (Optionnel) Ajoutez un **domaine personnalisé** acheté chez un registrar (Namecheap, Cloudflare…).

### Option B — Netlify
1. Créez un compte sur Netlify.
2. Glissez‑déposez le dossier du site dans la zone **Deploy site by dragging & dropping**.
3. Votre site sera en ligne sur `https://votresite.netlify.app`. Vous pouvez connecter un domaine.

## Flux de commande recommandé
1. Le client clique sur **Commander sur WhatsApp**.
2. Vous confirmez le prix et envoyez vos instructions de paiement (**MVola / Orange Money / Airtel Money**).
3. Une fois payé, transmettez le PDF par **e‑mail** ou lien de téléchargement (Google Drive, Dropbox, SendOwl, Gumroad — ou un simple lien temporaire).
4. Conservez une preuve de paiement et une liste des clients.

## SEO & analytics
- Ajoutez une **méta description** claire (déjà en place) et un **titre** précis par page.
- Créez des pages **CGV** et **Confidentialité** (liens dans le footer).
- Intégrez **Google Analytics 4** si besoin (collez le script GA4 dans `<head>`).

## Personnalisation
- Couleurs : modifiez les variables CSS dans `styles.css` (`:root { --primary: ... }`).
- Sections : ajoutez « À propos », « Témoignages », etc.
- Accessibilité : remplissez toujours les attributs `alt` sur les images.

## Astuce paiement
Pour débuter, centralisez la commande sur WhatsApp. Ensuite, vous pouvez ajouter un paiement en ligne (passerelle locale ou internationale) si nécessaire.

Bon lancement !
