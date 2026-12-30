# Chez Chaimae : carte de visite digitale NFC (Popcard)

Carte NFC de **Chez Chaimae, salé et sucré, Témara**.
Site statique d'une seule page (React · TypeScript · Vite · Tailwind CSS 4 · Framer Motion), sans backend, prêt pour Vercel.

## Développement

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # vérification des types + build dans dist/
npm run preview        # sert dist/ en local
npm run render:assets  # régénère les icônes, l'image de partage et photo du contact (utilise Chrome)
```

Node ≥ 22.6 requis.

## Personnalisation

- `src/config/business.ts` : toutes les données client (schéma dans `types.ts`).
- `public/images/` : les photos (WebP, ratio 1 : 0,866), choisies dans `business.ts` (`hero` et `products.items`). Pour mettre celles de la boutique, remplacer les fichiers puis lancer `npm run render:assets`.
- `src/components/ProductsSection.tsx` : les produits en nid d'abeille (exactement 7) et le bouton WhatsApp.

`npm run build` écrit le contenu de la page dans `index.html` (`src/prerender.tsx`) : un composant ne doit pas utiliser `window` pendant son rendu.

## Données client

Sources : carte imprimée, Instagram [@chez_chaimae_96](https://www.instagram.com/chez_chaimae_96), fiche Google Maps.

- **WhatsApp, à confirmer** : supposé identique au téléphone de la carte (06 68 78 55 32).
- **Adresse, à confirmer** : la carte indique « Hay Inbiaat, Témara 2, Lot Essalam », Google « Rue Dat Al Rikaa, 12000 ». Les deux sont affichées ; l'itinéraire mène au point Google.
- **Produits, à confirmer** : donuts, cookies, gâteaux, tartes et desserts viennent de la bio Instagram, les mini pizzas de la vitrine. « Autres salés » est générique.
- **Horaires** : non affichés (seul le mercredi, 15 h à 23 h, a pu être lu). Un lien ouvre la fiche Google.

## Photos

Photos d'illustration, toutes CC0 (usage commercial permis, sans mention obligatoire). Ce ne sont pas les produits de la boutique : à remplacer dès que la cliente envoie les siennes.

Exception : `boutique.webp` est la vraie boutique, photo envoyée par le client.

| Fichier | Source |
|---|---|
| gateau | https://wordpress.org/photos/photo/514632a8d0/ |
| pile | https://www.rawpixel.com/image/5917313/image-public-domain-food-free |
| cookies | https://www.rawpixel.com/image/5901265/photo-image-public-domain-nature-bird |
| donuts | https://stocksnap.io/photo/donut-sprinkles-GI8MR5LOLC |
| gateaux | https://www.rawpixel.com/image/5906802/photo-image-public-domain-chocolate-free |
| tartes | https://www.rawpixel.com/image/5904397/free-fruit-tart-image-public-domain-cc0-photo |
| desserts | https://www.rawpixel.com/image/5907895/free-parfait-public-domain-dessert-cc0-photo |
| pizzas | https://wordpress.org/photos/photo/7676b0fdcb/ |
| sales | https://wordpress.org/photos/photo/8386b0149c/ |

## Mise en ligne et carte NFC

1. Importer le dépôt sur Vercel (`vercel.json` est prêt), puis renseigner `share.canonicalUrl` si un domaine est ajouté.
2. Avec **NFC Tools**, écrire l'URL finale (`https://…`) sur une puce NTAG213/215/216.
3. Tester sur iPhone et Android avant de verrouiller la puce (irréversible).
