# Chez Chaimae : carte de visite digitale NFC (Popcard)

Carte NFC de **Chez Chaimae, salé et sucré, Témara**.
Site statique d'une seule page (React · TypeScript · Vite · Tailwind CSS 4 · Framer Motion), sans backend, prêt pour Vercel.

## Développement

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # vérification des types + build dans dist/
npm run preview        # sert dist/ en local
npm run render:assets  # régénère favicon, icône, image de partage et photo du contact (utilise Chrome)
```

Node ≥ 22.6 requis.

## Personnalisation

- `src/config/business.ts` : toutes les données client (schéma dans `types.ts`).
- `src/lib/pastries.ts` : les dessins des pâtisseries, partagés par la page, la carte PDF et l'image de partage.
- `src/components/OrderSection.tsx` : le nid d'abeille, dont les choix écrivent le message WhatsApp. Il attend exactement 7 produits.

`npm run build` écrit le contenu de la page dans `index.html` (`src/prerender.tsx`) : un composant ne doit pas utiliser `window` pendant son rendu.

## Données client

Sources : carte imprimée, Instagram [@chez_chaimae_96](https://www.instagram.com/chez_chaimae_96), fiche Google Maps.

- **WhatsApp, à confirmer** : supposé identique au téléphone de la carte (06 68 78 55 32).
- **Adresse, à confirmer** : la carte indique « Hay Inbiaat, Témara 2, Lot Essalam », Google « Rue Dat Al Rikaa, 12000 ». Les deux sont affichées ; l'itinéraire mène au point Google.
- **Produits, à confirmer** : donuts, cookies, gâteaux, tartes et desserts viennent de la bio Instagram, les mini pizzas de la vitrine. « Autres salés » est générique.
- **Horaires** : non affichés (seul le mercredi, 15 h à 23 h, a pu être lu). Un lien ouvre la fiche Google.

## Mise en ligne et carte NFC

1. Importer le dépôt sur Vercel (`vercel.json` est prêt), puis renseigner `share.canonicalUrl` si un domaine est ajouté.
2. Avec **NFC Tools**, écrire l'URL finale (`https://…`) sur une puce NTAG213/215/216.
3. Tester sur iPhone et Android avant de verrouiller la puce (irréversible).
